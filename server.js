const express = require("express");
const cors = require("cors");
const multer = require("multer");
const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// ប្តូរ BOT_TOKEN, ADMIN_CHAT_ID និង ADMIN_KEY ទៅជារបស់អ្នក (ឬកំណត់ក្នុង Environment Variables លើ Render)
const BOT_TOKEN = process.env.BOT_TOKEN || "YOUR_TELEGRAM_BOT_TOKEN";
const ADMIN_CHAT_ID = process.env.ADMIN_CHAT_ID || "YOUR_TELEGRAM_CHAT_ID";
const ADMIN_KEY = process.env.ADMIN_KEY || "MEW2026ADMIN";
const TG_API = `https://api.telegram.org/bot${BOT_TOKEN}`;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024 } // អតិបរមា 25MB
});

// រក្សាទុកទិន្នន័យសារ និងការផ្គូផ្គង Telegram Message ID ជាមួយ Session ID
const sessionMessages = {}; // { sessionId: [ { type, text, mediaUrl, time } ] }
const tgMsgToSession = {};  // { telegram_message_id: sessionId }
let lastUpdateId = 0;

// រក្សាទុក Orders សម្រាប់ Admin Search Order ID
const ORDERS_DB_PATH = path.join(__dirname, "orders.json");

function readSavedOrders() {
  try {
    if (!fs.existsSync(ORDERS_DB_PATH)) return [];
    const raw = fs.readFileSync(ORDERS_DB_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function writeSavedOrders(list) {
  fs.writeFileSync(ORDERS_DB_PATH, JSON.stringify(list, null, 2));
}

function addSessionMessage(sessionId, msgObj) {
  if (!sessionMessages[sessionId]) sessionMessages[sessionId] = [];
  sessionMessages[sessionId].push(msgObj);
  if (sessionMessages[sessionId].length > 100) {
    sessionMessages[sessionId] = sessionMessages[sessionId].slice(-100);
  }
}

// 1. ទទួលសារជាអក្សរពី Live Chat -> ផ្ញើទៅ Telegram
app.post("/api/chat/send", async (req, res) => {
  try {
    const { sessionId, message } = req.body;
    if (!sessionId || !message) {
      return res.status(400).json({ ok: false, error: "Missing fields" });
    }

    const textToSend = `💬 [Session: ${sessionId}]\n\n${message}`;
    const tgRes = await axios.post(`${TG_API}/sendMessage`, {
      chat_id: ADMIN_CHAT_ID,
      text: textToSend
    });

    if (tgRes.data && tgRes.data.result) {
      tgMsgToSession[tgRes.data.result.message_id] = sessionId;
    }

    res.json({ ok: true });
  } catch (err) {
    console.error("Send text error:", err.message);
    res.status(500).json({ ok: false });
  }
});

// 2. ទទួល Photo / Video / Voice ពី Live Chat -> ផ្ញើទៅ Telegram
app.post("/api/chat/send-media", upload.single("file"), async (req, res) => {
  try {
    const { sessionId, type } = req.body;
    const file = req.file;

    if (!sessionId || !file) {
      return res.status(400).json({ ok: false, error: "Missing file or sessionId" });
    }

    const form = new FormData();
    form.append("chat_id", ADMIN_CHAT_ID);
    form.append("caption", `📎 [Session: ${sessionId}]`);

    let endpoint = "sendDocument";
    let fieldName = "document";

    if (type === "photo") {
      endpoint = "sendPhoto";
      fieldName = "photo";
    } else if (type === "video") {
      endpoint = "sendVideo";
      fieldName = "video";
    } else if (type === "voice") {
      endpoint = "sendVoice";
      fieldName = "voice";
    }

    form.append(fieldName, file.buffer, {
      filename: file.originalname || `upload_${Date.now()}`,
      contentType: file.mimetype
    });

    const tgRes = await axios.post(`${TG_API}/${endpoint}`, form, {
      headers: form.getHeaders(),
      maxContentLength: Infinity,
      maxBodyLength: Infinity
    });

    let permanentUrl = null;
    if (tgRes.data && tgRes.data.result) {
      const msg = tgRes.data.result;
      tgMsgToSession[msg.message_id] = sessionId;

      let fileId = null;
      if (msg.photo && msg.photo.length > 0) {
        fileId = msg.photo[msg.photo.length - 1].file_id;
      } else if (msg.video) {
        fileId = msg.video.file_id;
      } else if (msg.voice) {
        fileId = msg.voice.file_id;
      }

      if (fileId) {
        const host = req.get("host");
        const proto = req.headers["x-forwarded-proto"] || req.protocol;
        permanentUrl = `${proto}://${host}/api/chat/media/${fileId}`;
      }
    }

    res.json({ ok: true, mediaUrl: permanentUrl });
  } catch (err) {
    console.error("Send media error:", err.response?.data || err.message);
    res.status(500).json({ ok: false });
  }
});

// 3. Proxy សម្រាប់បង្ហាញ Photo / Video / Voice ពី Telegram ដោយមិនបង្ហាញ Bot Token
app.get("/api/chat/media/:fileId", async (req, res) => {
  try {
    const { fileId } = req.params;
    const fileInfo = await axios.get(`${TG_API}/getFile?file_id=${fileId}`);
    const filePath = fileInfo.data.result.file_path;
    const fileUrl = `https://api.telegram.org/file/bot${BOT_TOKEN}/${filePath}`;

    const streamRes = await axios.get(fileUrl, { responseType: "stream" });
    if (streamRes.headers["content-type"]) {
      res.setHeader("Content-Type", streamRes.headers["content-type"]);
    }
    streamRes.data.pipe(res);
  } catch (err) {
    res.status(404).send("Media not found");
  }
});

// 4. ទទួលការឆ្លើយតប (Reply) ពី Admin នៅក្នុង Telegram
async function pollTelegramUpdates() {
  try {
    const res = await axios.get(`${TG_API}/getUpdates`, {
      params: { offset: lastUpdateId + 1, timeout: 10 }
    });

    if (res.data && Array.isArray(res.data.result)) {
      for (const update of res.data.result) {
        lastUpdateId = update.update_id;
        const msg = update.message;
        if (!msg || String(msg.chat.id) !== String(ADMIN_CHAT_ID)) continue;

        let targetSession = null;
        if (msg.reply_to_message) {
          const repliedId = msg.reply_to_message.message_id;
          targetSession = tgMsgToSession[repliedId];

          if (!targetSession) {
            const origText = msg.reply_to_message.text || msg.reply_to_message.caption || "";
            const match = origText.match(/\[Session:\s*(mew_[a-zA-Z0-9]+)\]/);
            if (match) targetSession = match[1];
          }
        }

        if (!targetSession) continue;

        const now = Date.now();
        const baseHost = process.env.RENDER_EXTERNAL_URL || "https://mew-store.onrender.com";

        if (msg.photo && msg.photo.length > 0) {
          const fileId = msg.photo[msg.photo.length - 1].file_id;
          addSessionMessage(targetSession, {
            type: "photo",
            mediaUrl: `${baseHost}/api/chat/media/${fileId}`,
            text: msg.caption || "",
            time: now
          });
        } else if (msg.video) {
          addSessionMessage(targetSession, {
            type: "video",
            mediaUrl: `${baseHost}/api/chat/media/${msg.video.file_id}`,
            text: msg.caption || "",
            time: now
          });
        } else if (msg.voice) {
          addSessionMessage(targetSession, {
            type: "voice",
            mediaUrl: `${baseHost}/api/chat/media/${msg.voice.file_id}`,
            text: "",
            time: now
          });
        } else if (msg.text) {
          addSessionMessage(targetSession, {
            type: "msg",
            text: msg.text,
            time: now
          });
        }
      }
    }
  } catch (_) {}
  setTimeout(pollTelegramUpdates, 1500);
}

pollTelegramUpdates();

// 5. Endpoint សម្រាប់ Frontend ទាញយកសារថ្មីៗពី Admin
app.get("/api/chat/poll", (req, res) => {
  const sessionId = req.query.sessionId;
  const after = parseInt(req.query.after || "0", 10);
  const msgs = (sessionMessages[sessionId] || []).filter((m) => m.time > after);
  res.json({ messages: msgs });
});

// 6. ទទួល Order ពី Frontend ហើយរក្សាទុក
app.post("/api/orders/create", (req, res) => {
  const order = req.body;
  if (!order || !order.orderId) {
    return res.status(400).json({ ok: false, error: "Missing orderId" });
  }

  const orders = readSavedOrders();
  const exists = orders.some((o) => o.orderId === order.orderId);
  if (!exists) {
    orders.unshift({
      ...order,
      status: order.status || "RECORDED",
      createdAt: Date.now()
    });
    writeSavedOrders(orders);
  }

  res.json({ ok: true });
});

// 7. ឱ្យ Admin Search Order ID របស់ភ្ញៀវទាំងអស់
app.get("/api/admin/orders/search-id", (req, res) => {
  const key = req.headers["x-admin-key"] || req.query.key;
  if (key !== ADMIN_KEY) {
    return res.status(401).json({ ok: false, error: "Unauthorized" });
  }

  const targetId = (req.query.orderId || "").trim().toLowerCase();
  const allOrders = readSavedOrders();

  const matched = targetId
    ? allOrders.filter((o) => (o.orderId || "").toLowerCase().includes(targetId))
    : allOrders;

  res.json({ ok: true, orders: matched });
});

app.get("/", (req, res) => res.send("MEW STORE Live Chat Server Running"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
