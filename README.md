<!DOCTYPE html>
<html lang="km">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>MEW STORE - បញ្ចូលហ្គេមកម្ពុជា</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; -webkit-tap-highlight-color: transparent; }
        body { background-color: #FFF5F5; color: #111827; padding-bottom: 100px; }

        /* HEADER & SLIDE MENU */
        .header { background: #fff; padding: 12px 16px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #FFD1D1; position: sticky; top: 0; z-index: 100; }
        .logo-box { display: flex; align-items: center; gap: 10px; }
        .logo-circle { width: 42px; height: 42px; border-radius: 50%; border: 2px solid #C53030; background: #fff; overflow: hidden; display: flex; align-items: center; justify-content: center; flex-shrink: 0; animation: logoPulse 2.6s ease-in-out infinite; }
        .logo-circle img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .logo-text h1 {
            font-size: 16px;
            font-weight: 900;
            margin: 0;
            display: inline-block;
            background: linear-gradient(90deg, #9B2C2C 0%, #EF4444 25%, #FBBF24 50%, #EF4444 75%, #9B2C2C 100%);
            background-size: 220% auto;
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: brandShimmer 3.2s linear infinite, brandFloat 2.8s ease-in-out infinite;
        }
        .logo-text p { font-size: 11px; color: #6B7280; margin: 0; }

        .header-actions { display: flex; align-items: center; gap: 8px; }
        .header-pill-btn {
            background: #FFF5F5;
            border: 1.5px solid #FCA5A5;
            color: #991B1B;
            border-radius: 999px;
            padding: 6px 10px;
            font-size: 11px;
            font-weight: 800;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 5px;
            max-width: 130px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .header-pill-btn.logged-in {
            background: #F0FDF4;
            border-color: #86EFAC;
            color: #15803D;
        }
        .menu-burger-btn {
            width: 38px;
            height: 38px;
            border-radius: 10px;
            border: 1.5px solid #FFD1D1;
            background: #FFF5F5;
            color: #991B1B;
            font-size: 18px;
            font-weight: 900;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        /* DRAWER MENU (DONNE TOPUP STYLE) */
        .drawer-backdrop { display: none; position: fixed; inset: 0; background: rgba(17, 24, 39, 0.55); z-index: 1600; }
        .drawer-backdrop.active { display: block; }
        .side-drawer {
            position: fixed;
            top: 0;
            right: -320px;
            width: 300px;
            max-width: 85vw;
            height: 100dvh;
            background: #fff;
            z-index: 1650;
            box-shadow: -8px 0 28px rgba(0,0,0,0.16);
            display: flex;
            flex-direction: column;
            transition: right 0.24s ease;
            overflow-y: auto;
        }
        .side-drawer.open { right: 0; }
        .drawer-top { padding: 16px; border-bottom: 1px solid #F3F4F6; display: flex; align-items: center; justify-content: space-between; gap: 10px; }
        .drawer-user-info { display: flex; align-items: center; gap: 10px; min-width: 0; }
        .drawer-avatar { width: 40px; height: 40px; border-radius: 50%; background: #FEE2E2; color: #991B1B; font-weight: 900; display: flex; align-items: center; justify-content: center; font-size: 15px; flex-shrink: 0; }
        .drawer-user-name { font-size: 13px; font-weight: 800; color: #111827; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .drawer-user-email { font-size: 11px; color: #6B7280; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .drawer-close { width: 32px; height: 32px; border-radius: 8px; border: none; background: #F3F4F6; color: #374151; font-weight: 800; cursor: pointer; flex-shrink: 0; }

        .drawer-nav { padding: 10px 12px; display: flex; flex-direction: column; gap: 4px; flex: 1; }
        .drawer-section-label { font-size: 10px; font-weight: 800; color: #9CA3AF; letter-spacing: 0.6px; padding: 10px 8px 4px 8px; text-transform: uppercase; }
        .drawer-item {
            width: 100%;
            background: transparent;
            border: none;
            border-radius: 10px;
            padding: 11px 10px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 13px;
            font-weight: 700;
            color: #1F2937;
            cursor: pointer;
            text-align: left;
        }
        .drawer-item:hover, .drawer-item:active { background: #FFF5F5; color: #991B1B; }
        .drawer-badge { background: #FEE2E2; color: #B91C1C; font-size: 10px; font-weight: 800; padding: 2px 7px; border-radius: 999px; }
        .drawer-footer { padding: 14px; border-top: 1px solid #F3F4F6; }
        .drawer-auth-btn { width: 100%; padding: 11px; border-radius: 10px; border: none; font-weight: 800; font-size: 12.5px; cursor: pointer; }
        .drawer-auth-btn.login { background: #C53030; color: #fff; }
        .drawer-auth-btn.logout { background: #111827; color: #fff; }

        @keyframes brandShimmer {
            0% { background-position: 0% center; }
            100% { background-position: 220% center; }
        }
        @keyframes brandFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-1.5px); }
        }
        @keyframes logoPulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(197, 48, 48, 0.25); }
            50% { box-shadow: 0 0 0 5px rgba(197, 48, 48, 0); }
        }
        @keyframes cardFloat {
            0%, 100% { transform: translateY(0px); box-shadow: 0 3px 10px rgba(197, 48, 48, 0.12); }
            50% { transform: translateY(-3px); box-shadow: 0 7px 16px rgba(197, 48, 48, 0.22); }
        }
        @keyframes cardSheenSweep {
            0% { left: -75%; }
            45%, 100% { left: 135%; }
        }
        @keyframes badgeShine {
            0% { background-position: 0% 50%; }
            100% { background-position: 200% 50%; }
        }
        @keyframes recBlink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.25; }
        }

        .container { padding: 14px; max-width: 480px; margin: 0 auto; position: relative; z-index: 1; }

        .email-login-strip {
            background: #fff;
            border: 1.5px solid #FCA5A5;
            border-radius: 14px;
            padding: 10px 12px;
            margin-bottom: 12px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
        }
        .email-strip-text { font-size: 11px; color: #374151; line-height: 1.35; }
        .email-strip-text strong { color: #991B1B; display: block; font-size: 12px; }
        .email-strip-btn {
            background: #C53030;
            color: #fff;
            border: none;
            border-radius: 8px;
            padding: 7px 11px;
            font-size: 11px;
            font-weight: 800;
            cursor: pointer;
            flex-shrink: 0;
        }
        .email-strip-btn.verified { background: #16A34A; }

        .hero-pink-card { background: linear-gradient(135deg, #9B2C2C, #C53030); border-radius: 18px; padding: 14px; color: #fff; margin-bottom: 10px; box-shadow: 0 4px 15px rgba(197, 48, 48, 0.25); position: relative; overflow: hidden; }
        .hero-pink-card::after {
            content: '';
            position: absolute;
            top: 0;
            left: -75%;
            width: 50%;
            height: 100%;
            background: linear-gradient(120deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.18) 50%, rgba(255,255,255,0) 100%);
            transform: skewX(-22deg);
            animation: cardSheenSweep 4.2s ease-in-out infinite;
            pointer-events: none;
        }
        .hero-status-row { display: flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; margin-bottom: 6px; }
        .status-pill { background: rgba(255,255,255,0.25); padding: 2px 8px; border-radius: 10px; text-transform: uppercase; }
        .hero-title { font-size: 16px; font-weight: 900; margin-bottom: 4px; display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
        .hero-brand-anim {
            display: inline-block;
            background: linear-gradient(90deg, #FFFFFF 0%, #FDE68A 35%, #FFFFFF 65%, #FCD34D 100%);
            background-size: 200% auto;
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: brandShimmer 3s linear infinite, brandFloat 2.6s ease-in-out infinite;
            text-shadow: 0 2px 10px rgba(255, 255, 255, 0.15);
        }
        .hero-sub { font-size: 11px; opacity: 0.95; line-height: 1.35; }

        .announcement-strip { background: #FFFBEB; border: 1px solid #FDE68A; border-radius: 12px; padding: 9px 0; font-size: 11px; color: #92400E; margin-bottom: 14px; font-weight: 600; overflow: hidden; position: relative; }
        .announcement-strip:hover .marquee-track,
        .announcement-strip:active .marquee-track { animation-play-state: paused; }
        .marquee-track { display: flex; width: max-content; animation: autoScrollText 14s linear infinite; }
        .marquee-item { white-space: nowrap; padding-right: 42px; display: inline-flex; align-items: center; }
        @keyframes autoScrollText {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
        }

        .section-header-title { font-size: 13px; font-weight: 800; color: #C53030; margin-bottom: 10px; display: flex; align-items: center; gap: 6px; }

        .services-menu-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px; }
        .menu-card {
            background: linear-gradient(180deg, #FFF5F5 0%, #FFE4E6 100%);
            border: 1.5px solid #FCA5A5;
            border-radius: 12px;
            padding: 6px;
            cursor: pointer;
            transition: transform 0.18s ease, border-color 0.2s ease, background 0.2s ease;
            position: relative;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            align-items: stretch;
            text-align: center;
            width: 100%;
            outline: none;
            box-shadow: 0 3px 10px rgba(197, 48, 48, 0.12);
            animation: cardFloat 3.2s ease-in-out infinite;
        }
        .menu-card:nth-child(1) { animation-delay: 0s; }
        .menu-card:nth-child(2) { animation-delay: 0.4s; }
        .menu-card:nth-child(3) { animation-delay: 0.8s; }
        .menu-card:nth-child(4) { animation-delay: 1.2s; animation-name: none; box-shadow: 0 2px 6px rgba(197, 48, 48, 0.08); }
        .menu-card:nth-child(5) { animation-delay: 1.5s; }

        .menu-card:not(:nth-child(4))::before {
            content: '';
            position: absolute;
            top: 0;
            left: -75%;
            width: 55%;
            height: 100%;
            background: linear-gradient(120deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.65) 50%, rgba(255,255,255,0) 100%);
            transform: skewX(-22deg);
            animation: cardSheenSweep 3.8s ease-in-out infinite;
            pointer-events: none;
            z-index: 3;
        }
        .menu-card:nth-child(2)::before { animation-delay: 0.7s; }
        .menu-card:nth-child(3)::before { animation-delay: 1.4s; }
        .menu-card:nth-child(5)::before { animation-delay: 2.0s; }
        .menu-card:active { transform: scale(0.96) !important; border-color: #C53030; background: #FEE2E2; }

        .badge-tag {
            position: absolute;
            top: 9px;
            right: 9px;
            z-index: 4;
            background: linear-gradient(90deg, #9B2C2C, #EF4444, #F59E0B, #EF4444, #9B2C2C);
            background-size: 200% auto;
            color: #fff;
            border: 1px solid #9B2C2C;
            font-size: 8px;
            font-weight: 800;
            padding: 2px 6px;
            border-radius: 999px;
            letter-spacing: 0.2px;
            animation: badgeShine 2.6s linear infinite;
        }
        .badge-tag.luck {
            background: linear-gradient(90deg, #B45309, #F59E0B, #FDE047, #F59E0B, #B45309);
            background-size: 200% auto;
            color: #451A03;
            border-color: #D97706;
        }
        .badge-tag.off { background: #7F1D1D; color: #FECACA; border-color: #991B1B; animation: none; }

        .menu-icon-box { background: #FFFFFF; border: 1px solid #FECACA; width: 100%; height: 84px; border-radius: 8px; display: flex; align-items: center; justify-content: center; margin-bottom: 6px; padding: 4px; overflow: hidden; }
        .menu-card-img { width: 100%; height: 100%; object-fit: contain; display: block; transition: transform 0.25s ease; }
        .menu-card:hover .menu-card-img:not(.off-img) { transform: scale(1.05); }
        .menu-card-img.off-img { opacity: 0.55; filter: grayscale(40%); }

        .luck-icon-art {
            width: 56px;
            height: 56px;
            border-radius: 14px;
            background: linear-gradient(135deg, #FDE68A, #F59E0B 60%, #DC2626);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 28px;
            box-shadow: 0 4px 10px rgba(217, 119, 6, 0.25);
        }

        .menu-title { font-size: 11px; font-weight: 900; color: #7F1D1D; margin-bottom: 1px; padding: 0 2px; line-height: 1.2; }
        .menu-desc { font-size: 9.5px; font-weight: 700; color: #B91C1C; padding: 0 2px 6px 2px; line-height: 1.2; }
        .menu-desc.off-text { color: #9CA3AF; }
        .menu-card-cta {
            margin-top: auto;
            background: linear-gradient(90deg, #991B1B 0%, #DC2626 50%, #991B1B 100%);
            background-size: 200% auto;
            color: #fff;
            border-radius: 6px;
            padding: 5px 6px;
            font-size: 9.5px;
            font-weight: 800;
            text-align: center;
            letter-spacing: 0.3px;
            box-shadow: 0 2px 5px rgba(185, 28, 28, 0.22);
            animation: badgeShine 3s linear infinite;
        }
        .menu-card-cta.off-cta { background: #FECACA; color: #991B1B; box-shadow: none; animation: none; }

        #detail-workflow, #subpage-view { display: none; }
        .back-menu-btn { background: #fff; border: 1.5px solid #FFD1D1; color: #C53030; padding: 12px; border-radius: 12px; font-weight: 800; font-size: 13px; width: 100%; cursor: pointer; margin-bottom: 12px; }

        .banner { background: #fff; border-radius: 20px; padding: 14px; margin-bottom: 16px; border: 1.5px solid #FFD1D1; display: flex; align-items: center; gap: 12px; }
        .banner-icon { width: 50px; height: 50px; background: #FFFFFF; border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; border: 1.5px solid #FFD1D1; overflow: hidden; padding: 3px; font-size: 24px; }
        .banner-icon img { width: 100%; height: 100%; object-fit: contain; display: block; }
        .banner-info { flex: 1; }
        .banner-top-row { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
        .server-country { font-size: 11px; color: #6B7280; font-weight: 600; }
        .status-badge { background: #E6F4EA; color: #137333; font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 6px; border: 1px solid #CEEAD6; }
        .banner-title { font-size: 16px; font-weight: 800; color: #1C1C1E; margin-bottom: 6px; }
        .tags-row { display: flex; gap: 4px; flex-wrap: wrap; }
        .tag { background: #FFF5F5; color: #C53030; font-size: 9px; font-weight: 700; padding: 2px 6px; border-radius: 6px; border: 1px solid #FEB2B2; }

        .form-group { background: #fff; border-radius: 16px; padding: 14px; border: 1.5px solid #FFD1D1; margin-bottom: 14px; }
        .input-row { display: flex; gap: 8px; margin-top: 6px; }
        .input-field { flex: 1; background: #fff; border: 1.5px solid #FEB2B2; border-radius: 10px; padding: 12px; font-size: 14px; color: #111827; outline: none; width: 100%; }
        .input-field:focus { border-color: #C53030; }
        .btn-check { background: #C53030; color: #fff; border: none; padding: 0 18px; border-radius: 10px; font-weight: 700; font-size: 13px; cursor: pointer; }

        .profile-card { background: #F0FDF4; border: 1px solid #BBF7D0; border-radius: 12px; padding: 10px; display: none; align-items: center; gap: 10px; margin-top: 10px; }
        .profile-card.active { display: flex; }
        .avatar-box { width: 32px; height: 32px; border-radius: 50%; background: #22C55E; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 13px; }
        .prof-info h4 { font-size: 12px; color: #111827; margin: 0; font-weight: 700; }
        .prof-info p { font-size: 10px; color: #16A34A; margin: 0; font-weight: 600; }

        .notice-box { background: #FFFBEB; border: 1px solid #FDE68A; border-radius: 14px; padding: 12px; margin-bottom: 14px; font-size: 11px; color: #92400E; }
        .notice-badge { background: #F59E0B; color: #fff; padding: 2px 8px; border-radius: 6px; font-size: 10px; font-weight: 700; display: inline-block; margin-bottom: 4px; }
        .notice-box ul { padding-left: 14px; }
        .notice-box li { margin-bottom: 2px; line-height: 1.4; }

        .qty-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
        .qty-box { display: flex; align-items: center; background: #F3F4F6; border-radius: 10px; padding: 2px 6px; gap: 8px; border: 1px solid #E5E7EB; }
        .qty-btn { width: 28px; height: 28px; border-radius: 50%; background: #fff; border: 1px solid #D1D5DB; color: #111827; font-weight: bold; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 14px; }
        .qty-num { font-size: 13px; font-weight: 700; color: #111827; padding: 0 4px; }

        .items-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .item-card {
            border: 1.5px solid #E5E7EB;
            border-radius: 14px;
            padding: 10px;
            text-align: left;
            cursor: pointer;
            background: #fff;
            width: 100%;
            outline: none;
            position: relative;
            overflow: hidden;
            transition: transform 0.16s ease, border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
        }
        .item-card:active { transform: scale(0.96); }
        .item-card.selected {
            border: 2px solid #F59E0B;
            background: linear-gradient(180deg, #FFFBEB 0%, #FEF3C7 100%);
            box-shadow: 0 4px 12px rgba(245, 158, 11, 0.24);
            animation: brandFloat 2.8s ease-in-out infinite;
        }
        .item-card.selected::after {
            content: '';
            position: absolute;
            top: 0;
            left: -75%;
            width: 55%;
            height: 100%;
            background: linear-gradient(120deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.75) 50%, rgba(255,255,255,0) 100%);
            transform: skewX(-22deg);
            animation: cardSheenSweep 3.2s ease-in-out infinite;
            pointer-events: none;
        }

        .pkg-top-row { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
        .gold-coin-badge {
            width: 38px;
            height: 38px;
            border-radius: 10px;
            background: linear-gradient(145deg, #FDE68A, #F59E0B 55%, #D97706);
            border: 1.5px solid #FBBF24;
            box-shadow: inset 0 1px 2px rgba(255,255,255,0.7), 0 2px 5px rgba(217, 119, 6, 0.25);
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        .gold-coin-inner {
            width: 20px;
            height: 20px;
            background: #FFFBEB;
            border-radius: 4px;
            transform: rotate(-12deg);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 1px 2px rgba(146, 64, 14, 0.25);
        }
        .gold-coin-inner::after {
            content: '';
            width: 7px;
            height: 7px;
            background: #D97706;
            border-radius: 1.5px;
        }
        .pkg-meta { min-width: 0; flex: 1; }
        .item-price { font-size: 13px; font-weight: 800; color: #111827; line-height: 1.2; }
        .item-name { font-size: 11px; font-weight: 600; color: #4B5563; line-height: 1.25; margin-top: 2px; }
        .item-action {
            background: #fff;
            color: #D97706;
            border: 1px solid #F59E0B;
            border-radius: 8px;
            padding: 6px;
            font-size: 11px;
            font-weight: 700;
            display: block;
            width: 100%;
            text-align: center;
        }
        .item-card.selected .item-action {
            background: linear-gradient(90deg, #D97706, #F59E0B, #D97706);
            background-size: 200% auto;
            color: #fff;
            border-color: #F59E0B;
            animation: badgeShine 2.6s linear infinite;
        }

        .pay-section { background: #C53030; color: #fff; border-radius: 16px; padding: 14px; margin-top: 14px; box-shadow: 0 4px 15px rgba(197, 48, 48, 0.35); }
        .pay-box { background: #fff; border-radius: 12px; padding: 10px 12px; color: #111827; display: flex; align-items: center; justify-content: space-between; margin-top: 8px; border: 1px solid #FFD1D1; }
        .pay-name { font-weight: 700; font-size: 12px; }
        .pay-sub { font-size: 10px; color: #6B7280; }

        .btn-submit { width: 100%; background: #111827; color: #fff; border: none; padding: 14px; border-radius: 12px; font-weight: 800; font-size: 14px; margin-top: 12px; cursor: pointer; }

        .subpage-card { background: #fff; border: 1.5px solid #FFD1D1; border-radius: 18px; padding: 16px; margin-bottom: 14px; }
        .subpage-title { font-size: 17px; font-weight: 900; color: #111827; margin-bottom: 4px; }
        .subpage-sub { font-size: 12px; color: #6B7280; margin-bottom: 14px; line-height: 1.4; }
        .tab-pill-row { display: flex; gap: 8px; margin-bottom: 12px; }
        .tab-pill-btn { flex: 1; padding: 9px 10px; border-radius: 10px; border: 1.5px solid #E5E7EB; background: #F9FAFB; color: #374151; font-size: 12px; font-weight: 800; cursor: pointer; }
        .tab-pill-btn.active { background: #C53030; border-color: #C53030; color: #fff; }
        .search-row { display: flex; gap: 8px; margin-bottom: 14px; }
        .btn-search-order { background: #C53030; color: #fff; border: none; border-radius: 10px; padding: 0 16px; font-weight: 800; font-size: 13px; cursor: pointer; }
        .btn-clear-search { background: #F3F4F6; color: #374151; border: 1px solid #D1D5DB; border-radius: 10px; padding: 0 12px; font-weight: 700; font-size: 12px; cursor: pointer; }

        .order-history-list { display: flex; flex-direction: column; gap: 10px; }
        .history-order-card { background: #FFFDFD; border: 1.5px solid #FECACA; border-radius: 14px; padding: 12px; text-align: left; }
        .history-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px; }
        .history-game { font-size: 13px; font-weight: 900; color: #111827; }
        .history-paid-badge { background: #DCFCE7; color: #15803D; font-size: 10px; font-weight: 800; padding: 2px 8px; border-radius: 999px; }
        .history-meta { font-size: 11.5px; color: #4B5563; line-height: 1.55; }
        .history-order-id { font-size: 11px; font-weight: 800; color: #991B1B; margin-top: 6px; display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; }
        .empty-history-box { text-align: center; padding: 24px 12px; color: #6B7280; font-size: 12px; background: #F9FAFB; border-radius: 12px; border: 1px dashed #D1D5DB; }

        .modal { display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; width: 100%; height: 100dvh; background: rgba(17, 24, 39, 0.65); z-index: 1500; align-items: center; justify-content: center; padding: 16px; overflow-y: auto; }
        .modal.active { display: flex; }
        .modal-content { background: #fff; border: 1px solid #E5E7EB; border-radius: 22px; width: 100%; max-width: 420px; max-height: calc(100dvh - 32px); overflow-y: auto; text-align: center; box-shadow: 0 12px 32px rgba(0,0,0,0.18); position: relative; color: #111827; padding-bottom: 18px; margin: 0 auto; }
        .modal-close-x { position: absolute; top: 12px; right: 14px; background: #F3F4F6; border: none; width: 32px; height: 32px; border-radius: 50%; font-size: 16px; color: #374151; cursor: pointer; display: flex; align-items: center; justify-content: center; font-weight: 700; z-index: 5; }
        .modal-header-box { padding: 20px 18px 6px 18px; }
        .khqr-badge-tag { display: inline-block; background: #FEE2E2; color: #B91C1C; font-size: 11px; font-weight: 800; padding: 4px 14px; border-radius: 10px; margin-bottom: 8px; }
        .guide-badge-tag { display: inline-block; background: #FEF3C7; color: #92400E; font-size: 11px; font-weight: 800; padding: 4px 14px; border-radius: 10px; margin-bottom: 8px; }
        .modal-title-main { font-size: 18px; font-weight: 800; color: #111827; margin-bottom: 2px; }
        .modal-sub-bank { font-size: 12px; color: #6B7280; font-weight: 600; margin-bottom: 10px; }

        .price-display-box { background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 14px; padding: 12px; margin: 0 18px 12px 18px; }
        .price-label-sm { font-size: 11px; color: #6B7280; font-weight: 600; margin-bottom: 2px; }
        .total-price { font-size: 22px; font-weight: 800; color: #111827; margin-bottom: 2px; }
        .total-khr { font-size: 12px; color: #6B7280; font-weight: 600; }

        .qr-img-wrap { width: 200px; height: 200px; margin: 0 auto 12px auto; border: 1.5px solid #E5E7EB; border-radius: 16px; padding: 8px; background: #fff; display: flex; align-items: center; justify-content: center; }
        .qr-img { width: 100%; height: 100%; object-fit: contain; }

        .video-player-wrap { margin: 0 18px 12px 18px; border-radius: 14px; overflow: hidden; border: 1.5px solid #E5E7EB; background: #000; }
        .guide-video-el { width: 100%; max-height: 360px; display: block; object-fit: contain; background: #000; }
        .guide-steps-box { background: #FFFBEB; border: 1px solid #FDE68A; border-radius: 12px; padding: 10px 12px; margin-bottom: 12px; text-align: left; font-size: 11.5px; color: #92400E; line-height: 1.5; }
        .guide-steps-box ol { padding-left: 16px; margin-top: 4px; }
        .guide-steps-box li { margin-bottom: 3px; }

        .modal-footer-pad { padding: 0 18px; }
        .scan-instruction { font-size: 12px; color: #6B7280; margin-bottom: 10px; line-height: 1.4; }
        .countdown-timer-box { background: #FFFBEB; border: 1px solid #FDE68A; border-radius: 10px; padding: 9px; margin-bottom: 12px; font-size: 12px; font-weight: 800; color: #92400E; display: flex; align-items: center; justify-content: center; gap: 6px; }
        .btn-close { display: block; width: 100%; background: #16A34A; color: #fff; border: none; padding: 13px; border-radius: 12px; font-size: 14px; font-weight: 700; cursor: pointer; text-align: center; }

        .success-modal { display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; width: 100%; height: 100dvh; background: #F5F7F9; z-index: 1350; align-items: center; justify-content: center; padding: 16px; overflow-y: auto; }
        .success-modal.active { display: flex; }
        .success-content { background: #fff; border: 1px solid #E5E7EB; border-radius: 20px; width: 100%; max-width: 420px; max-height: calc(100dvh - 32px); overflow-y: auto; padding: 24px 18px 28px 18px; text-align: center; color: #111827; box-shadow: 0 8px 24px rgba(0,0,0,0.06); margin: 0 auto; }
        .success-icon-circle { width: 52px; height: 52px; background: #16A34A; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px auto; font-size: 24px; color: #fff; font-weight: 800; }
        .success-title { font-size: 20px; font-weight: 800; color: #111827; margin-bottom: 4px; }
        .success-sub { font-size: 12px; color: #6B7280; margin-bottom: 18px; }

        .receipt-box { background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 14px; overflow: hidden; margin-bottom: 16px; text-align: left; }
        .receipt-row { display: flex; justify-content: space-between; align-items: center; padding: 11px 14px; font-size: 12px; border-bottom: 1px solid #E5E7EB; gap: 10px; }
        .receipt-row:last-child { border-bottom: none; }
        .receipt-label { color: #6B7280; font-weight: 500; flex-shrink: 0; }
        .receipt-val { font-weight: 700; color: #111827; text-align: right; word-break: break-word; }
        .order-id-group { display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; justify-content: flex-end; }
        .copy-btn-sm { background: #fff; color: #374151; border: 1px solid #D1D5DB; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: 600; cursor: pointer; }
        .copy-btn-sm:active { background: #F3F4F6; }

        .chat-alert-box { background: #FFFBEB; border: 1px solid #FDE68A; border-radius: 12px; padding: 12px; font-size: 12px; color: #92400E; margin-bottom: 14px; text-align: center; line-height: 1.5; font-weight: 600; }

        .action-stack { display: flex; flex-direction: column; gap: 10px; }
        .btn-send-chat { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; background: #111827; color: #fff; border: none; padding: 14px; border-radius: 12px; font-weight: 700; font-size: 13px; cursor: pointer; }
        .btn-another { display: block; width: 100%; background: #fff; color: #111827; border: 1.5px solid #D1D5DB; padding: 13px; border-radius: 12px; font-weight: 700; font-size: 13px; cursor: pointer; text-align: center; }

        .live-chat-floating-btn {
            position: fixed;
            bottom: 18px;
            right: 18px;
            width: 58px;
            height: 58px;
            border-radius: 50%;
            background: #FFFFFF;
            border: 2px solid #C53030;
            padding: 4px;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 6px 18px rgba(197, 48, 48, 0.28);
            z-index: 1100;
            cursor: pointer;
            transition: transform 0.15s ease;
        }
        .live-chat-floating-btn:active { transform: scale(0.94); }
        .live-chat-floating-btn.hidden-btn { display: none; }
        .live-chat-floating-btn img {
            width: 100%;
            height: 100%;
            border-radius: 50%;
            object-fit: cover;
            display: block;
        }
        .floating-online-badge {
            position: absolute;
            top: 1px;
            right: 1px;
            width: 13px;
            height: 13px;
            background: #22C55E;
            border: 2px solid #FFFFFF;
            border-radius: 50%;
        }

        .chat-dot { width: 8px; height: 8px; background: #22C55E; border-radius: 50%; }

        .chat-widget-box { display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; width: 100%; height: 100dvh; background: #F5F7F9; z-index: 1450; overflow: hidden; flex-direction: column; }
        .chat-widget-box.active { display: flex; }
        .chat-header { background: #fff; color: #111827; padding: 12px 16px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #E5E7EB; flex-shrink: 0; }
        .chat-header-left { display: flex; align-items: center; gap: 10px; }
        .chat-agent-avatar { width: 38px; height: 38px; border-radius: 50%; background: #fff; border: 1.5px solid #FFD1D1; display: flex; align-items: center; justify-content: center; overflow: hidden; padding: 2px; flex-shrink: 0; }
        .chat-agent-avatar img { width: 100%; height: 100%; object-fit: cover; border-radius: 50%; display: block; }
        .chat-header-title { font-weight: 800; font-size: 14px; color: #111827; }
        .chat-header-sub { font-size: 11px; color: #16A34A; font-weight: 600; display: flex; align-items: center; gap: 5px; }
        .chat-close-x { background: #F3F4F6; border: none; color: #374151; font-size: 16px; width: 32px; height: 32px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; font-weight: 700; }

        .chat-guide-bar { background: #fff; padding: 8px 14px; border-bottom: 1px solid #E5E7EB; display: flex; justify-content: center; flex-shrink: 0; }
        .chat-guide-btn { background: #FFFBEB; border: 1.5px solid #F59E0B; color: #92400E; padding: 6px 14px; border-radius: 10px; font-size: 11.5px; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }
        .chat-guide-btn:active { transform: scale(0.98); background: #FEF3C7; }

        .chat-body { padding: 14px; flex: 1; overflow-y: auto; background: #F5F7F9; display: flex; flex-direction: column; gap: 12px; font-size: 13px; max-width: 600px; width: 100%; margin: 0 auto; }

        .order-summary-card { background: #fff; border: 1px solid #E5E7EB; border-radius: 14px; padding: 14px; box-shadow: 0 2px 8px rgba(0,0,0,0.04); }
        .order-card-top { display: flex; justify-content: space-between; align-items: center; padding-bottom: 10px; margin-bottom: 10px; border-bottom: 1px solid #F3F4F6; }
        .order-card-title { font-size: 12px; font-weight: 800; color: #111827; }
        .order-card-badge { background: #DCFCE7; color: #15803D; font-size: 10px; font-weight: 800; padding: 3px 8px; border-radius: 999px; }
        .order-card-row { display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 6px; gap: 8px; }
        .order-card-row:last-child { margin-bottom: 0; }
        .order-card-label { color: #6B7280; }
        .order-card-val { font-weight: 700; color: #111827; text-align: right; word-break: break-word; }

        .msg-wrapper { display: flex; flex-direction: column; max-width: 82%; }
        .msg-wrapper.admin { align-self: flex-start; align-items: flex-start; }
        .msg-wrapper.user { align-self: flex-end; align-items: flex-end; }
        .msg-sender-name { font-size: 11px; color: #6B7280; font-weight: 600; margin-bottom: 3px; padding: 0 4px; }
        .chat-msg { padding: 10px 14px; border-radius: 14px; line-height: 1.45; word-break: break-word; font-size: 13px; }
        .chat-msg.admin { background: #fff; color: #111827; border: 1px solid #E5E7EB; border-bottom-left-radius: 4px; }
        .chat-msg.user { background: #111827; color: #fff; border-bottom-right-radius: 4px; }
        .msg-time { font-size: 10px; color: #9CA3AF; margin-top: 3px; padding: 0 4px; }

        .chat-msg.media-bubble { padding: 6px; overflow: hidden; }
        .chat-media-img { display: block; max-width: 230px; max-height: 260px; width: 100%; border-radius: 10px; object-fit: cover; cursor: pointer; }
        .chat-media-video { display: block; max-width: 240px; max-height: 260px; width: 100%; border-radius: 10px; background: #000; }
        .chat-media-audio { width: 220px; height: 38px; display: block; }
        .media-caption { font-size: 11px; padding: 4px 6px 2px 6px; opacity: 0.9; }

        .chat-footer { padding: 8px 10px; background: #fff; border-top: 1px solid #E5E7EB; display: flex; gap: 6px; align-items: center; flex-shrink: 0; }
        .chat-tool-btn {
            background: #F3F4F6;
            color: #374151;
            border: 1px solid #E5E7EB;
            width: 38px;
            height: 38px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            transition: background 0.15s ease, transform 0.12s ease;
        }
        .chat-tool-btn:active { transform: scale(0.93); background: #E5E7EB; }
        .chat-tool-btn svg { width: 18px; height: 18px; }

        .chat-input { flex: 1; min-width: 0; border: 1px solid #D1D5DB; background: #F9FAFB; border-radius: 999px; padding: 9px 14px; font-size: 14px; outline: none; color: #111827; }
        .chat-input:focus { border-color: #111827; background: #fff; }
        .chat-send-btn { background: #111827; color: #fff; border: none; width: 38px; height: 38px; border-radius: 50%; font-weight: 700; cursor: pointer; font-size: 14px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }

        .voice-rec-bar {
            flex: 1;
            display: none;
            align-items: center;
            justify-content: space-between;
            background: #FEF2F2;
            border: 1px solid #FCA5A5;
            border-radius: 999px;
            padding: 5px 10px;
            gap: 8px;
        }
        .voice-rec-bar.active { display: flex; }
        .voice-rec-left { display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; color: #B91C1C; }
        .rec-dot { width: 9px; height: 9px; border-radius: 50%; background: #DC2626; animation: recBlink 1s infinite; }
        .voice-rec-actions { display: flex; align-items: center; gap: 6px; }
        .voice-cancel-btn { background: #fff; color: #4B5563; border: 1px solid #D1D5DB; border-radius: 999px; padding: 4px 10px; font-size: 11px; font-weight: 700; cursor: pointer; }
        .voice-send-btn { background: #DC2626; color: #fff; border: none; border-radius: 999px; padding: 5px 12px; font-size: 11px; font-weight: 700; cursor: pointer; }

        .img-lightbox { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.88); z-index: 2000; align-items: center; justify-content: center; padding: 16px; }
        .img-lightbox.active { display: flex; }
        .img-lightbox img { max-width: 100%; max-height: 90dvh; border-radius: 12px; object-fit: contain; }
    </style>
</head>
<body>

    <div class="header">
        <div class="logo-box">
            <div class="logo-circle">
                <img src="IMG_2058.jpeg" alt="Logo">
            </div>
            <div class="logo-text">
                <h1>MEW STORE</h1>
                <p>បញ្ចូលហ្គេមកម្ពុជា</p>
            </div>
        </div>
        <div class="header-actions">
            <button id="header-account-btn" type="button" class="header-pill-btn" onclick="openEmailAuthModal()">📧 Log in</button>
            <button type="button" class="menu-burger-btn" onclick="openDrawer()" aria-label="Menu">☰</button>
        </div>
    </div>

    <div id="drawer-backdrop" class="drawer-backdrop" onclick="closeDrawer()"></div>
    <aside id="side-drawer" class="side-drawer" aria-label="Navigation Menu">
        <div class="drawer-top">
            <div class="drawer-user-info">
                <div id="drawer-avatar" class="drawer-avatar">M</div>
                <div style="min-width:0;">
                    <div id="drawer-user-name" class="drawer-user-name">Guest User</div>
                    <div id="drawer-user-email" class="drawer-user-email">សូម Log in អ៊ីមែលផ្ទាល់ខ្លួន</div>
                </div>
            </div>
            <button type="button" class="drawer-close" onclick="closeDrawer()">✕</button>
        </div>

        <nav class="drawer-nav">
            <button type="button" class="drawer-item" onclick="navigateTo('home')">
                <span>🏠 Home (ជម្រើសសេវាកម្ម)</span>
            </button>
            <button type="button" class="drawer-item" onclick="navigateTo('account')">
                <span>👤 My Account (អ៊ីមែលគណនី)</span>
            </button>
            <button type="button" class="drawer-item" onclick="navigateTo('track')">
                <span>🔍 Track Order &amp; History</span>
                <span id="drawer-order-count" class="drawer-badge">0</span>
            </button>
            <button type="button" class="drawer-item" onclick="closeDrawer(); openAdminSearchId();">
                <span>🛡️ Admin Search Order ID</span>
            </button>
            <button type="button" class="drawer-item" onclick="closeDrawer(); openChatWidget();">
                <span>💬 Help Center / Live Chat</span>
            </button>

            <div class="drawer-section-label">LEGAL &amp; INFO</div>
            <button type="button" class="drawer-item" onclick="navigateTo('privacy')">
                <span>🛡️ Privacy Policy</span>
            </button>
            <button type="button" class="drawer-item" onclick="navigateTo('terms')">
                <span>📄 Terms of Service</span>
            </button>
        </nav>

        <div class="drawer-footer">
            <button id="drawer-auth-btn" type="button" class="drawer-auth-btn login" onclick="closeDrawer(); openEmailAuthModal();">Log in with Email</button>
        </div>
    </aside>

    <div class="container">
        <div id="top-menu-section">
            <div id="email-login-strip" class="email-login-strip">
                <div class="email-strip-text">
                    <strong id="email-strip-title">⚠️ ចាំបាច់ Log in Email មុន Topup Robux</strong>
                    <span id="email-strip-sub">សូមចូលអ៊ីមែលផ្ទាល់ខ្លួនដើម្បីរក្សាប្រវត្តិ Order មិនបាត់</span>
                </div>
                <button id="email-strip-btn" type="button" class="email-strip-btn" onclick="openEmailAuthModal()">Log in</button>
            </div>

            <div class="hero-pink-card">
                <div class="hero-status-row">
                    <span class="status-pill">ONLINE</span>
                    <span>7:00 AM – 10:00 PM</span>
                </div>
                <div class="hero-title"><span class="hero-brand-anim">MEW STORE</span> — <span>បញ្ចូលហ្គេមកម្ពុជា</span></div>
                <div class="hero-sub">សេវាកម្ម Robux រហ័សទាន់ចិត្ត សុវត្ថិភាព 100% ជាមួយនិងប្រព័ន្ធស្វ័យប្រវត្ត 24 ម៉ោង</div>
            </div>

            <div class="announcement-strip" aria-label="សេចក្តីជូនដំណឹង">
                <div class="marquee-track">
                    <span class="marquee-item">ទិញចាប់ពី 5 ដងឡើងទៅ នឹងមានការថែមជូន 50 Robux ភ្លាមៗ!</span>
                    <span class="marquee-item">ទិញចាប់ពី 5 ដងឡើងទៅ នឹងមានការថែមជូន 50 Robux ភ្លាមៗ!</span>
                    <span class="marquee-item">ទិញចាប់ពី 5 ដងឡើងទៅ នឹងមានការថែមជូន 50 Robux ភ្លាមៗ!</span>
                    <span class="marquee-item">ទិញចាប់ពី 5 ដងឡើងទៅ នឹងមានការថែមជូន 50 Robux ភ្លាមៗ!</span>
                </div>
            </div>

            <div class="section-header-title">ជម្រើសសេវាកម្ម</div>

            <div class="services-menu-grid">
                <button type="button" class="menu-card" onclick="openService('send')">
                    <span class="badge-tag">★ HOT</span>
                    <div class="menu-icon-box">
                        <img src="https://raw.githubusercontent.com/meowtopup666-jpg/mew-store/main/IMG_3626.jpeg" alt="Robux Send" class="menu-card-img">
                    </div>
                    <div class="menu-title">Robux Send</div>
                    <div class="menu-desc">ចាប់ពី $0.14</div>
                    <div class="menu-card-cta">TOPUP</div>
                </button>

                <button type="button" class="menu-card" onclick="openService('login')">
                    <span class="badge-tag">★ HOT</span>
                    <div class="menu-icon-box">
                        <img src="https://raw.githubusercontent.com/meowtopup666-jpg/mew-store/main/IMG_3626.jpeg" alt="Robux Login" class="menu-card-img">
                    </div>
                    <div class="menu-title">Robux Login</div>
                    <div class="menu-desc">ចាប់ពី $0.98</div>
                    <div class="menu-card-cta">TOPUP</div>
                </button>

                <button type="button" class="menu-card" onclick="openService('service')">
                    <span class="badge-tag">★ HOT</span>
                    <div class="menu-icon-box">
                        <img src="https://raw.githubusercontent.com/meowtopup666-jpg/mew-store/main/IMG_3626.jpeg" alt="Roblox Service" class="menu-card-img">
                    </div>
                    <div class="menu-title">Roblox Service</div>
                    <div class="menu-desc">សេវាកម្មទូទៅ</div>
                    <div class="menu-card-cta">TOPUP</div>
                </button>

                <button type="button" class="menu-card" onclick="openService('giftcard')">
                    <span class="badge-tag off">• OFF</span>
                    <div class="menu-icon-box">
                        <img src="https://raw.githubusercontent.com/meowtopup666-jpg/mew-store/main/IMG_3626.jpeg" alt="Roblox Gift Card" class="menu-card-img off-img">
                    </div>
                    <div class="menu-title">Roblox Gift Card</div>
                    <div class="menu-desc off-text">បិទសេវាកម្ម</div>
                    <div class="menu-card-cta off-cta">MAINTENANCE</div>
                </button>

                <button type="button" class="menu-card" onclick="openService('lucky')">
                    <span class="badge-tag luck">🎲 LUCK</span>
                    <div class="menu-icon-box">
                        <div class="luck-icon-art">🎰</div>
                    </div>
                    <div class="menu-title">ផ្សងសំណាងយកRobux</div>
                    <div class="menu-desc">$0.50 • បង្វល់រកអ្នកឈ្នះ</div>
                    <div class="menu-card-cta">PLAY LUCK</div>
                </button>
            </div>
        </div>

        <div id="detail-workflow">
            <button class="back-menu-btn" type="button" onclick="backToMenu()">← ត្រឡប់ទៅជ្រើសសេវាកម្ម</button>

            <div class="banner">
                <div class="banner-icon" id="banner-icon-box">
                    <img id="banner-icon-img" src="https://raw.githubusercontent.com/meowtopup666-jpg/mew-store/main/IMG_3626.jpeg" alt="Roblox">
                </div>
                <div class="banner-info">
                    <div class="banner-top-row">
                        <span class="server-country">Cambodia Server</span>
                        <span class="status-badge">ACTIVE</span>
                    </div>
                    <div class="banner-title" id="banner-title">Robux Send</div>
                    <div class="tags-row">
                        <span class="tag">Fast</span>
                        <span class="tag">Secure</span>
                        <span class="tag">24/7</span>
                        <span class="tag">KHQR</span>
                    </div>
                </div>
            </div>

            <div class="notice-box">
                <span class="notice-badge">កំណត់សម្គាល់</span>
                <ul id="notice-list">
                    <li>សូមបញ្ចូល Roblox Username ឱ្យបានត្រឹមត្រូវមុនពេលទូទាត់ប្រាក់</li>
                    <li>ប្រព័ន្ធនឹងផ្ទៀងផ្ទាត់ឈ្មោះគណនីរបស់អ្នកដោយស្វ័យប្រវត្ត</li>
                </ul>
            </div>

            <div class="form-group">
                <div class="section-header-title" style="margin-bottom:8px; color:#1C1C1E;">
                    <span style="background:#C53030; color:#fff; width:18px; height:18px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; font-size:10px;">1</span> បញ្ចូលព័ត៌មានគណនី
                </div>
                <div style="font-size:11px; color:#6B7280; margin-bottom:4px;">ROBLOX USERNAME</div>
                <div class="input-row">
                    <input type="text" id="user-input" class="input-field" placeholder="ឧ. PlayerName123">
                    <button class="btn-check" type="button" onclick="checkUser()">Check</button>
                </div>
                <div id="prof-card" class="profile-card">
                    <img id="prof-avatar" src="" alt="Avatar" style="width:36px; height:36px; border-radius:50%; object-fit:cover; display:none;">
                    <div id="avatar-fallback" class="avatar-box">✓</div>
                    <div class="prof-info">
                        <h4 id="prof-name"></h4>
                        <p id="prof-detail">គណនីត្រឹមត្រូវ Verified</p>
                    </div>
                </div>
            </div>

            <div class="form-group">
                <div class="qty-header">
                    <div class="section-header-title" style="margin-bottom:0; color:#1C1C1E;">
                        <span style="background:#C53030; color:#fff; width:18px; height:18px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; font-size:10px;">2</span> ជ្រើសកញ្ចប់ (Select Package)
                    </div>
                    <div class="qty-box">
                        <span style="font-size:10px; color:#6B7280; font-weight:600;">ចំនួន</span>
                        <button class="qty-btn" type="button" onclick="changeQty(-1)">-</button>
                        <span class="qty-num" id="qty-val">1</span>
                        <button class="qty-btn" type="button" onclick="changeQty(1)">+</button>
                    </div>
                </div>

                <div class="items-grid" id="grid-send" style="margin-top:10px; display:none;">
                    <button type="button" class="item-card selected" onclick="selectItem(this, 0.14, '10 Robux')">
                        <div class="pkg-top-row">
                            <div class="gold-coin-badge"><div class="gold-coin-inner"></div></div>
                            <div class="pkg-meta">
                                <div class="item-price">$0.14</div>
                                <div class="item-name">10 Robux</div>
                            </div>
                        </div>
                        <span class="item-action">បានជ្រើសរើស</span>
                    </button>
                    <button type="button" class="item-card" onclick="selectItem(this, 1.00, '100 Robux')">
                        <div class="pkg-top-row">
                            <div class="gold-coin-badge"><div class="gold-coin-inner"></div></div>
                            <div class="pkg-meta">
                                <div class="item-price">$1.00</div>
                                <div class="item-name">100 Robux</div>
                            </div>
                        </div>
                        <span class="item-action">+ Add</span>
                    </button>
                    <button type="button" class="item-card" onclick="selectItem(this, 4.50, '500 Robux')">
                        <div class="pkg-top-row">
                            <div class="gold-coin-badge"><div class="gold-coin-inner"></div></div>
                            <div class="pkg-meta">
                                <div class="item-price">$4.50</div>
                                <div class="item-name">500 Robux</div>
                            </div>
                        </div>
                        <span class="item-action">+ Add</span>
                    </button>
                    <button type="button" class="item-card" onclick="selectItem(this, 9.30, '1000 Robux')">
                        <div class="pkg-top-row">
                            <div class="gold-coin-badge"><div class="gold-coin-inner"></div></div>
                            <div class="pkg-meta">
                                <div class="item-price">$9.30</div>
                                <div class="item-name">1000 Robux</div>
                            </div>
                        </div>
                        <span class="item-action">+ Add</span>
                    </button>
                </div>

                <div class="items-grid" id="grid-login" style="margin-top:10px; display:none;">
                    <button type="button" class="item-card selected" onclick="selectItem(this, 0.98, '80 Robux')">
                        <div class="pkg-top-row">
                            <div class="gold-coin-badge"><div class="gold-coin-inner"></div></div>
                            <div class="pkg-meta">
                                <div class="item-price">$0.98</div>
                                <div class="item-name">80 Robux</div>
                            </div>
                        </div>
                        <span class="item-action">បានជ្រើសរើស</span>
                    </button>
                    <button type="button" class="item-card" onclick="selectItem(this, 4.85, '500 Robux')">
                        <div class="pkg-top-row">
                            <div class="gold-coin-badge"><div class="gold-coin-inner"></div></div>
                            <div class="pkg-meta">
                                <div class="item-price">$4.85</div>
                                <div class="item-name">500 Robux</div>
                            </div>
                        </div>
                        <span class="item-action">+ Add</span>
                    </button>
                    <button type="button" class="item-card" onclick="selectItem(this, 9.50, '1000 Robux')">
                        <div class="pkg-top-row">
                            <div class="gold-coin-badge"><div class="gold-coin-inner"></div></div>
                            <div class="pkg-meta">
                                <div class="item-price">$9.50</div>
                                <div class="item-name">1000 Robux</div>
                            </div>
                        </div>
                        <span class="item-action">+ Add</span>
                    </button>
                    <button type="button" class="item-card" onclick="selectItem(this, 18.99, '2000 Robux')">
                        <div class="pkg-top-row">
                            <div class="gold-coin-badge"><div class="gold-coin-inner"></div></div>
                            <div class="pkg-meta">
                                <div class="item-price">$18.99</div>
                                <div class="item-name">2000 Robux</div>
                            </div>
                        </div>
                        <span class="item-action">+ Add</span>
                    </button>
                    <button type="button" class="item-card" onclick="selectItem(this, 48.00, '5000 Robux')">
                        <div class="pkg-top-row">
                            <div class="gold-coin-badge"><div class="gold-coin-inner"></div></div>
                            <div class="pkg-meta">
                                <div class="item-price">$48.00</div>
                                <div class="item-name">5000 Robux</div>
                            </div>
                        </div>
                        <span class="item-action">+ Add</span>
                    </button>
                    <button type="button" class="item-card" onclick="selectItem(this, 95.00, '10000 Robux')">
                        <div class="pkg-top-row">
                            <div class="gold-coin-badge"><div class="gold-coin-inner"></div></div>
                            <div class="pkg-meta">
                                <div class="item-price">$95.00</div>
                                <div class="item-name">10000 Robux</div>
                            </div>
                        </div>
                        <span class="item-action">+ Add</span>
                    </button>
                </div>

                <div class="items-grid" id="grid-service" style="margin-top:10px; display:none;">
                    <button type="button" class="item-card selected" onclick="selectItem(this, 1.00, 'ដោះ: Select')">
                        <div class="pkg-top-row">
                            <div class="gold-coin-badge"><div class="gold-coin-inner"></div></div>
                            <div class="pkg-meta">
                                <div class="item-price">$1.00</div>
                                <div class="item-name">ដោះ: Select</div>
                            </div>
                        </div>
                        <span class="item-action">បានជ្រើសរើស</span>
                    </button>
                    <button type="button" class="item-card" onclick="selectItem(this, 1.50, 'ដោះ: Unchecked')">
                        <div class="pkg-top-row">
                            <div class="gold-coin-badge"><div class="gold-coin-inner"></div></div>
                            <div class="pkg-meta">
                                <div class="item-price">$1.50</div>
                                <div class="item-name">ដោះ: Unchecked</div>
                            </div>
                        </div>
                        <span class="item-action">+ Add</span>
                    </button>
                    <button type="button" class="item-card" onclick="selectItem(this, 5.00, 'Voice chat')">
                        <div class="pkg-top-row">
                            <div class="gold-coin-badge"><div class="gold-coin-inner"></div></div>
                            <div class="pkg-meta">
                                <div class="item-price">$5.00</div>
                                <div class="item-name">Voice chat</div>
                            </div>
                        </div>
                        <span class="item-action">+ Add</span>
                    </button>
                </div>

                <div class="items-grid" id="grid-lucky" style="margin-top:10px; display:none;">
                    <button type="button" class="item-card selected" style="grid-column: 1 / -1;" onclick="selectItem(this, 0.50, 'ទិញដើម្បីបង្វល់យកអ្នកឈ្នះ')">
                        <div class="pkg-top-row">
                            <div class="gold-coin-badge"><div class="gold-coin-inner"></div></div>
                            <div class="pkg-meta">
                                <div class="item-price">$0.50</div>
                                <div class="item-name">ទិញដើម្បីបង្វល់យកអ្នកឈ្នះ</div>
                            </div>
                        </div>
                        <span class="item-action">បានជ្រើសរើស</span>
                    </button>
                </div>
            </div>

            <div id="pay-section-box" class="pay-section">
                <div style="font-size:13px; font-weight:700; margin-bottom:8px;">ជ្រើសការទូទាត់ (Acleda QR)</div>
                <div style="font-size:11px; margin-bottom:4px; opacity:0.9;">កូដបញ្ចុះតម្លៃ (ជម្រើស)</div>
                <div class="input-row" style="margin-top:0;">
                    <input type="text" class="input-field" placeholder="កូដបញ្ចុះតម្លៃ" style="background:#fff; color:#333;">
                    <button class="btn-check" type="button" style="background:#111827; color:#fff;">ប្រើ</button>
                </div>
                <div class="pay-box">
                    <div>
                        <div class="pay-name">ACLEDA / BAKONG KHQR</div>
                        <div class="pay-sub">ស្កែនទូទាត់ប្រាក់សុវត្ថិភាព</div>
                    </div>
                    <div style="color:#22C55E; font-weight:bold; font-size:16px;">✓</div>
                </div>
                <button class="btn-submit" type="button" onclick="showQR()">ទូទាត់ប្រាក់ឥឡូវនេះ</button>
            </div>

            <div id="lucky-direct-box" class="pay-section" style="display:none; background:#B45309; box-shadow: 0 4px 15px rgba(180, 83, 9, 0.3);">
                <div style="font-size:13px; font-weight:800; margin-bottom:4px;">🎲 ផ្សងសំណាងយកRobux ($0.50)</div>
                <div style="font-size:11px; opacity:0.95; line-height:1.4;">មិនចាំបាច់បង់ប្រាក់តាម QR ទេ — ចុចបញ្ជាក់រួចរាល់ ប្រព័ន្ធនឹងកត់ត្រា Order ចូល Track Order ភ្លាមៗ និងអាចស្វែងរក Order ID បាន។</div>
                <button class="btn-submit" type="button" onclick="submitLuckyOrderDirect()">✓ រួចរាល់ / ចូលរួមបង្វល់</button>
            </div>
        </div>

        <div id="subpage-view">
            <button class="back-menu-btn" type="button" onclick="navigateTo('home')">← ត្រឡប់ទៅ Home</button>

            <div id="page-track" class="subpage-card" style="display:none;">
                <div class="subpage-title">🔍 Track Order &amp; History</div>
                <div class="subpage-sub">ប្រវត្តិ Order របស់អ្នកត្រូវបានរក្សាទុកជាប់ជានិច្ចមិនបាត់ទៅណាទេ ហើយ Admin អាចស្វែងរក Order ID របស់ភ្ញៀវបាន។</div>

                <div class="tab-pill-row">
                    <button id="tab-order-id" type="button" class="tab-pill-btn active" onclick="setTrackMode('orderId')">Search by Order ID</button>
                    <button id="tab-user-id" type="button" class="tab-pill-btn" onclick="setTrackMode('userId')">By Username / Email</button>
                </div>

                <div class="search-row">
                    <input type="text" id="track-search-input" class="input-field" placeholder="ឧ. MEW123456789 ឬ ឈ្មោះភ្ញៀវ..." oninput="renderTrackOrders()">
                    <button type="button" class="btn-search-order" onclick="renderTrackOrders()">Search</button>
                    <button type="button" class="btn-clear-search" onclick="clearTrackSearch()">All</button>
                </div>

                <div id="track-orders-list" class="order-history-list"></div>
            </div>

            <div id="page-account" class="subpage-card" style="display:none;">
                <div class="subpage-title">👤 My Account (អ៊ីមែលគណនី)</div>
                <div class="subpage-sub">ភ្ញៀវត្រូវ Log in អ៊ីមែលផ្ទាល់ខ្លួនមុនពេល Topup Robux ដើម្បីភ្ជាប់ប្រវត្តិ Order របស់អ្នក។</div>
                <div id="account-status-box" class="notice-box" style="margin-bottom:12px;"></div>
                <button type="button" class="btn-check" style="width:100%; padding:12px;" onclick="openEmailAuthModal()">⚙️ គ្រប់គ្រង / ប្ដូរ Email Account</button>
            </div>

            <div id="page-privacy" class="subpage-card" style="display:none;">
                <div class="subpage-title">🛡️ Privacy Policy</div>
                <div class="subpage-sub" style="margin-bottom:8px;">MEW STORE — បញ្ចូលហ្គេមកម្ពុជា</div>
                <div class="notice-box" style="margin-bottom:0;">
                    <ul>
                        <li>យើងប្រើប្រាស់អ៊ីមែល និង Roblox Username របស់អ្នកតែសម្រាប់ដំណើរការ Order និងរក្សាប្រវត្តិបញ្ជាទិញប៉ុណ្ណោះ។</li>
                        <li>ទិន្នន័យ Order ត្រូវបានរក្សាទុកក្នុង Browser/Server ដើម្បីងាយស្រួល Track Order និងផ្ទៀងផ្ទាត់ Order ID។</li>
                    </ul>
                </div>
            </div>

            <div id="page-terms" class="subpage-card" style="display:none;">
                <div class="subpage-title">📄 Terms of Service</div>
                <div class="subpage-sub" style="margin-bottom:8px;">លក្ខខណ្ឌប្រើប្រាស់សេវាកម្ម MEW STORE</div>
                <div class="notice-box" style="margin-bottom:0;">
                    <ul>
                        <li>សូមពិនិត្យ Username និងកញ្ចប់ឱ្យបានត្រឹមត្រូវមុនពេលបញ្ជាទិញ។</li>
                        <li>ប្រសិនបើមានបញ្ហា សូមរក្សា Order ID ហើយទាក់ទងមក Live Chat ដើម្បីឱ្យ Admin ជួយពិនិត្យ។</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>

    <div id="modal-email-auth" class="modal">
        <div class="modal-content">
            <button class="modal-close-x" type="button" onclick="closeEmailAuthModal()">✕</button>
            <div class="modal-header-box">
                <span class="khqr-badge-tag">EMAIL ACCOUNT</span>
                <div class="modal-title-main">Log in អ៊ីមែលផ្ទាល់ខ្លួន</div>
                <div class="modal-sub-bank">ចាំបាច់មុនពេល Topup Robux</div>
            </div>
            <div class="modal-footer-pad" style="text-align:left;">
                <div style="font-size:11px; font-weight:700; color:#374151; margin-bottom:4px;">អ៊ីមែលរបស់អ្នក (Personal Email) *</div>
                <input type="email" id="auth-email-input" class="input-field" placeholder="example@gmail.com" style="margin-bottom:10px;">

                <div style="font-size:11px; font-weight:700; color:#374151; margin-bottom:4px;">ឈ្មោះគណនី (ជម្រើស)</div>
                <input type="text" id="auth-name-input" class="input-field" placeholder="ឧ. Sokha" style="margin-bottom:14px;">

                <button type="button" class="btn-close" onclick="saveEmailLogin()">✓ Log in ឥឡូវនេះ</button>
                <button id="btn-logout-email" type="button" class="btn-another" style="margin-top:8px; display:none;" onclick="logoutEmailAccount()">Log out គណនី</button>
            </div>
        </div>
    </div>

    <div id="modal-admin-search-id" class="modal">
        <div class="modal-content" style="max-width:440px; text-align:left; padding:18px;">
            <button class="modal-close-x" type="button" onclick="closeAdminSearchId()">✕</button>
            <div class="khqr-badge-tag">ADMIN ORDER SEARCH</div>
            <div class="modal-title-main" style="margin-bottom:4px;">ស្វែងរក Order ID ភ្ញៀវ</div>
            <div class="modal-sub-bank">វាយលេខ Order ID ដើម្បីឆែកព័ត៌មានបញ្ជាទិញភ្លាមៗ</div>

            <div class="input-row" style="margin-bottom:10px;">
                <input type="password" id="admin-key-id" class="input-field" placeholder="Admin Key (MEW2026ADMIN)">
                <input type="text" id="admin-order-id-input" class="input-field" placeholder="ឧ. MEW52893714" oninput="searchOrderById()">
                <button type="button" class="btn-check" onclick="searchOrderById()">Search</button>
            </div>

            <div id="admin-order-id-result" class="order-history-list" style="max-height:50dvh; overflow-y:auto;">
                <div class="empty-history-box">បញ្ចូល Admin Key និង Order ID ដើម្បីស្វែងរក។</div>
            </div>
        </div>
    </div>

    <div id="modal-qr" class="modal">
        <div class="modal-content">
            <button class="modal-close-x" type="button" onclick="closeQR()">✕</button>
            <div class="modal-header-box">
                <span class="khqr-badge-tag">KHQR PAYMENT</span>
                <div class="modal-title-main">ស្គេនទូទាត់ប្រាក់</div>
                <div class="modal-sub-bank">ACLEDA BANK</div>
            </div>

            <div class="price-display-box">
                <div class="price-label-sm">ទឹកប្រាក់សរុប</div>
                <div class="total-price" id="qr-usd">$0.14</div>
                <div class="total-khr" id="qr-khr">(~574 ៛)</div>
            </div>

            <div class="qr-img-wrap">
                <img src="https://raw.githubusercontent.com/meowtopup666-jpg/mew-store/main/IMG_3597.jpeg" alt="KHQR Payment" class="qr-img">
            </div>

            <div class="modal-footer-pad">
                <div class="scan-instruction">សូមថតរូបអេក្រង់ (Screenshot) ឬស្កែន QR នេះដើម្បីទូទាត់ប្រាក់</div>
                <div class="countdown-timer-box">
                    <span>⏱ QR ផុតកំណត់ក្នុង៖</span>
                    <span id="countdown-display" style="font-size:14px; font-variant-numeric: tabular-nums;">00:59</span>
                </div>
                <button class="btn-close" type="button" onclick="confirmPaymentDone()">រួចរាល់ / បិទ (Done)</button>
            </div>
        </div>
    </div>

    <div id="modal-quicksign-video" class="modal">
        <div class="modal-content">
            <button class="modal-close-x" type="button" onclick="closeQuickSignModal()">✕</button>
            <div class="modal-header-box">
                <span class="guide-badge-tag">VIDEO TUTORIAL</span>
                <div class="modal-title-main">របៀប Quick Sign-in</div>
                <div class="modal-sub-bank">មគ្គុទ្ទេសក៍ភ្ជាប់គណនី Roblox តាម Quick Sign-in</div>
            </div>

            <div class="video-player-wrap">
                <video id="quicksign-video-el" class="guide-video-el" src="https://raw.githubusercontent.com/meowtopup666-jpg/mew-store/main/ScreenRecording_11-24-2026%2013-44-33_1.mov" controls playsinline preload="metadata"></video>
            </div>

            <div class="modal-footer-pad">
                <div class="guide-steps-box">
                    <strong>ជំហានងាយៗ៖</strong>
                    <ol>
                        <li>បើកកម្មវិធី Roblox ហើយចុចលើ tab <strong>Me</strong> ខាងក្រោម។</li>
                        <li>ចុចលើ icon ម៉ឺនុយ (☰) នៅជ្រុងខាងលើស្ដាំ។</li>
                        <li>រំកិលចុះក្រោម រួចចុច <strong>Quick sign-in</strong>។</li>
                        <li>បញ្ចូលកូដ (Code) ដែលផ្ដល់ដោយ Admin រួចចុច <strong>Continue</strong>។</li>
                    </ol>
                </div>
                <button class="btn-close" type="button" onclick="closeQuickSignModal()">បិទវីដេអូ</button>
            </div>
        </div>
    </div>

    <div id="success-modal" class="success-modal">
        <div class="success-content">
            <div class="success-icon-circle">✓</div>
            <div class="success-title">Payment Successful</div>
            <div class="success-sub">Order របស់អ្នកត្រូវបានរក្សាទុកក្នុង Track Order រួចរាល់។</div>

            <div class="receipt-box">
                <div class="receipt-row">
                    <span class="receipt-label">Email</span>
                    <span class="receipt-val" id="rec-email" style="font-size:11px;">-</span>
                </div>
                <div class="receipt-row">
                    <span class="receipt-label">Product</span>
                    <span class="receipt-val" id="rec-product">10 Robux x1</span>
                </div>
                <div class="receipt-row">
                    <span class="receipt-label">Total</span>
                    <span class="receipt-val" id="rec-total">$0.14</span>
                </div>
                <div class="receipt-row">
                    <span class="receipt-label">Game</span>
                    <span class="receipt-val" id="rec-game">Robux Send</span>
                </div>
                <div class="receipt-row">
                    <span class="receipt-label">ID</span>
                    <span class="receipt-val" id="rec-player">PlayerName123</span>
                </div>
                <div class="receipt-row">
                    <span class="receipt-label">Payment Method</span>
                    <span class="receipt-val" id="rec-method">ACLEDA KHQR</span>
                </div>
                <div class="receipt-row">
                    <span class="receipt-label">Order ID</span>
                    <div class="order-id-group">
                        <span class="receipt-val" id="rec-orderid" style="font-size:11px;">MEW52893714</span>
                        <button class="copy-btn-sm" type="button" onclick="copyOrderId()">Copy</button>
                    </div>
                </div>
                <div class="receipt-row">
                    <span class="receipt-label">Date</span>
                    <span class="receipt-val" id="rec-date" style="font-size:11px;">Nov 24, 2026</span>
                </div>
            </div>

            <div class="chat-alert-box">
                Order ត្រូវបានរក្សាទុកនៅ <strong>Track Order</strong> ហើយ។ សូមចុច Live Chat ខាងក្រោម ដើម្បីផ្ញើ Order ID ទៅកាន់ក្រុមការងារ!
            </div>

            <div class="action-stack">
                <button type="button" onclick="sendOrderIdToLiveChat()" class="btn-send-chat">💬 Live Chat</button>
                <button type="button" onclick="openTrackFromSuccess()" class="btn-another">🔍 មើលក្នុង Track Order</button>
                <button class="btn-another" type="button" onclick="closeSuccessModal()">Top up another</button>
            </div>
        </div>
    </div>

    <button id="floating-chat-btn" class="live-chat-floating-btn" type="button" onclick="openChatWidget()" title="Live Chat">
        <img src="https://raw.githubusercontent.com/meowtopup666-jpg/mew-store/main/IMG_3629.jpeg" alt="Live Chat">
        <span class="floating-online-badge"></span>
    </button>

    <div id="chat-widget" class="chat-widget-box">
        <div class="chat-header">
            <div class="chat-header-left">
                <div class="chat-agent-avatar">
                    <img src="https://raw.githubusercontent.com/meowtopup666-jpg/mew-store/main/IMG_3629.jpeg" alt="Support">
                </div>
                <div>
                    <div class="chat-header-title">Live Chat</div>
                    <div class="chat-header-sub"><span class="chat-dot"></span> MEW STORE Support is assisting you.</div>
                </div>
            </div>
            <button class="chat-close-x" type="button" onclick="closeChatWidget()">✕</button>
        </div>

        <div class="chat-guide-bar">
            <button type="button" class="chat-guide-btn" onclick="openQuickSignModal()">▶ វីដេអូបង្រៀន Quick Sign-in</button>
        </div>

        <div id="chat-body" class="chat-body"></div>

        <div class="chat-footer">
            <input type="file" id="chat-media-input" accept="image/*,video/*" style="display:none;" onchange="handleMediaSelected(event)">

            <button id="btn-attach-media" class="chat-tool-btn" type="button" onclick="triggerMediaPicker()" title="ផ្ញើរូបភាព ឬ វីដេអូ">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="3" ry="3"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
            </button>

            <button id="btn-record-voice" class="chat-tool-btn" type="button" onclick="startVoiceRecording()" title="ថតសំឡេង">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                    <line x1="12" y1="19" x2="12" y2="23"></line>
                    <line x1="8" y1="23" x2="16" y2="23"></line>
                </svg>
            </button>

            <div id="voice-rec-bar" class="voice-rec-bar">
                <div class="voice-rec-left">
                    <span class="rec-dot"></span>
                    <span id="voice-rec-timer">00:00</span>
                </div>
                <div class="voice-rec-actions">
                    <button type="button" class="voice-cancel-btn" onclick="cancelVoiceRecording()">បោះបង់</button>
                    <button type="button" class="voice-send-btn" onclick="stopAndSendVoice()">ផ្ញើ</button>
                </div>
            </div>

            <input type="text" id="chat-input-field" class="chat-input" placeholder="Type a message..." onkeypress="handleChatKeyPress(event)">
            <button id="btn-send-text" class="chat-send-btn" type="button" onclick="sendUserMessage()">➤</button>
        </div>
    </div>

    <div id="img-lightbox" class="img-lightbox" onclick="closeImageLightbox()">
        <img id="lightbox-img" src="" alt="Preview">
    </div>

    <script>
        const API_BASE_URL = "https://mew-store.onrender.com";
        const chatSessionId = localStorage.getItem("mew_chat_session") || ("mew_" + Math.random().toString(36).slice(2, 10));
        localStorage.setItem("mew_chat_session", chatSessionId);

        const CHAT_HISTORY_KEY = "mew_chat_history_" + chatSessionId;
        const LAST_POLL_KEY = "mew_chat_last_poll_" + chatSessionId;
        const USER_EMAIL_KEY = "mew_store_user_email";
        const USER_NAME_KEY = "mew_store_user_name";
        const ORDERS_STORAGE_KEY = "mew_store_orders_history_v1";

        let lastPollTime = parseInt(localStorage.getItem(LAST_POLL_KEY) || "0", 10);
        let chatHistory = [];
        let orderHistory = [];
        let pendingServiceAfterLogin = null;
        let trackSearchMode = 'orderId';

        var currentPrice = 0.14;
        var currentQty = 1;
        var selectedItemName = '10 Robux';
        var isUserChecked = false;
        var activeType = 'send';
        var generatedOrderId = '';
        var orderSentToChat = false;
        var countdownInterval = null;

        var mediaRecorder = null;
        var audioChunks = [];
        var voiceTimerInterval = null;
        var voiceSeconds = 0;
        var isVoiceCanceled = false;

        function getLoggedInEmail() {
            return (localStorage.getItem(USER_EMAIL_KEY) || "").trim();
        }

        function getLoggedInName() {
            return (localStorage.getItem(USER_NAME_KEY) || "").trim();
        }

        function loadOrdersHistory() {
            try {
                var raw = localStorage.getItem(ORDERS_STORAGE_KEY);
                orderHistory = raw ? JSON.parse(raw) : [];
                if (!Array.isArray(orderHistory)) orderHistory = [];
            } catch (_) {
                orderHistory = [];
            }
            updateOrderCounterBadge();
        }

        async function saveOrderToHistory(orderObj) {
            loadOrdersHistory();
            orderHistory.unshift(orderObj);
            try {
                localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orderHistory));
            } catch (_) {}
            updateOrderCounterBadge();

            try {
                await fetch(API_BASE_URL + "/api/orders/create", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(orderObj)
                });
            } catch (_) {}
        }

        function updateOrderCounterBadge() {
            var badge = document.getElementById('drawer-order-count');
            if (badge) badge.innerText = String(orderHistory.length);
        }

        function refreshAuthUI() {
            var email = getLoggedInEmail();
            var name = getLoggedInName();
            var hdrBtn = document.getElementById('header-account-btn');
            var stripBtn = document.getElementById('email-strip-btn');
            var stripTitle = document.getElementById('email-strip-title');
            var stripSub = document.getElementById('email-strip-sub');
            var drawerName = document.getElementById('drawer-user-name');
            var drawerEmail = document.getElementById('drawer-user-email');
            var drawerAvatar = document.getElementById('drawer-avatar');
            var drawerAuthBtn = document.getElementById('drawer-auth-btn');
            var logoutBtn = document.getElementById('btn-logout-email');
            var accStatus = document.getElementById('account-status-box');

            if (email) {
                if (hdrBtn) {
                    hdrBtn.innerText = '✓ ' + email;
                    hdrBtn.classList.add('logged-in');
                }
                if (stripBtn) {
                    stripBtn.innerText = '✓ ភ្ជាប់ហើយ';
                    stripBtn.classList.add('verified');
                }
                if (stripTitle) stripTitle.innerText = '✓ គណនីអ៊ីមែលបាន Log in រួចរាល់';
                if (stripSub) stripSub.innerText = email + (name ? (' (' + name + ')') : '');
                if (drawerName) drawerName.innerText = name || email.split('@')[0];
                if (drawerEmail) drawerEmail.innerText = email;
                if (drawerAvatar) drawerAvatar.innerText = (name || email)[0].toUpperCase();
                if (drawerAuthBtn) {
                    drawerAuthBtn.innerText = 'Log out (' + email + ')';
                    drawerAuthBtn.className = 'drawer-auth-btn logout';
                    drawerAuthBtn.onclick = logoutEmailAccount;
                }
                if (logoutBtn) logoutBtn.style.display = 'block';
                if (accStatus) {
                    accStatus.innerHTML = '<span class="notice-badge" style="background:#16A34A;">LOGGED IN</span><ul><li><strong>Email:</strong> ' + email + '</li><li><strong>Name:</strong> ' + (name || '-') + '</li></ul>';
                }
            } else {
                if (hdrBtn) {
                    hdrBtn.innerText = '📧 Log in';
                    hdrBtn.classList.remove('logged-in');
                }
                if (stripBtn) {
                    stripBtn.innerText = 'Log in';
                    stripBtn.classList.remove('verified');
                }
                if (stripTitle) stripTitle.innerText = '⚠️ ចាំបាច់ Log in Email មុន Topup Robux';
                if (stripSub) stripSub.innerText = 'សូមចូលអ៊ីមែលផ្ទាល់ខ្លួនដើម្បីរក្សាប្រវត្តិ Order មិនបាត់';
                if (drawerName) drawerName.innerText = 'Guest User';
                if (drawerEmail) drawerEmail.innerText = 'សូម Log in អ៊ីមែលផ្ទាល់ខ្លួន';
                if (drawerAvatar) drawerAvatar.innerText = 'M';
                if (drawerAuthBtn) {
                    drawerAuthBtn.innerText = 'Log in with Email';
                    drawerAuthBtn.className = 'drawer-auth-btn login';
                    drawerAuthBtn.onclick = function () { closeDrawer(); openEmailAuthModal(); };
                }
                if (logoutBtn) logoutBtn.style.display = 'none';
                if (accStatus) {
                    accStatus.innerHTML = '<span class="notice-badge">NOT LOGGED IN</span><ul><li>អ្នកមិនទាន់ Log in អ៊ីមែលផ្ទាល់ខ្លួននៅឡើយទេ។ សូម Log in មុន Topup Robux។</li></ul>';
                }
            }
        }

        function openDrawer() {
            document.getElementById('drawer-backdrop').classList.add('active');
            document.getElementById('side-drawer').classList.add('open');
        }

        function closeDrawer() {
            document.getElementById('drawer-backdrop').classList.remove('active');
            document.getElementById('side-drawer').classList.remove('open');
        }

        function navigateTo(page) {
            closeDrawer();
            var menuSec = document.getElementById('top-menu-section');
            var detailSec = document.getElementById('detail-workflow');
            var subSec = document.getElementById('subpage-view');

            menuSec.style.display = 'none';
            detailSec.style.display = 'none';
            subSec.style.display = 'none';

            document.getElementById('page-track').style.display = 'none';
            document.getElementById('page-account').style.display = 'none';
            document.getElementById('page-privacy').style.display = 'none';
            document.getElementById('page-terms').style.display = 'none';

            if (page === 'home') {
                menuSec.style.display = 'block';
            } else if (page === 'track') {
                subSec.style.display = 'block';
                document.getElementById('page-track').style.display = 'block';
                renderTrackOrders();
            } else if (page === 'account') {
                subSec.style.display = 'block';
                document.getElementById('page-account').style.display = 'block';
                refreshAuthUI();
            } else if (page === 'privacy') {
                subSec.style.display = 'block';
                document.getElementById('page-privacy').style.display = 'block';
            } else if (page === 'terms') {
                subSec.style.display = 'block';
                document.getElementById('page-terms').style.display = 'block';
            }
        }

        function openEmailAuthModal() {
            document.getElementById('auth-email-input').value = getLoggedInEmail();
            document.getElementById('auth-name-input').value = getLoggedInName();
            document.getElementById('modal-email-auth').classList.add('active');
            syncFloatingButton();
        }

        function closeEmailAuthModal() {
            document.getElementById('modal-email-auth').classList.remove('active');
            syncFloatingButton();
        }

        function saveEmailLogin() {
            var emailVal = document.getElementById('auth-email-input').value.trim();
            var nameVal = document.getElementById('auth-name-input').value.trim();
            if (!emailVal || !emailVal.includes('@') || !emailVal.includes('.')) {
                alert('សូមបញ្ចូលអ៊ីមែលផ្ទាល់ខ្លួនឱ្យបានត្រឹមត្រូវ (ឧ. name@gmail.com)!');
                return;
            }
            localStorage.setItem(USER_EMAIL_KEY, emailVal);
            localStorage.setItem(USER_NAME_KEY, nameVal);
            refreshAuthUI();
            closeEmailAuthModal();

            if (pendingServiceAfterLogin) {
                var nextType = pendingServiceAfterLogin;
                pendingServiceAfterLogin = null;
                openService(nextType);
            }
        }

        function logoutEmailAccount() {
            localStorage.removeItem(USER_EMAIL_KEY);
            localStorage.removeItem(USER_NAME_KEY);
            refreshAuthUI();
            closeEmailAuthModal();
            navigateTo('home');
        }

        function openAdminSearchId() {
            document.getElementById('admin-key-id').value = localStorage.getItem('mew_admin_key') || '';
            document.getElementById('modal-admin-search-id').classList.add('active');
            syncFloatingButton();
            searchOrderById();
        }

        function closeAdminSearchId() {
            document.getElementById('modal-admin-search-id').classList.remove('active');
            syncFloatingButton();
        }

        async function searchOrderById() {
            var key = document.getElementById('admin-key-id').value.trim();
            var orderIdQuery = document.getElementById('admin-order-id-input').value.trim();
            var resultBox = document.getElementById('admin-order-id-result');

            if (!key) {
                resultBox.innerHTML = '<div class="empty-history-box">សូមបញ្ចូល Admin Key ជាមុនសិន!</div>';
                return;
            }
            localStorage.setItem('mew_admin_key', key);

            try {
                const res = await fetch(
                    API_BASE_URL + "/api/admin/orders/search-id?orderId=" + encodeURIComponent(orderIdQuery),
                    { headers: { "x-admin-key": key } }
                );
                const data = await res.json();

                if (!data.ok) {
                    resultBox.innerHTML = '<div class="empty-history-box" style="color:#B91C1C;">Admin Key មិនត្រឹមត្រូវ!</div>';
                    return;
                }

                if (!data.orders || data.orders.length === 0) {
                    resultBox.innerHTML = '<div class="empty-history-box">រកមិនឃើញ Order ID នេះទេ។</div>';
                    return;
                }

                resultBox.innerHTML = '';
                data.orders.forEach(function (ord) {
                    var card = document.createElement('div');
                    card.className = 'history-order-card';
                    card.innerHTML =
                        '<div class="history-top">' +
                            '<span class="history-game">' + ord.orderId + '</span>' +
                            '<span class="history-paid-badge">' + (ord.status || 'PENDING') + '</span>' +
                        '</div>' +
                        '<div class="history-meta">' +
                            'សេវាកម្ម: <strong>' + ord.gameName + '</strong><br>' +
                            'កញ្ចប់: <strong>' + ord.product + ' x' + ord.qty + '</strong> ($' + ord.totalUSD + ')<br>' +
                            'Username: <strong>' + ord.username + '</strong><br>' +
                            'Email: ' + (ord.email || '-') + '<br>' +
                            'Date: ' + (ord.date || '-') +
                        '</div>';
                    resultBox.appendChild(card);
                });
            } catch (_) {
                resultBox.innerHTML = '<div class="empty-history-box">មិនអាចភ្ជាប់ទៅ Server បានទេ។</div>';
            }
        }

        function setTrackMode(mode) {
            trackSearchMode = mode;
            document.getElementById('tab-order-id').classList.toggle('active', mode === 'orderId');
            document.getElementById('tab-user-id').classList.toggle('active', mode === 'userId');
            var inp = document.getElementById('track-search-input');
            inp.placeholder = (mode === 'orderId')
                ? 'ស្វែងរក Order ID (ឧ. MEW123456789)...'
                : 'ស្វែងរក Username ឬ Email...';
            renderTrackOrders();
        }

        function clearTrackSearch() {
            document.getElementById('track-search-input').value = '';
            renderTrackOrders();
        }

        function renderTrackOrders() {
            loadOrdersHistory();
            var q = (document.getElementById('track-search-input').value || '').trim().toLowerCase();
            var listEl = document.getElementById('track-orders-list');
            if (!listEl) return;

            var filtered = orderHistory.filter(function (ord) {
                if (!q) return true;
                var oid = (ord.orderId || '').toLowerCase();
                var uname = (ord.username || '').toLowerCase();
                var email = (ord.email || '').toLowerCase();
                var game = (ord.gameName || '').toLowerCase();
                if (trackSearchMode === 'orderId') {
                    return oid.includes(q);
                }
                return uname.includes(q) || email.includes(q) || game.includes(q) || oid.includes(q);
            });

            if (filtered.length === 0) {
                listEl.innerHTML = '<div class="empty-history-box">មិនទាន់មាន Order ត្រូវនឹងការស្វែងរកទេ។</div>';
                return;
            }

            listEl.innerHTML = '';
            filtered.forEach(function (ord) {
                var card = document.createElement('div');
                card.className = 'history-order-card';
                card.innerHTML =
                    '<div class="history-top">' +
                        '<span class="history-game">' + ord.gameName + ' — $' + ord.totalUSD + '</span>' +
                        '<span class="history-paid-badge">RECORDED</span>' +
                    '</div>' +
                    '<div class="history-meta">' +
                        'កញ្ចប់: <strong>' + ord.product + ' x' + ord.qty + '</strong><br>' +
                        'Username: <strong>' + ord.username + '</strong><br>' +
                        'Email: ' + (ord.email || '-') + '<br>' +
                        'Date: ' + ord.date +
                    '</div>' +
                    '<div class="history-order-id">' +
                        '<span>Order ID: ' + ord.orderId + '</span>' +
                        '<button type="button" class="copy-btn-sm" onclick="copySpecificOrderId(\'' + ord.orderId + '\')">Copy ID</button>' +
                    '</div>';
                listEl.appendChild(card);
            });
        }

        function copySpecificOrderId(idStr) {
            navigator.clipboard.writeText(idStr);
            alert('Copied Order ID: ' + idStr);
        }

        function formatNowTime() {
            return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
        }

        function saveChatHistory() {
            try {
                if (chatHistory.length > 150) {
                    chatHistory = chatHistory.slice(-150);
                }
                localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(chatHistory));
            } catch (e) {
                try {
                    chatHistory = chatHistory.slice(-30);
                    localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(chatHistory));
                } catch (_) {}
            }
        }

        function openImageLightbox(src) {
            var lb = document.getElementById('img-lightbox');
            var img = document.getElementById('lightbox-img');
            if (lb && img && src) {
                img.src = src;
                lb.classList.add('active');
            }
        }

        function closeImageLightbox() {
            var lb = document.getElementById('img-lightbox');
            if (lb) lb.classList.remove('active');
        }

        function renderMessageElement(item) {
            var chatBody = document.getElementById('chat-body');
            if (!chatBody || !item) return;

            if (item.type === 'order') {
                var orderData = item.orderData;
                var card = document.createElement('div');
                card.className = 'order-summary-card';
                card.innerHTML =
                    '<div class="order-card-top">' +
                        '<span class="order-card-title">/Roblox | New Order</span>' +
                        '<span class="order-card-badge">SENT</span>' +
                    '</div>' +
                    '<div class="order-card-row"><span class="order-card-label">Order ID</span><span class="order-card-val">' + orderData.orderId + '</span></div>' +
                    '<div class="order-card-row"><span class="order-card-label">Service</span><span class="order-card-val">' + orderData.gameName + '</span></div>' +
                    '<div class="order-card-row"><span class="order-card-label">Username</span><span class="order-card-val">' + orderData.username + '</span></div>' +
                    '<div class="order-card-row"><span class="order-card-label">Amount</span><span class="order-card-val">$' + orderData.totalUSD + ' USD</span></div>' +
                    '<div class="order-card-row"><span class="order-card-label">Item</span><span class="order-card-val">' + orderData.product + ' x' + orderData.qty + '</span></div>';

                chatBody.appendChild(card);
            } else if (item.type === 'photo' || item.type === 'video' || item.type === 'voice') {
                var wrapper = document.createElement('div');
                wrapper.className = 'msg-wrapper ' + item.sender;

                if (item.sender === 'admin') {
                    var senderLabel = document.createElement('span');
                    senderLabel.className = 'msg-sender-name';
                    senderLabel.innerText = 'MEW STORE';
                    wrapper.appendChild(senderLabel);
                }

                var msgEl = document.createElement('div');
                msgEl.className = 'chat-msg media-bubble ' + item.sender;

                if (item.type === 'photo') {
                    var img = document.createElement('img');
                    img.className = 'chat-media-img';
                    img.src = item.mediaUrl;
                    img.alt = 'Photo';
                    img.onclick = function () { openImageLightbox(item.mediaUrl); };
                    msgEl.appendChild(img);
                } else if (item.type === 'video') {
                    var vid = document.createElement('video');
                    vid.className = 'chat-media-video';
                    vid.src = item.mediaUrl;
                    vid.controls = true;
                    vid.playsInline = true;
                    msgEl.appendChild(vid);
                } else if (item.type === 'voice') {
                    var aud = document.createElement('audio');
                    aud.className = 'chat-media-audio';
                    aud.src = item.mediaUrl;
                    aud.controls = true;
                    msgEl.appendChild(aud);
                }

                if (item.caption) {
                    var cap = document.createElement('div');
                    cap.className = 'media-caption';
                    cap.innerText = item.caption;
                    msgEl.appendChild(cap);
                }

                wrapper.appendChild(msgEl);

                var timeEl = document.createElement('span');
                timeEl.className = 'msg-time';
                timeEl.innerText = item.time || formatNowTime();
                wrapper.appendChild(timeEl);

                chatBody.appendChild(wrapper);
            } else {
                var wrapper = document.createElement('div');
                wrapper.className = 'msg-wrapper ' + item.sender;

                if (item.sender === 'admin') {
                    var senderLabel = document.createElement('span');
                    senderLabel.className = 'msg-sender-name';
                    senderLabel.innerText = 'MEW STORE';
                    wrapper.appendChild(senderLabel);
                }

                var msgEl = document.createElement('div');
                msgEl.className = 'chat-msg ' + item.sender;
                msgEl.innerText = item.text;
                wrapper.appendChild(msgEl);

                var timeEl = document.createElement('span');
                timeEl.className = 'msg-time';
                timeEl.innerText = item.time || formatNowTime();
                wrapper.appendChild(timeEl);

                chatBody.appendChild(wrapper);
            }

            chatBody.scrollTop = chatBody.scrollHeight;
        }

        function initChatHistory() {
            try {
                var saved = localStorage.getItem(CHAT_HISTORY_KEY);
                if (saved) {
                    chatHistory = JSON.parse(saved);
                }
            } catch (_) {
                chatHistory = [];
            }

            if (!Array.isArray(chatHistory) || chatHistory.length === 0) {
                chatHistory = [{
                    type: 'msg',
                    sender: 'admin',
                    text: 'សួស្ដី! តើ MEW STORE អាចជួយអ្វីដល់អ្នកបានដែរ? បើមានចម្ងល់អាចសួរបានណា។',
                    time: formatNowTime()
                }];
                saveChatHistory();
            }

            var chatBody = document.getElementById('chat-body');
            if (chatBody) chatBody.innerHTML = '';
            chatHistory.forEach(function (item) {
                renderMessageElement(item);
            });
        }

        initChatHistory();
        loadOrdersHistory();
        refreshAuthUI();

        function syncFloatingButton() {
            var btn = document.getElementById('floating-chat-btn');
            var qrOpen = document.getElementById('modal-qr').classList.contains('active');
            var videoOpen = document.getElementById('modal-quicksign-video').classList.contains('active');
            var successOpen = document.getElementById('success-modal').classList.contains('active');
            var chatOpen = document.getElementById('chat-widget').classList.contains('active');
            var authOpen = document.getElementById('modal-email-auth').classList.contains('active');
            var adminIdOpen = document.getElementById('modal-admin-search-id').classList.contains('active');
            if (qrOpen || videoOpen || successOpen || chatOpen || authOpen || adminIdOpen) {
                btn.classList.add('hidden-btn');
            } else {
                btn.classList.remove('hidden-btn');
            }
        }

        function openQuickSignModal() {
            var modal = document.getElementById('modal-quicksign-video');
            var video = document.getElementById('quicksign-video-el');
            modal.classList.add('active');
            syncFloatingButton();
            if (video) {
                video.currentTime = 0;
                video.play().catch(function () {});
            }
        }

        function closeQuickSignModal() {
            var modal = document.getElementById('modal-quicksign-video');
            var video = document.getElementById('quicksign-video-el');
            if (video) {
                video.pause();
            }
            modal.classList.remove('active');
            syncFloatingButton();
        }

        function appendChatMessage(text, sender, serverTime) {
            if (!text) return;

            if (serverTime && chatHistory.some(function (h) { return h.serverTime === serverTime && h.text === text; })) {
                return;
            }

            var item = {
                type: 'msg',
                sender: sender,
                text: text,
                time: formatNowTime(),
                serverTime: serverTime || null
            };

            chatHistory.push(item);
            saveChatHistory();
            renderMessageElement(item);
        }

        function appendMediaMessage(mediaType, mediaUrl, sender, caption, serverTime) {
            if (!mediaUrl) return;

            if (serverTime && chatHistory.some(function (h) { return h.serverTime === serverTime && h.mediaUrl === mediaUrl; })) {
                return;
            }

            var item = {
                type: mediaType,
                sender: sender,
                mediaUrl: mediaUrl,
                caption: caption || '',
                time: formatNowTime(),
                serverTime: serverTime || null
            };

            chatHistory.push(item);
            saveChatHistory();
            renderMessageElement(item);
        }

        function appendOrderSummaryCard(orderData) {
            if (!orderData) return;

            var item = {
                type: 'order',
                orderData: orderData,
                time: formatNowTime()
            };

            chatHistory.push(item);
            saveChatHistory();
            renderMessageElement(item);
        }

        async function pushToTelegramServer(text) {
            try {
                await fetch(API_BASE_URL + "/api/chat/send", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ sessionId: chatSessionId, message: text })
                });
            } catch (_) {}
        }

        async function pushMediaToTelegramServer(fileOrBlob, mediaType, filename) {
            try {
                var formData = new FormData();
                formData.append("sessionId", chatSessionId);
                formData.append("type", mediaType);
                formData.append("file", fileOrBlob, filename);

                const res = await fetch(API_BASE_URL + "/api/chat/send-media", {
                    method: "POST",
                    body: formData
                });
                const data = await res.json();
                return data;
            } catch (_) {
                return null;
            }
        }

        function triggerMediaPicker() {
            var input = document.getElementById('chat-media-input');
            if (input) {
                input.value = '';
                input.click();
            }
        }

        function fileToDataURL(file) {
            return new Promise(function (resolve, reject) {
                var reader = new FileReader();
                reader.onload = function (e) { resolve(e.target.result); };
                reader.onerror = reject;
                reader.readAsDataURL(file);
            });
        }

        async function handleMediaSelected(event) {
            var file = event.target.files && event.target.files[0];
            if (!file) return;

            var isVideo = file.type.startsWith('video/');
            var isImage = file.type.startsWith('image/');

            if (!isVideo && !isImage) {
                alert('សូមជ្រើសរើសរូបភាព ឬ វីដេអូតែប៉ុណ្ណោះ!');
                return;
            }

            if (file.size > 25 * 1024 * 1024) {
                alert('ឯកសារធំពេក! សូមជ្រើសរើសរូបភាព ឬ វីដេអូក្រោម 25MB។');
                return;
            }

            var mediaType = isVideo ? 'video' : 'photo';
            var localUrl = URL.createObjectURL(file);
            var persistUrl = localUrl;

            if (isImage && file.size <= 2 * 1024 * 1024) {
                try {
                    persistUrl = await fileToDataURL(file);
                } catch (_) {}
            }

            appendMediaMessage(mediaType, persistUrl, 'user', '');

            var serverRes = await pushMediaToTelegramServer(file, mediaType, file.name);
            if (serverRes && serverRes.mediaUrl) {
                var lastItem = chatHistory[chatHistory.length - 1];
                if (lastItem && lastItem.mediaUrl === persistUrl) {
                    lastItem.mediaUrl = serverRes.mediaUrl;
                    saveChatHistory();
                }
            }
        }

        function setVoiceUIMode(isRecording) {
            var recBar = document.getElementById('voice-rec-bar');
            var textInput = document.getElementById('chat-input-field');
            var sendBtn = document.getElementById('btn-send-text');
            var attachBtn = document.getElementById('btn-attach-media');
            var voiceBtn = document.getElementById('btn-record-voice');

            if (isRecording) {
                recBar.classList.add('active');
                textInput.style.display = 'none';
                sendBtn.style.display = 'none';
                attachBtn.style.display = 'none';
                voiceBtn.style.display = 'none';
            } else {
                recBar.classList.remove('active');
                textInput.style.display = 'block';
                sendBtn.style.display = 'flex';
                attachBtn.style.display = 'flex';
                voiceBtn.style.display = 'flex';
            }
        }

        async function startVoiceRecording() {
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                alert('កម្មវិធី Browser របស់អ្នកមិនគាំទ្រការថតសំឡេងទេ!');
                return;
            }

            try {
                var stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                var mimeType = '';
                if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) {
                    mimeType = 'audio/webm;codecs=opus';
                } else if (MediaRecorder.isTypeSupported('audio/mp4')) {
                    mimeType = 'audio/mp4';
                } else if (MediaRecorder.isTypeSupported('audio/ogg;codecs=opus')) {
                    mimeType = 'audio/ogg;codecs=opus';
                }

                mediaRecorder = mimeType ? new MediaRecorder(stream, { mimeType: mimeType }) : new MediaRecorder(stream);
                audioChunks = [];
                isVoiceCanceled = false;

                mediaRecorder.ondataavailable = function (e) {
                    if (e.data && e.data.size > 0) {
                        audioChunks.push(e.data);
                    }
                };

                mediaRecorder.onstop = async function () {
                    stream.getTracks().forEach(function (track) { track.stop(); });
                    clearInterval(voiceTimerInterval);
                    setVoiceUIMode(false);

                    if (isVoiceCanceled || audioChunks.length === 0) return;

                    var finalMime = mediaRecorder.mimeType || 'audio/webm';
                    var ext = finalMime.includes('mp4') ? 'm4a' : (finalMime.includes('ogg') ? 'ogg' : 'webm');
                    var audioBlob = new Blob(audioChunks, { type: finalMime });

                    var persistAudioUrl = URL.createObjectURL(audioBlob);
                    try {
                        persistAudioUrl = await fileToDataURL(audioBlob);
                    } catch (_) {}

                    appendMediaMessage('voice', persistAudioUrl, 'user', '');
                    await pushMediaToTelegramServer(audioBlob, 'voice', 'voice_message.' + ext);
                };

                mediaRecorder.start();
                voiceSeconds = 0;
                document.getElementById('voice-rec-timer').innerText = '00:00';
                setVoiceUIMode(true);

                voiceTimerInterval = setInterval(function () {
                    voiceSeconds++;
                    var mins = String(Math.floor(voiceSeconds / 60)).padStart(2, '0');
                    var secs = String(voiceSeconds % 60).padStart(2, '0');
                    document.getElementById('voice-rec-timer').innerText = mins + ':' + secs;
                    if (voiceSeconds >= 120) {
                        stopAndSendVoice();
                    }
                }, 1000);
            } catch (err) {
                alert('សូមអនុញ្ញាត Microphone ដើម្បីថតសំឡេង!');
            }
        }

        function cancelVoiceRecording() {
            isVoiceCanceled = true;
            if (mediaRecorder && mediaRecorder.state !== 'inactive') {
                mediaRecorder.stop();
            } else {
                clearInterval(voiceTimerInterval);
                setVoiceUIMode(false);
            }
        }

        function stopAndSendVoice() {
            isVoiceCanceled = false;
            if (mediaRecorder && mediaRecorder.state !== 'inactive') {
                mediaRecorder.stop();
            }
        }

        async function pollServerMessages() {
            try {
                const res = await fetch(
                    API_BASE_URL + "/api/chat/poll?sessionId=" + encodeURIComponent(chatSessionId) + "&after=" + lastPollTime
                );
                const data = await res.json();
                if (data && Array.isArray(data.messages)) {
                    data.messages.forEach(function (m) {
                        if (m.type === 'photo' || m.type === 'video' || m.type === 'voice') {
                            appendMediaMessage(m.type, m.mediaUrl, "admin", m.text || '', m.time);
                        } else {
                            appendChatMessage(m.text, "admin", m.time);
                        }
                        if (m.time && m.time > lastPollTime) {
                            lastPollTime = m.time;
                            localStorage.setItem(LAST_POLL_KEY, String(lastPollTime));
                        }
                    });
                }
            } catch (_) {}
        }

        pollServerMessages();
        setInterval(pollServerMessages, 2500);

        function openService(type) {
            if (type === 'giftcard') {
                alert('សុំទោស! សេវាកម្ម Roblox Gift Card ត្រូវបានបិទជាបណ្ដោះអាសន្ន (OFF)។');
                return;
            }

            if ((type === 'send' || type === 'login') && !getLoggedInEmail()) {
                pendingServiceAfterLogin = type;
                alert('សូម Log in អ៊ីមែលផ្ទាល់ខ្លួនជាមុនសិន មុនពេល Topup Robux!');
                openEmailAuthModal();
                return;
            }

            activeType = type;
            document.getElementById('top-menu-section').style.display = 'none';
            document.getElementById('subpage-view').style.display = 'none';
            document.getElementById('detail-workflow').style.display = 'block';

            var bannerTitle = document.getElementById('banner-title');
            var bannerIconBox = document.getElementById('banner-icon-box');

            document.getElementById('grid-send').style.display = (type === 'send') ? 'grid' : 'none';
            document.getElementById('grid-login').style.display = (type === 'login') ? 'grid' : 'none';
            document.getElementById('grid-service').style.display = (type === 'service') ? 'grid' : 'none';
            document.getElementById('grid-lucky').style.display = (type === 'lucky') ? 'grid' : 'none';

            var targetGridId = (type === 'send') ? 'grid-send' : (type === 'login' ? 'grid-login' : (type === 'service' ? 'grid-service' : 'grid-lucky'));
            var cards = document.getElementById(targetGridId).querySelectorAll('.item-card');
            cards.forEach((card, index) => {
                if (index === 0) {
                    card.classList.add('selected');
                    card.querySelector('.item-action').innerText = 'បានជ្រើសរើស';
                } else {
                    card.classList.remove('selected');
                    card.querySelector('.item-action').innerText = '+ Add';
                }
            });

            var payBox = document.getElementById('pay-section-box');
            var luckyBox = document.getElementById('lucky-direct-box');

            if (type === 'send') {
                bannerTitle.innerText = 'Robux Send';
                bannerIconBox.innerHTML = '<img src="https://raw.githubusercontent.com/meowtopup666-jpg/mew-store/main/IMG_3626.jpeg" alt="Roblox">';
                currentPrice = 0.14;
                selectedItemName = '10 Robux';
                payBox.style.display = 'block';
                luckyBox.style.display = 'none';
            } else if (type === 'login') {
                bannerTitle.innerText = 'Robux Login';
                bannerIconBox.innerHTML = '<img src="https://raw.githubusercontent.com/meowtopup666-jpg/mew-store/main/IMG_3626.jpeg" alt="Roblox">';
                currentPrice = 0.98;
                selectedItemName = '80 Robux';
                payBox.style.display = 'block';
                luckyBox.style.display = 'none';
            } else if (type === 'service') {
                bannerTitle.innerText = 'Roblox Service';
                bannerIconBox.innerHTML = '<img src="https://raw.githubusercontent.com/meowtopup666-jpg/mew-store/main/IMG_3626.jpeg" alt="Roblox">';
                currentPrice = 1.00;
                selectedItemName = 'ដោះ: Select';
                payBox.style.display = 'block';
                luckyBox.style.display = 'none';
            } else if (type === 'lucky') {
                bannerTitle.innerText = 'ផ្សងសំណាងយកRobux';
                bannerIconBox.innerHTML = '🎰';
                currentPrice = 0.50;
                selectedItemName = 'ទិញដើម្បីបង្វល់យកអ្នកឈ្នះ';
                payBox.style.display = 'none';
                luckyBox.style.display = 'block';
            }

            currentQty = 1;
            document.getElementById('qty-val').innerText = currentQty;
        }

        function backToMenu() {
            document.getElementById('detail-workflow').style.display = 'none';
            document.getElementById('subpage-view').style.display = 'none';
            document.getElementById('top-menu-section').style.display = 'block';
        }

        function selectItem(el, price, name) {
            var parent = el.parentElement;
            var cards = parent.querySelectorAll('.item-card');
            for (var i = 0; i < cards.length; i++) {
                cards[i].classList.remove('selected');
                cards[i].querySelector('.item-action').innerText = '+ Add';
            }
            el.classList.add('selected');
            el.querySelector('.item-action').innerText = 'បានជ្រើសរើស';
            currentPrice = price;
            selectedItemName = name;
        }

        async function checkUser() {
            var username = document.getElementById('user-input').value.trim();
            if (!username) {
                alert('សូមបញ្ចូល Roblox Username ជាមុនសិន!');
                return;
            }

            var profCard = document.getElementById('prof-card');
            var profName = document.getElementById('prof-name');
            var profAvatar = document.getElementById('prof-avatar');
            var avatarFallback = document.getElementById('avatar-fallback');

            profName.innerText = username;
            profCard.classList.add('active');
            isUserChecked = true;

            try {
                let response = await fetch(`https://users.roblox.com/v1/users/search?keyword=${encodeURIComponent(username)}&limit=1`);
                let data = await response.json();

                if (data && data.data && data.data.length > 0) {
                    let userId = data.data[0].id;
                    let displayName = data.data[0].displayName;
                    profName.innerText = `${displayName} (@${username})`;

                    let thumbRes = await fetch(`https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${userId}&size=150x150&format=Png&isCircular=false`);
                    let thumbData = await thumbRes.json();

                    if (thumbData && thumbData.data && thumbData.data.length > 0) {
                        let avatarUrl = thumbData.data[0].imageUrl;
                        profAvatar.src = avatarUrl;
                        profAvatar.style.display = 'block';
                        avatarFallback.style.display = 'none';
                    }
                } else {
                    profAvatar.style.display = 'none';
                    avatarFallback.style.display = 'flex';
                }
            } catch (error) {
                profAvatar.style.display = 'none';
                avatarFallback.style.display = 'flex';
            }
        }

        function changeQty(amount) {
            currentQty += amount;
            if (currentQty < 1) currentQty = 1;
            document.getElementById('qty-val').innerText = currentQty;
        }

        function getActiveServiceName() {
            if (activeType === 'send') return 'Robux Send';
            if (activeType === 'login') return 'Robux Login';
            if (activeType === 'lucky') return 'ផ្សងសំណាងយកRobux';
            return 'Roblox Service';
        }

        function buildOrderSummaryText(methodLabel) {
            var username = document.getElementById('user-input').value.trim();
            var totalUSD = (currentPrice * currentQty).toFixed(2);
            var gameName = getActiveServiceName();
            var email = getLoggedInEmail() || 'Guest';

            return 'Order ID: ' + generatedOrderId + '\n' +
                   '- សេវាកម្ម: ' + gameName + '\n' +
                   '- កញ្ចប់: ' + selectedItemName + ' (x' + currentQty + ')\n' +
                   '- ទឹកប្រាក់: $' + totalUSD + '\n' +
                   '- Username: ' + username + '\n' +
                   '- Email: ' + email + '\n' +
                   '- Method: ' + (methodLabel || 'ACLEDA KHQR');
        }

        function showQR() {
            var username = document.getElementById('user-input').value.trim();
            if (!username || !isUserChecked) {
                alert('សូមបញ្ចូល និង Check Roblox Username ឱ្យបានត្រឹមត្រូវជាមុនសិន!');
                return;
            }

            var totalUSD = (currentPrice * currentQty).toFixed(2);
            var totalKHR = Math.round(totalUSD * 4100);
            document.getElementById('qr-usd').innerText = '$' + totalUSD;
            document.getElementById('qr-khr').innerText = '(~' + totalKHR.toLocaleString() + ' ៛)';

            var randNum = Math.floor(100000000 + Math.random() * 900000000);
            generatedOrderId = 'MEW' + randNum;
            orderSentToChat = false;

            document.getElementById('modal-qr').classList.add('active');
            syncFloatingButton();
            startCountdown(59);
        }

        function startCountdown(duration) {
            if (countdownInterval) clearInterval(countdownInterval);
            var timer = duration, seconds;
            var display = document.getElementById('countdown-display');

            countdownInterval = setInterval(function () {
                seconds = parseInt(timer % 60, 10);
                seconds = seconds < 10 ? "0" + seconds : seconds;
                display.textContent = "00:" + seconds;

                if (--timer < 0) {
                    clearInterval(countdownInterval);
                    display.textContent = "00:00 (ផុតកំណត់)";
                }
            }, 1000);
        }

        function closeQR() {
            if (countdownInterval) clearInterval(countdownInterval);
            document.getElementById('modal-qr').classList.remove('active');
            syncFloatingButton();
        }

        function confirmPaymentDone() {
            if (countdownInterval) clearInterval(countdownInterval);
            document.getElementById('modal-qr').classList.remove('active');

            var summary = buildOrderSummaryText('ACLEDA KHQR');
            pushToTelegramServer(summary);
            triggerSuccessState('ACLEDA KHQR');
        }

        function submitLuckyOrderDirect() {
            var username = document.getElementById('user-input').value.trim();
            if (!username || !isUserChecked) {
                alert('សូមបញ្ចូល និង Check Roblox Username ឱ្យបានត្រឹមត្រូវជាមុនសិន!');
                return;
            }
            var randNum = Math.floor(100000000 + Math.random() * 900000000);
            generatedOrderId = 'MEW' + randNum;
            orderSentToChat = false;

            var summary = buildOrderSummaryText('Lucky Draw (No Payment)');
            pushToTelegramServer(summary);
            triggerSuccessState('Lucky Draw (No Payment)');
        }

        function triggerSuccessState(methodText) {
            var username = document.getElementById('user-input').value.trim();
            var totalUSD = (currentPrice * currentQty).toFixed(2);
            var gameName = getActiveServiceName();
            var email = getLoggedInEmail() || 'Guest';

            var now = new Date();
            var options = { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true };
            var dateStr = now.toLocaleDateString('en-US', options);

            document.getElementById('rec-email').innerText = email;
            document.getElementById('rec-product').innerText = selectedItemName + ' x' + currentQty;
            document.getElementById('rec-total').innerText = '$' + totalUSD;
            document.getElementById('rec-game').innerText = gameName;
            document.getElementById('rec-player').innerText = username;
            document.getElementById('rec-method').innerText = methodText || 'ACLEDA KHQR';
            document.getElementById('rec-orderid').innerText = generatedOrderId;
            document.getElementById('rec-date').innerText = dateStr;

            saveOrderToHistory({
                orderId: generatedOrderId,
                gameName: gameName,
                product: selectedItemName,
                qty: currentQty,
                totalUSD: totalUSD,
                username: username,
                email: email,
                method: methodText || 'ACLEDA KHQR',
                date: dateStr
            });

            document.getElementById('success-modal').classList.add('active');
            syncFloatingButton();
        }

        function openTrackFromSuccess() {
            document.getElementById('success-modal').classList.remove('active');
            syncFloatingButton();
            navigateTo('track');
        }

        function sendOrderIdToLiveChat() {
            var username = document.getElementById('user-input').value.trim();
            var totalUSD = (currentPrice * currentQty).toFixed(2);
            var gameName = getActiveServiceName();

            document.getElementById('success-modal').classList.remove('active');
            document.getElementById('chat-widget').classList.add('active');
            syncFloatingButton();

            var chatBody = document.getElementById('chat-body');
            if (chatBody) chatBody.scrollTop = chatBody.scrollHeight;

            if (!orderSentToChat) {
                orderSentToChat = true;
                appendOrderSummaryCard({
                    orderId: generatedOrderId,
                    gameName: gameName,
                    username: username,
                    totalUSD: totalUSD,
                    product: selectedItemName,
                    qty: currentQty
                });

                pushToTelegramServer(buildOrderSummaryText('ACLEDA KHQR'));

                setTimeout(function () {
                    appendChatMessage('អរគុណច្រើនបង! ប្រព័ន្ធបានទទួល Order ID (' + generatedOrderId + ') របស់បងរួចរាល់ហើយ Admin នឹងឆែក និងដំណើរការជូនក្នុងពេលបន្តិចទៀតនេះឯង 🥹💕🙏🏻', 'admin');
                }, 600);
            }
        }

        function closeSuccessModal() {
            document.getElementById('success-modal').classList.remove('active');
            syncFloatingButton();

            document.getElementById('user-input').value = '';
            document.getElementById('prof-card').classList.remove('active');
            isUserChecked = false;
            orderSentToChat = false;

            backToMenu();
        }

        function copyOrderId() {
            navigator.clipboard.writeText(generatedOrderId);
            alert('Copied Order ID: ' + generatedOrderId);
        }

        function openChatWidget() {
            document.getElementById('chat-widget').classList.add('active');
            syncFloatingButton();
            var chatBody = document.getElementById('chat-body');
            if (chatBody) chatBody.scrollTop = chatBody.scrollHeight;
        }

        function closeChatWidget() {
            cancelVoiceRecording();
            document.getElementById('chat-widget').classList.remove('active');
            syncFloatingButton();
        }

        function sendUserMessage() {
            var input = document.getElementById('chat-input-field');
            var text = input.value.trim();
            if (!text) return;

            appendChatMessage(text, 'user');
            input.value = '';
            pushToTelegramServer(text);
        }

        function handleChatKeyPress(e) {
            if (e.key === 'Enter') {
                sendUserMessage();
            }
        }
    </script>
</body>
</html>
