import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const APPS_JSON_PATH = path.join(ROOT_DIR, 'apps.json');
const SOURCE_APP_ADS_PATH = path.join(ROOT_DIR, 'app-ads.txt');

function parseOutDir() {
  const args = process.argv.slice(2);
  const outIdx = args.indexOf('--out');
  if (outIdx !== -1 && args[outIdx + 1]) {
    return path.resolve(ROOT_DIR, args[outIdx + 1]);
  }
  const eqArg = args.find((a) => a.startsWith('--out='));
  if (eqArg) {
    return path.resolve(ROOT_DIR, eqArg.slice('--out='.length));
  }
  return null;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getBaseStyles(accent = '#38BDF8') {
  return `
    :root {
      --bg-dark: #0B1221;
      --bg-indigo: #1C1A42;
      --card: rgba(22, 32, 54, 0.86);
      --card-hover: rgba(28, 41, 69, 0.94);
      --border: rgba(56, 189, 248, 0.22);
      --text: #F8FAFC;
      --muted: #94A3B8;
      --accent: ${accent};
      --cyan: #38BDF8;
      --green: #10B981;
      --amber: #F59E0B;
      --purple: #A855F7;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background:
        radial-gradient(circle at 80% 10%, rgba(56, 189, 248, 0.14), transparent 40%),
        radial-gradient(circle at 12% 35%, rgba(168, 85, 247, 0.14), transparent 42%),
        radial-gradient(circle at 85% 85%, rgba(16, 185, 129, 0.10), transparent 38%),
        linear-gradient(180deg, var(--bg-indigo) 0%, var(--bg-dark) 55%, #070C17 100%);
      color: var(--text);
      line-height: 1.65;
      min-height: 100vh;
    }

    .container {
      width: 100%;
      max-width: 960px;
      margin: 0 auto;
      padding: 20px 20px 56px;
    }

    .topbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 16px;
      margin-bottom: 18px;
      background: rgba(15, 23, 42, 0.65);
      border: 1px solid rgba(148, 163, 184, 0.2);
      border-radius: 16px;
      backdrop-filter: blur(10px);
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: #FFFFFF;
      font-weight: 800;
      font-size: 1rem;
      letter-spacing: 0.02em;
    }

    .brand-dot {
      width: 10px;
      height: 10px;
      border-radius: 999px;
      background: linear-gradient(135deg, var(--cyan), var(--green));
      box-shadow: 0 0 12px rgba(56, 189, 248, 0.7);
    }

    .nav-right {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .nav-links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    .nav-link {
      text-decoration: none;
      color: #CBD5E1;
      font-size: 0.88rem;
      font-weight: 600;
      padding: 6px 11px;
      border-radius: 8px;
      transition: background 0.15s ease, color 0.15s ease;
    }

    .nav-link:hover {
      background: rgba(255, 255, 255, 0.08);
      color: #FFFFFF;
    }

    .breadcrumb {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      font-size: 0.86rem;
      color: var(--muted);
      margin-bottom: 10px;
    }

    .breadcrumb a {
      color: #7DD3FC;
      text-decoration: none;
    }

    .breadcrumb a:hover {
      text-decoration: underline;
    }

    header.hero {
      text-align: center;
      padding: 28px 16px 26px;
    }

    .badge {
      display: inline-block;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #BAE6FD;
      background: rgba(56, 189, 248, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.35);
      border-radius: 999px;
      padding: 5px 14px;
      margin-bottom: 16px;
    }

    .art-wrap {
      display: flex;
      justify-content: center;
      margin-bottom: 12px;
    }

    h1 {
      font-size: clamp(2.1rem, 6vw, 3.4rem);
      font-weight: 900;
      letter-spacing: 0.06em;
      color: #FFFFFF;
      text-shadow: 0 8px 30px rgba(56, 189, 248, 0.25);
    }

    .tagline {
      margin-top: 8px;
      font-size: 1.08rem;
      color: #CBD5E1;
      font-weight: 500;
      max-width: 660px;
      margin-left: auto;
      margin-right: auto;
    }

    .hero-actions {
      margin-top: 22px;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 12px;
    }

    .btn {
      display: inline-block;
      text-decoration: none;
      font-weight: 700;
      font-size: 0.94rem;
      padding: 11px 22px;
      border-radius: 12px;
      transition: transform 0.15s ease, opacity 0.15s ease, border-color 0.15s ease;
    }

    .btn:hover {
      transform: translateY(-1px);
      opacity: 0.95;
    }

    .btn-primary {
      background: linear-gradient(135deg, #10B981, #059669);
      color: #052E16;
    }

    .btn-secondary {
      background: rgba(255, 255, 255, 0.06);
      color: var(--text);
      border: 1px solid rgba(148, 163, 184, 0.28);
    }

    .btn-sm {
      font-size: 0.86rem;
      padding: 8px 15px;
      border-radius: 10px;
    }

    .section-heading {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 10px;
      margin: 26px 0 14px;
    }

    .section-heading h2 {
      font-size: 1.4rem;
      color: #FFFFFF;
    }

    .section-heading span {
      font-size: 0.88rem;
      color: var(--muted);
    }

    .apps-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
      gap: 18px;
      margin-bottom: 36px;
    }

    .app-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 16px;
      transition: transform 0.18s ease, background 0.18s ease, border-color 0.18s ease;
    }

    .app-card:hover {
      transform: translateY(-2px);
      background: var(--card-hover);
      border-color: rgba(125, 211, 252, 0.45);
    }

    .app-card-top {
      display: flex;
      align-items: center;
      gap: 14px;
    }

    .app-icon-box {
      width: 68px;
      height: 68px;
      border-radius: 16px;
      background: rgba(15, 23, 42, 0.78);
      border: 1px solid rgba(148, 163, 184, 0.25);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      padding: 6px;
    }

    .app-card-title h3 {
      font-size: 1.25rem;
      color: #FFFFFF;
      margin-bottom: 2px;
    }

    .pkg-pill {
      display: inline-block;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.74rem;
      color: #CBD5E1;
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(148, 163, 184, 0.25);
      border-radius: 999px;
      padding: 2px 9px;
    }

    .app-tagline {
      font-size: 0.92rem;
      font-weight: 600;
      color: #E2E8F0;
      margin-top: 10px;
    }

    .app-desc {
      font-size: 0.9rem;
      color: var(--muted);
      margin-top: 6px;
    }

    .app-card-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 4px;
    }

    .features {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 14px;
      margin: 22px 0 38px;
    }

    .feature-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 18px;
    }

    .feature-icon {
      font-size: 1.4rem;
      margin-bottom: 8px;
    }

    .feature-card h3 {
      font-size: 1rem;
      margin-bottom: 6px;
      color: #F1F5F9;
    }

    .feature-card p {
      font-size: 0.9rem;
      color: var(--muted);
    }

    section.privacy-card {
      background: var(--card);
      border: 1px solid rgba(148, 163, 184, 0.22);
      border-radius: 20px;
      padding: 26px 24px;
      margin-top: 20px;
    }

    .privacy-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 16px;
      padding-bottom: 14px;
      border-bottom: 1px solid rgba(148, 163, 184, 0.18);
    }

    .privacy-header h2 {
      font-size: 1.35rem;
      color: #FFFFFF;
    }

    .lang-toggle {
      display: inline-flex;
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid rgba(148, 163, 184, 0.25);
      border-radius: 10px;
      padding: 3px;
    }

    .lang-btn {
      border: none;
      background: transparent;
      color: var(--muted);
      font-size: 0.84rem;
      font-weight: 700;
      padding: 6px 13px;
      border-radius: 8px;
      cursor: pointer;
    }

    .lang-btn.active {
      background: var(--accent);
      color: #082F49;
    }

    .meta {
      font-size: 0.88rem;
      color: var(--muted);
      margin-bottom: 18px;
    }

    .policy-content h3 {
      font-size: 1.02rem;
      color: #E2E8F0;
      margin: 18px 0 6px;
    }

    .policy-content p,
    .policy-content li {
      font-size: 0.94rem;
      color: #CBD5E1;
      margin-bottom: 8px;
    }

    .policy-content ul {
      padding-left: 20px;
    }

    .policy-content a {
      color: #7DD3FC;
      text-decoration: underline;
    }

    .policy-content code,
    .meta code,
    footer code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.86em;
      background: rgba(15, 23, 42, 0.72);
      border: 1px solid rgba(148, 163, 184, 0.2);
      padding: 1px 5px;
      border-radius: 6px;
      color: #E2E8F0;
    }

    .info-strip {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-top: 22px;
      padding: 16px 20px;
      border-radius: 16px;
      background: rgba(15, 23, 42, 0.72);
      border: 1px solid rgba(148, 163, 184, 0.2);
      font-size: 0.9rem;
      color: #CBD5E1;
    }

    .info-strip a {
      color: #7DD3FC;
      text-decoration: underline;
    }

    .hidden {
      display: none;
    }

    footer {
      margin-top: 32px;
      text-align: center;
      font-size: 0.84rem;
      color: var(--muted);
    }

    footer a {
      color: #93C5FD;
      text-decoration: none;
    }

    footer a:hover {
      text-decoration: underline;
    }

    @keyframes floatBall {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-7px); }
    }

    .float-ball {
      animation: floatBall 2.4s ease-in-out infinite;
    }
  `;
}

function getAppArtwork(art, compact = false) {
  const sizeAttrs = compact
    ? 'width="56" height="56"'
    : 'width="210" height="145"';

  if (art === 'vialix') {
    if (compact) {
      return `<svg ${sizeAttrs} viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="vxR" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#FF9AA8"/><stop offset="100%" stop-color="#E11D48"/></radialGradient>
          <radialGradient id="vxB" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#9BE7FF"/><stop offset="100%" stop-color="#0284C7"/></radialGradient>
          <radialGradient id="vxY" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#FFF3A1"/><stop offset="100%" stop-color="#D97706"/></radialGradient>
          <radialGradient id="vxG" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#A7F3D0"/><stop offset="100%" stop-color="#059669"/></radialGradient>
        </defs>
        <path d="M16 18V60C16 66.6 21.4 72 28 72C34.6 72 40 66.6 40 60V18" fill="rgba(255,77,106,0.14)" stroke="#FF9AA8" stroke-width="2.5"/>
        <circle cx="28" cy="59" r="8" fill="url(#vxR)"/>
        <circle cx="28" cy="41" r="8" fill="url(#vxR)"/>
        <circle cx="28" cy="23" r="8" fill="url(#vxR)"/>
        <path d="M46 22V60C46 66.6 51.4 72 58 72C64.6 72 70 66.6 70 60V22" fill="rgba(56,189,248,0.10)" stroke="#CBD5E1" stroke-width="2.5"/>
        <circle cx="58" cy="59" r="8" fill="url(#vxY)"/>
        <circle cx="58" cy="41" r="8" fill="url(#vxG)"/>
        <circle cx="58" cy="14" r="8" fill="url(#vxB)"/>
      </svg>`;
    }

    return `<svg ${sizeAttrs} viewBox="0 0 210 145" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="redBall" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#FF9AA8"/>
          <stop offset="65%" stop-color="#FF4D6A"/>
          <stop offset="100%" stop-color="#C81E45"/>
        </radialGradient>
        <radialGradient id="yellowBall" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#FFF3A1"/>
          <stop offset="65%" stop-color="#FFB830"/>
          <stop offset="100%" stop-color="#C97A0A"/>
        </radialGradient>
        <radialGradient id="blueBall" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#9BE7FF"/>
          <stop offset="65%" stop-color="#29C5FF"/>
          <stop offset="100%" stop-color="#0284C7"/>
        </radialGradient>
        <radialGradient id="greenBall" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#A7F3D0"/>
          <stop offset="65%" stop-color="#27D980"/>
          <stop offset="100%" stop-color="#047857"/>
        </radialGradient>
      </defs>

      <!-- Floating Ball -->
      <g class="float-ball">
        <circle cx="105" cy="18" r="11" fill="url(#blueBall)"/>
        <ellipse cx="101" cy="14" rx="4" ry="2.2" fill="white" fill-opacity="0.65" transform="rotate(-25 101 14)"/>
      </g>

      <!-- Left Tube (Completed Red) -->
      <rect x="33" y="42" width="38" height="8" rx="4" fill="#FF4D6A" stroke="#FF9AA8" stroke-width="1.5"/>
      <path d="M36 50V116C36 125.941 44.059 134 54 134C63.941 134 72 125.941 72 116V50" fill="rgba(255,77,106,0.12)" stroke="#FF9AA8" stroke-width="2"/>
      <circle cx="54" cy="118" r="11" fill="url(#redBall)"/>
      <circle cx="54" cy="95" r="11" fill="url(#redBall)"/>
      <circle cx="54" cy="72" r="11" fill="url(#redBall)"/>

      <!-- Center Tube -->
      <rect x="86" y="45" width="38" height="5" rx="2.5" fill="rgba(226,232,240,0.18)" stroke="rgba(226,232,240,0.5)" stroke-width="1.5"/>
      <path d="M89 50V116C89 125.941 97.059 134 107 134C116.941 134 125 125.941 125 116V50" fill="rgba(255,255,255,0.05)" stroke="rgba(226,232,240,0.45)" stroke-width="2"/>
      <circle cx="107" cy="118" r="11" fill="url(#yellowBall)"/>
      <circle cx="107" cy="95" r="11" fill="url(#greenBall)"/>
      <circle cx="107" cy="72" r="11" fill="url(#blueBall)"/>

      <!-- Right Tube -->
      <rect x="139" y="45" width="38" height="5" rx="2.5" fill="rgba(226,232,240,0.18)" stroke="rgba(226,232,240,0.5)" stroke-width="1.5"/>
      <path d="M142 50V116C142 125.941 150.059 134 160 134C169.941 134 178 125.941 178 116V50" fill="rgba(255,255,255,0.05)" stroke="rgba(226,232,240,0.45)" stroke-width="2"/>
      <circle cx="160" cy="118" r="11" fill="url(#greenBall)"/>
      <circle cx="160" cy="95" r="11" fill="url(#yellowBall)"/>
      <circle cx="160" cy="72" r="11" fill="url(#redBall)"/>
    </svg>`;
  }

  if (art === 'lexva') {
    if (compact) {
      return `<svg ${sizeAttrs} viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="12" y="10" width="18" height="18" rx="4" fill="#10B981"/>
        <rect x="33" y="10" width="18" height="18" rx="4" fill="#38BDF8"/>
        <rect x="54" y="10" width="18" height="18" rx="4" fill="#1E293B" stroke="#64748B" stroke-width="1.5"/>
        <rect x="33" y="31" width="18" height="18" rx="4" fill="#10B981"/>
        <text x="21" y="24" text-anchor="middle" fill="#052E16" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="800">L</text>
        <text x="42" y="24" text-anchor="middle" fill="#082F49" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="800">E</text>
        <text x="63" y="24" text-anchor="middle" fill="#CBD5E1" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="800">X</text>
        <text x="42" y="45" text-anchor="middle" fill="#052E16" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="800">V</text>
        <circle cx="42" cy="64" r="13" fill="rgba(16,185,129,0.16)" stroke="#38BDF8" stroke-width="2"/>
        <text x="42" y="68" text-anchor="middle" fill="#F8FAFC" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="800">A</text>
      </svg>`;
    }

    return `<svg ${sizeAttrs} viewBox="0 0 210 145" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="lxTileGreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#34D399"/>
          <stop offset="100%" stop-color="#059669"/>
        </linearGradient>
        <linearGradient id="lxTileCyan" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#7DD3FC"/>
          <stop offset="100%" stop-color="#0284C7"/>
        </linearGradient>
      </defs>

      <!-- Mini Crossword Grid (Left) -->
      <g transform="translate(18, 22)">
        <rect x="0" y="0" width="28" height="28" rx="6" fill="url(#lxTileGreen)"/>
        <rect x="32" y="0" width="28" height="28" rx="6" fill="url(#lxTileCyan)"/>
        <rect x="64" y="0" width="28" height="28" rx="6" fill="url(#lxTileGreen)"/>
        <rect x="32" y="32" width="28" height="28" rx="6" fill="rgba(30,41,59,0.9)" stroke="#38BDF8" stroke-width="1.5"/>
        <rect x="0" y="64" width="28" height="28" rx="6" fill="rgba(30,41,59,0.9)" stroke="#475569" stroke-width="1.5"/>
        <rect x="32" y="64" width="28" height="28" rx="6" fill="url(#lxTileGreen)"/>
        <rect x="64" y="64" width="28" height="28" rx="6" fill="rgba(30,41,59,0.9)" stroke="#10B981" stroke-width="1.5"/>

        <text x="14" y="20" text-anchor="middle" fill="#052E16" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800">L</text>
        <text x="46" y="20" text-anchor="middle" fill="#082F49" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800">E</text>
        <text x="78" y="20" text-anchor="middle" fill="#052E16" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800">X</text>
        <text x="46" y="52" text-anchor="middle" fill="#E2E8F0" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800">V</text>
        <text x="14" y="84" text-anchor="middle" fill="#94A3B8" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800">K</text>
        <text x="46" y="84" text-anchor="middle" fill="#052E16" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800">A</text>
        <text x="78" y="84" text-anchor="middle" fill="#A7F3D0" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800">Z</text>
      </g>

      <!-- Letter Wheel (Right) -->
      <g transform="translate(154, 72)">
        <circle cx="0" cy="0" r="44" fill="rgba(15,23,42,0.85)" stroke="rgba(56,189,248,0.45)" stroke-width="2.5"/>
        <path d="M0 -24 L21 -12 L21 12 L0 24 L-21 12" stroke="#10B981" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.65"/>
        <circle cx="0" cy="-24" r="12" fill="url(#lxTileCyan)"/>
        <circle cx="23" cy="-8" r="12" fill="rgba(30,41,59,0.95)" stroke="#94A3B8" stroke-width="1.5"/>
        <circle cx="15" cy="21" r="12" fill="url(#lxTileGreen)"/>
        <circle cx="-15" cy="21" r="12" fill="rgba(30,41,59,0.95)" stroke="#94A3B8" stroke-width="1.5"/>
        <circle cx="-23" cy="-8" r="12" fill="url(#lxTileGreen)"/>

        <text x="0" y="-19" text-anchor="middle" fill="#082F49" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="800">L</text>
        <text x="23" y="-3" text-anchor="middle" fill="#F8FAFC" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="800">E</text>
        <text x="15" y="26" text-anchor="middle" fill="#052E16" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="800">X</text>
        <text x="-15" y="26" text-anchor="middle" fill="#F8FAFC" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="800">V</text>
        <text x="-23" y="-3" text-anchor="middle" fill="#052E16" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="800">A</text>
      </g>
    </svg>`;
  }

  // Generic mobile game SVG fallback for future apps
  if (compact) {
    return `<svg ${sizeAttrs} viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="12" y="22" width="60" height="40" rx="18" fill="rgba(56,189,248,0.16)" stroke="#38BDF8" stroke-width="2.5"/>
      <path d="M30 34V50M22 42H38" stroke="#E2E8F0" stroke-width="4" stroke-linecap="round"/>
      <circle cx="53" cy="38" r="4" fill="#10B981"/>
      <circle cx="61" cy="46" r="4" fill="#F59E0B"/>
    </svg>`;
  }

  return `<svg ${sizeAttrs} viewBox="0 0 210 145" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="35" y="34" width="140" height="78" rx="34" fill="rgba(56,189,248,0.14)" stroke="#38BDF8" stroke-width="3"/>
    <path d="M74 58V88M59 73H89" stroke="#F8FAFC" stroke-width="7" stroke-linecap="round"/>
    <circle cx="131" cy="64" r="8" fill="#10B981"/>
    <circle cx="147" cy="80" r="8" fill="#F59E0B"/>
    <circle cx="117" cy="80" r="6" fill="#A855F7"/>
  </svg>`;
}

function getLangScript() {
  return `
    <script>
      function setLang(lang) {
        var isEn = lang === 'en';
        document.querySelectorAll('[data-lang="tr"]').forEach(function (el) {
          el.classList.toggle('hidden', isEn);
        });
        document.querySelectorAll('[data-lang="en"]').forEach(function (el) {
          el.classList.toggle('hidden', !isEn);
        });
        var btnTr = document.getElementById('btn-tr');
        var btnEn = document.getElementById('btn-en');
        if (btnTr) btnTr.classList.toggle('active', !isEn);
        if (btnEn) btnEn.classList.toggle('active', isEn);
        document.documentElement.lang = isEn ? 'en' : 'tr';
      }

      (function initLang() {
        try {
          var params = new URLSearchParams(window.location.search);
          if (params.get('lang') === 'en') {
            setLang('en');
          }
        } catch (e) {
          // Ignore URL parsing errors
        }
      })();
    </script>
  `;
}

function renderGeneralPolicyContent(studio, apps, privacyPrefix) {
  const emailEsc = escapeHtml(studio.email);
  const studioEsc = escapeHtml(studio.name);
  const updatedTr = escapeHtml(studio.generalPolicyUpdated.tr);
  const updatedEn = escapeHtml(studio.generalPolicyUpdated.en);

  const appItemsTr = apps
    .map(
      (app) => `
        <li>
          <strong><a href="${privacyPrefix}${escapeHtml(app.slug)}.html">${escapeHtml(app.name)}</a></strong>
          (<code>${escapeHtml(app.packageId)}</code>) — ${escapeHtml(app.shortDescription.tr)}
        </li>`
    )
    .join('\n');

  const appItemsEn = apps
    .map(
      (app) => `
        <li>
          <strong><a href="${privacyPrefix}${escapeHtml(app.slug)}.html">${escapeHtml(app.name)}</a></strong>
          (<code>${escapeHtml(app.packageId)}</code>) — ${escapeHtml(app.shortDescription.en)}
        </li>`
    )
    .join('\n');

  return `
      <p class="meta">
        <strong>${studioEsc}</strong> · <code>${escapeHtml(studio.website)}</code><br />
        <span data-lang="tr">Son güncelleme: ${updatedTr}</span>
        <span data-lang="en" class="hidden">Last updated: ${updatedEn}</span>
      </p>

      <div data-lang="tr" class="policy-content">
        <h3>1. Kapsam</h3>
        <p>Bu genel gizlilik politikası, <strong>${studioEsc}</strong> tarafından yayınlanan aşağıdaki mobil uygulamalar için geçerlidir. Her uygulamanın ayrıntılı ve uygulamaya özel gizlilik politikasına kendi sayfasından ulaşabilirsiniz:</p>
        <ul>${appItemsTr}
        </ul>

        <h3>2. Yerel Veri Saklama</h3>
        <p>Uygulamalarımız hesap/üyelik gerektirmez ve oyun ilerlemesi, puan, tema ve ayarlar gibi verileri yalnızca cihazınızın yerel hafızasında saklar. Bu veriler sunucularımıza aktarılmaz.</p>

        <h3>3. Üçüncü Taraf Reklam Hizmetleri (Google AdMob)</h3>
        <p>Uygulamalarımızda isteğe bağlı ödüllü reklamlar sunmak için <strong>Google AdMob</strong> kullanılabilir. Google AdMob; reklam gösterimi, ölçümleme ve sahtekarlığın önlenmesi amacıyla Reklam Kimliği (Advertising ID), IP tabanlı yaklaşık konum, cihaz bilgileri ve reklam etkileşim verilerini işleyebilir.</p>
        <p>Detaylı bilgi: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Gizlilik Politikası</a> · <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Google Reklam Teknolojileri</a></p>

        <h3>4. Veri Silme ve Kontrol</h3>
        <ul>
          <li><strong>Uygulama verileri:</strong> İlgili uygulamanın depolama verilerini Android ayarlarından temizleyerek veya uygulamayı kaldırarak silebilirsiniz.</li>
          <li><strong>Reklam Kimliği:</strong> Android cihazınızda <em>Ayarlar &gt; Google &gt; Reklamlar</em> bölümünden reklam kimliğinizi sıfırlayabilir veya silebilirsiniz.</li>
        </ul>

        <h3>5. Çocukların Gizliliği</h3>
        <p>Uygulamalarımız bilerek 13 yaş altındaki çocuklardan kişisel bilgi toplamaz. Bir ebeveyn veya vasi olarak bir çocuğun kişisel veri paylaştığını düşünüyorsanız bizimle iletişime geçebilirsiniz.</p>

        <h3>6. İletişim</h3>
        <p>Gizlilik politikalarımızla ilgili sorularınız için: <a href="mailto:${emailEsc}">${emailEsc}</a></p>
      </div>

      <div data-lang="en" class="policy-content hidden">
        <h3>1. Scope</h3>
        <p>This general privacy policy applies to the mobile applications published by <strong>${studioEsc}</strong> listed below. You can view each app's dedicated privacy policy on its own page:</p>
        <ul>${appItemsEn}
        </ul>

        <h3>2. Local Data Storage</h3>
        <p>Our apps do not require accounts and store gameplay data such as progress, scores, themes, and settings locally on your device. This data is never sent to our servers.</p>

        <h3>3. Third-Party Advertising (Google AdMob)</h3>
        <p>Our apps may use <strong>Google AdMob</strong> to display optional rewarded ads. Google AdMob may process device identifiers (such as the Advertising ID), approximate location derived from IP address, device diagnostics, and ad interaction data to serve ads, measure performance, and prevent fraud.</p>
        <p>Learn more: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a> · <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Google Advertising Technologies</a></p>

        <h3>4. Data Deletion &amp; Controls</h3>
        <ul>
          <li><strong>App data:</strong> Clear the app's storage in Android settings or uninstall the app to permanently remove locally saved data.</li>
          <li><strong>Advertising ID:</strong> You can reset or delete your Android Advertising ID via <em>Settings &gt; Google &gt; Ads</em>.</li>
        </ul>

        <h3>5. Children's Privacy</h3>
        <p>Our apps do not knowingly collect personal information from children under 13. If you believe a child has provided personal data, please contact us so we can address it.</p>

        <h3>6. Contact</h3>
        <p>For any questions regarding our privacy policies, contact: <a href="mailto:${emailEsc}">${emailEsc}</a></p>
      </div>
  `;
}

function renderPortalIndex(studio, apps) {
  const studioEsc = escapeHtml(studio.name);
  const emailEsc = escapeHtml(studio.email);
  const appCount = apps.length;

  const appCards = apps
    .map((app) => {
      const slugEsc = escapeHtml(app.slug);
      return `
        <article class="app-card">
          <div>
            <div class="app-card-top">
              <div class="app-icon-box">
                ${getAppArtwork(app.art, true)}
              </div>
              <div class="app-card-title">
                <h3>${escapeHtml(app.name)}</h3>
                <span class="pkg-pill">${escapeHtml(app.packageId)}</span>
              </div>
            </div>
            <p class="app-tagline">
              <span data-lang="tr">${escapeHtml(app.tagline.tr)}</span>
              <span data-lang="en" class="hidden">${escapeHtml(app.tagline.en)}</span>
            </p>
            <p class="app-desc">
              <span data-lang="tr">${escapeHtml(app.shortDescription.tr)}</span>
              <span data-lang="en" class="hidden">${escapeHtml(app.shortDescription.en)}</span>
            </p>
          </div>
          <div class="app-card-actions">
            <a class="btn btn-primary btn-sm" href="./privacy/${slugEsc}.html">
              <span data-lang="tr">Gizlilik Politikası</span>
              <span data-lang="en" class="hidden">Privacy Policy</span>
            </a>
            <a class="btn btn-secondary btn-sm" href="./privacy/${slugEsc}.html?lang=en">EN</a>
          </div>
        </article>`;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${studioEsc} — Mobil Oyunlar ve Gizlilik Politikaları</title>
  <meta name="description" content="${studioEsc}: Android bulmaca oyunları, ortak app-ads.txt ve uygulama bazlı gizlilik politikaları." />
  <style>${getBaseStyles('#38BDF8')}</style>
</head>
<body>
  <div class="container">
    <nav class="topbar" aria-label="Ana menü">
      <a class="brand" href="./index.html">
        <span class="brand-dot" aria-hidden="true"></span>
        <span>${studioEsc}</span>
      </a>
      <div class="nav-right">
        <div class="nav-links">
          <a class="nav-link" href="#apps">
            <span data-lang="tr">Uygulamalar</span>
            <span data-lang="en" class="hidden">Apps</span>
          </a>
          <a class="nav-link" href="#privacy">
            <span data-lang="tr">Gizlilik Politikası</span>
            <span data-lang="en" class="hidden">Privacy Policy</span>
          </a>
          <a class="nav-link" href="./app-ads.txt">app-ads.txt</a>
        </div>
        <div class="lang-toggle" role="tablist" aria-label="Dil / Language">
          <button id="btn-tr" class="lang-btn active" type="button" onclick="setLang('tr')">TR</button>
          <button id="btn-en" class="lang-btn" type="button" onclick="setLang('en')">EN</button>
        </div>
      </div>
    </nav>

    <header class="hero">
      <div class="badge">
        <span data-lang="tr">${studioEsc} · ${appCount} Android Uygulaması</span>
        <span data-lang="en" class="hidden">${studioEsc} · ${appCount} Android Apps</span>
      </div>
      <h1>${studioEsc.toUpperCase()}</h1>
      <p class="tagline">
        <span data-lang="tr">Sade, akıcı ve hesapsız mobil bulmaca oyunları. Tüm uygulamalarımız için merkezi gizlilik sayfaları ve tek ortak <code>app-ads.txt</code> kaynağı.</span>
        <span data-lang="en" class="hidden">Clean, smooth, account-free mobile puzzle games. Centralized privacy policies and a single shared <code>app-ads.txt</code> source for all our apps.</span>
      </p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#apps">
          <span data-lang="tr">Uygulamaları Gör</span>
          <span data-lang="en" class="hidden">View Apps</span>
        </a>
        <a class="btn btn-secondary" href="./privacy/index.html">
          <span data-lang="tr">Tüm Politikalar</span>
          <span data-lang="en" class="hidden">All Policies</span>
        </a>
      </div>
    </header>

    <section id="apps">
      <div class="section-heading">
        <h2>
          <span data-lang="tr">Uygulamalarımız</span>
          <span data-lang="en" class="hidden">Our Apps</span>
        </h2>
        <span>
          <span data-lang="tr">${appCount} uygulama listeleniyor</span>
          <span data-lang="en" class="hidden">${appCount} apps listed</span>
        </span>
      </div>
      <div class="apps-grid">
        ${appCards}
      </div>
    </section>

    <section id="privacy" class="privacy-card">
      <div class="privacy-header">
        <h2>
          <span data-lang="tr">Genel Gizlilik Politikası</span>
          <span data-lang="en" class="hidden">General Privacy Policy</span>
        </h2>
        <a class="btn btn-secondary btn-sm" href="./privacy/index.html">
          <span data-lang="tr">Ayrı Sayfada Aç</span>
          <span data-lang="en" class="hidden">Open Dedicated Page</span>
        </a>
      </div>
      ${renderGeneralPolicyContent(studio, apps, './privacy/')}
    </section>

    <div class="info-strip">
      <div>
        <strong>app-ads.txt:</strong>
        <span data-lang="tr">Tüm ${studioEsc} uygulamaları için tek ortak reklam doğrulama dosyası (<code>${escapeHtml(studio.admobPublisherId)}</code>).</span>
        <span data-lang="en" class="hidden">Single shared ad verification file for all ${studioEsc} apps (<code>${escapeHtml(studio.admobPublisherId)}</code>).</span>
      </div>
      <a href="./app-ads.txt">./app-ads.txt</a>
    </div>

    <footer>
      © ${escapeHtml(studio.copyrightYear)} ${studioEsc} · <a href="mailto:${emailEsc}">${emailEsc}</a> · <a href="#privacy">Gizlilik Politikası / Privacy Policy</a> · <a href="./app-ads.txt">app-ads.txt</a>
    </footer>
  </div>
  ${getLangScript()}
</body>
</html>
`;
}

function renderPrivacyIndex(studio, apps) {
  const studioEsc = escapeHtml(studio.name);
  const emailEsc = escapeHtml(studio.email);

  const appCards = apps
    .map((app) => {
      const slugEsc = escapeHtml(app.slug);
      return `
        <article class="app-card">
          <div>
            <div class="app-card-top">
              <div class="app-icon-box">
                ${getAppArtwork(app.art, true)}
              </div>
              <div class="app-card-title">
                <h3>${escapeHtml(app.name)}</h3>
                <span class="pkg-pill">${escapeHtml(app.packageId)}</span>
              </div>
            </div>
            <p class="app-desc">
              <span data-lang="tr">Son güncelleme: ${escapeHtml(app.updated.tr)} · Yerel depolama: <code>${escapeHtml(app.privacy.storageTech)}</code></span>
              <span data-lang="en" class="hidden">Last updated: ${escapeHtml(app.updated.en)} · Local storage: <code>${escapeHtml(app.privacy.storageTech)}</code></span>
            </p>
          </div>
          <div class="app-card-actions">
            <a class="btn btn-primary btn-sm" href="./${slugEsc}.html">
              <span data-lang="tr">Politikayı Oku</span>
              <span data-lang="en" class="hidden">Read Policy</span>
            </a>
            <a class="btn btn-secondary btn-sm" href="./${slugEsc}.html?lang=en">EN</a>
          </div>
        </article>`;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Gizlilik Politikaları — ${studioEsc}</title>
  <meta name="description" content="${studioEsc} genel gizlilik politikası ve tüm uygulamaların ayrı gizlilik politikası dizini." />
  <style>${getBaseStyles('#38BDF8')}</style>
</head>
<body>
  <div class="container">
    <nav class="topbar" aria-label="Üst menü">
      <a class="brand" href="../index.html">
        <span class="brand-dot" aria-hidden="true"></span>
        <span>${studioEsc}</span>
      </a>
      <div class="nav-right">
        <div class="nav-links">
          <a class="nav-link" href="../index.html">
            <span data-lang="tr">← Ana Sayfa</span>
            <span data-lang="en" class="hidden">← Home</span>
          </a>
          <a class="nav-link" href="../app-ads.txt">app-ads.txt</a>
        </div>
        <div class="lang-toggle" role="tablist" aria-label="Dil / Language">
          <button id="btn-tr" class="lang-btn active" type="button" onclick="setLang('tr')">TR</button>
          <button id="btn-en" class="lang-btn" type="button" onclick="setLang('en')">EN</button>
        </div>
      </div>
    </nav>

    <div class="breadcrumb">
      <a href="../index.html">${studioEsc}</a>
      <span>/</span>
      <span>
        <span data-lang="tr">Gizlilik Politikaları</span>
        <span data-lang="en" class="hidden">Privacy Policies</span>
      </span>
    </div>

    <header class="hero">
      <div class="badge">${studioEsc} · Privacy Hub</div>
      <h1>
        <span data-lang="tr">Gizlilik Politikaları</span>
        <span data-lang="en" class="hidden">Privacy Policies</span>
      </h1>
      <p class="tagline">
        <span data-lang="tr">${studioEsc} uygulamalarının tamamı için ortak politika özeti ve uygulamaya özel sayfalar.</span>
        <span data-lang="en" class="hidden">General privacy overview and dedicated per-app policy pages for all ${studioEsc} apps.</span>
      </p>
    </header>

    <div class="apps-grid">
      ${appCards}
    </div>

    <section id="privacy" class="privacy-card">
      <div class="privacy-header">
        <h2>
          <span data-lang="tr">Genel Gizlilik Politikası</span>
          <span data-lang="en" class="hidden">General Privacy Policy</span>
        </h2>
      </div>
      ${renderGeneralPolicyContent(studio, apps, './')}
    </section>

    <footer>
      © ${escapeHtml(studio.copyrightYear)} ${studioEsc} · <a href="../index.html">Ana Sayfa</a> · <a href="mailto:${emailEsc}">${emailEsc}</a> · <a href="../app-ads.txt">app-ads.txt</a>
    </footer>
  </div>
  ${getLangScript()}
</body>
</html>
`;
}

function renderAppPage(studio, app) {
  const studioEsc = escapeHtml(studio.name);
  const emailEsc = escapeHtml(studio.email);
  const nameEsc = escapeHtml(app.name);
  const pkgEsc = escapeHtml(app.packageId);
  const platformEsc = escapeHtml(app.platform || 'Android');
  const storageEsc = escapeHtml(app.privacy.storageTech);
  const accent = app.accent || '#38BDF8';
  const minAge = Number(app.privacy.childrenMinAge) || 13;

  const featureCards = (app.features || [])
    .map(
      (feat) => `
      <div class="feature-card">
        <div class="feature-icon">${escapeHtml(feat.icon)}</div>
        <h3>
          <span data-lang="tr">${escapeHtml(feat.title.tr)}</span>
          <span data-lang="en" class="hidden">${escapeHtml(feat.title.en)}</span>
        </h3>
        <p>
          <span data-lang="tr">${escapeHtml(feat.description.tr)}</span>
          <span data-lang="en" class="hidden">${escapeHtml(feat.description.en)}</span>
        </p>
      </div>`
    )
    .join('\n');

  const eeaTitleTr = app.privacy.hasUmpButton
    ? '4. Avrupa (AEA/GDPR), Birleşik Krallık ve İsviçre Kullanıcıları'
    : '4. Reklam Tercihleri ve Bölgesel Haklar (AEA/GDPR)';
  const eeaTitleEn = app.privacy.hasUmpButton
    ? '4. European (EEA/GDPR), UK & Switzerland Users'
    : '4. Ad Preferences & Regional Rights (EEA/GDPR)';

  return `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${nameEsc} — Gizlilik Politikası | ${studioEsc}</title>
  <meta name="description" content="${escapeHtml(app.shortDescription.tr)}" />
  <style>${getBaseStyles(accent)}</style>
</head>
<body>
  <div class="container">
    <nav class="topbar" aria-label="Üst menü">
      <a class="brand" href="../index.html">
        <span class="brand-dot" aria-hidden="true"></span>
        <span>${studioEsc}</span>
      </a>
      <div class="nav-right">
        <div class="nav-links">
          <a class="nav-link" href="../index.html">
            <span data-lang="tr">← Ana Sayfa</span>
            <span data-lang="en" class="hidden">← Home</span>
          </a>
          <a class="nav-link" href="./index.html">
            <span data-lang="tr">Tüm Politikalar</span>
            <span data-lang="en" class="hidden">All Policies</span>
          </a>
          <a class="nav-link" href="../app-ads.txt">app-ads.txt</a>
        </div>
        <div class="lang-toggle" role="tablist" aria-label="Dil / Language">
          <button id="btn-tr" class="lang-btn active" type="button" onclick="setLang('tr')">Türkçe</button>
          <button id="btn-en" class="lang-btn" type="button" onclick="setLang('en')">English</button>
        </div>
      </div>
    </nav>

    <div class="breadcrumb">
      <a href="../index.html">${studioEsc}</a>
      <span>/</span>
      <a href="./index.html">
        <span data-lang="tr">Gizlilik Politikaları</span>
        <span data-lang="en" class="hidden">Privacy Policies</span>
      </a>
      <span>/</span>
      <span>${nameEsc}</span>
    </div>

    <header class="hero">
      <div class="badge">${studioEsc} · ${platformEsc}</div>

      <div class="art-wrap">
        ${getAppArtwork(app.art, false)}
      </div>

      <h1>${nameEsc.toUpperCase()}</h1>
      <p class="tagline">
        <span data-lang="tr">${escapeHtml(app.tagline.tr)}</span>
        <span data-lang="en" class="hidden">${escapeHtml(app.tagline.en)}</span>
      </p>

      <div class="hero-actions">
        <a class="btn btn-primary" href="#privacy" onclick="setLang('tr')">Gizlilik Politikası</a>
        <a class="btn btn-secondary" href="#privacy" onclick="setLang('en')">Privacy Policy (EN)</a>
      </div>
    </header>

    <div class="features">
      ${featureCards}
    </div>

    <section id="privacy" class="privacy-card">
      <div class="privacy-header">
        <h2>
          <span data-lang="tr">Gizlilik Politikası</span>
          <span data-lang="en" class="hidden">Privacy Policy</span>
        </h2>
        <span class="pkg-pill">${pkgEsc}</span>
      </div>

      <p class="meta">
        <strong>${nameEsc}</strong> (<code>${pkgEsc}</code>) · <strong>${studioEsc}</strong><br />
        <span data-lang="tr">Son güncelleme: ${escapeHtml(app.updated.tr)}</span>
        <span data-lang="en" class="hidden">Last updated: ${escapeHtml(app.updated.en)}</span>
      </p>

      <div data-lang="tr" class="policy-content">
        <h3>1. Genel Bilgi</h3>
        <p>${escapeHtml(app.privacy.overview.tr)}</p>

        <h3>2. Toplanan ve Yerel Olarak Saklanan Veriler</h3>
        <ul>
          <li><strong>${escapeHtml(app.privacy.localData.tr.onDeviceTitle)}</strong> ${escapeHtml(app.privacy.localData.tr.onDeviceText)} (<code>${storageEsc}</code>)</li>
          <li><strong>${escapeHtml(app.privacy.localData.tr.noAccountTitle)}</strong> ${escapeHtml(app.privacy.localData.tr.noAccountText)}</li>
        </ul>

        <h3>3. Reklamlar ve Üçüncü Taraf Hizmetleri (Google AdMob)</h3>
        <p>${escapeHtml(app.privacy.ads.tr)}</p>
        <p>Daha fazla bilgi: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Gizlilik Politikası</a> · <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Google Reklam Teknolojileri</a></p>

        <h3>${escapeHtml(eeaTitleTr)}</h3>
        <p>${escapeHtml(app.privacy.eeaSection.tr)}</p>

        <h3>5. Çocukların Gizliliği</h3>
        <p>${nameEsc} bilerek ${minAge} yaş altındaki çocuklardan kişisel bilgi toplamaz. Bir ebeveyn veya vasi olarak bir çocuğun kişisel bilgi paylaştığını düşünüyorsanız bizimle iletişime geçebilirsiniz.</p>

        <h3>6. Verilerin Silinmesi ve Kontrolü</h3>
        <ul>
          <li><strong>Oyun verileri:</strong> Android uygulama ayarlarından "Verileri Temizle" seçeneğini kullanarak veya uygulamayı kaldırarak tüm yerel oyun verilerini kalıcı olarak silebilirsiniz.</li>
          <li><strong>Reklam Kimliği:</strong> Android cihazınızın <em>Ayarlar &gt; Google &gt; Reklamlar</em> bölümünden reklam kimliğinizi sıfırlayabilir veya silebilirsiniz.</li>
        </ul>

        <h3>7. Değişiklikler</h3>
        <p>Bu Gizlilik Politikası zaman zaman güncellenebilir. Güncellenmiş sürüm bu sayfada yeni tarihle birlikte yayınlanır.</p>

        <h3>8. İletişim</h3>
        <p>Gizlilik politikasıyla ilgili sorularınız için: <a href="mailto:${emailEsc}">${emailEsc}</a></p>
      </div>

      <div data-lang="en" class="policy-content hidden">
        <h3>1. Overview</h3>
        <p>${escapeHtml(app.privacy.overview.en)}</p>

        <h3>2. Local Game Data</h3>
        <ul>
          <li><strong>${escapeHtml(app.privacy.localData.en.onDeviceTitle)}</strong> ${escapeHtml(app.privacy.localData.en.onDeviceText)} (<code>${storageEsc}</code>)</li>
          <li><strong>${escapeHtml(app.privacy.localData.en.noAccountTitle)}</strong> ${escapeHtml(app.privacy.localData.en.noAccountText)}</li>
        </ul>

        <h3>3. Advertising &amp; Third-Party Services (Google AdMob)</h3>
        <p>${escapeHtml(app.privacy.ads.en)}</p>
        <p>Learn more: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a> · <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Google Advertising Technologies</a></p>

        <h3>${escapeHtml(eeaTitleEn)}</h3>
        <p>${escapeHtml(app.privacy.eeaSection.en)}</p>

        <h3>5. Children's Privacy</h3>
        <p>${nameEsc} does not knowingly collect personal information from children under ${minAge}. If you believe a child has provided personal data, please contact us so we can address it.</p>

        <h3>6. Data Deletion &amp; User Controls</h3>
        <ul>
          <li><strong>Game data:</strong> Clear the app's storage in Android settings or uninstall ${nameEsc} to permanently delete all locally saved progress.</li>
          <li><strong>Advertising ID:</strong> You can reset or delete your Android Advertising ID via <em>Settings &gt; Google &gt; Ads</em>.</li>
        </ul>

        <h3>7. Updates</h3>
        <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.</p>

        <h3>8. Contact</h3>
        <p>If you have any questions about this Privacy Policy, contact: <a href="mailto:${emailEsc}">${emailEsc}</a></p>
      </div>
    </section>

    <footer>
      © ${escapeHtml(studio.copyrightYear)} ${studioEsc} · ${nameEsc} (<code>${pkgEsc}</code>) · <a href="../index.html">Ana Sayfa</a> · <a href="./index.html">Tüm Politikalar</a> · <a href="../app-ads.txt">app-ads.txt</a>
    </footer>
  </div>
  ${getLangScript()}
</body>
</html>
`;
}

function main() {
  const raw = fs.readFileSync(APPS_JSON_PATH, 'utf8');
  const config = JSON.parse(raw);

  if (!config.studio || !Array.isArray(config.apps) || config.apps.length === 0) {
    throw new Error('apps.json must contain a "studio" object and a non-empty "apps" array.');
  }

  const outArgDir = parseOutDir();
  const targetDir = outArgDir ?? ROOT_DIR;
  const targetPrivacyDir = path.join(targetDir, 'privacy');
  const targetAppAdsPath = path.join(targetDir, 'app-ads.txt');

  fs.mkdirSync(targetPrivacyDir, { recursive: true });

  const generatedFiles = [];

  if (outArgDir) {
    if (fs.existsSync(SOURCE_APP_ADS_PATH)) {
      fs.copyFileSync(SOURCE_APP_ADS_PATH, targetAppAdsPath);
      generatedFiles.push('app-ads.txt (copied)');
    } else {
      const line = `google.com, ${config.studio.admobPublisherId}, DIRECT, f08c47fec0942fa0\n`;
      fs.writeFileSync(targetAppAdsPath, line, 'utf8');
      generatedFiles.push('app-ads.txt (created)');
    }
  } else if (!fs.existsSync(SOURCE_APP_ADS_PATH)) {
    const line = `google.com, ${config.studio.admobPublisherId}, DIRECT, f08c47fec0942fa0\n`;
    fs.writeFileSync(SOURCE_APP_ADS_PATH, line, 'utf8');
    generatedFiles.push('app-ads.txt (created)');
  } else {
    generatedFiles.push('app-ads.txt (preserved)');
  }

  const indexPath = path.join(targetDir, 'index.html');
  fs.writeFileSync(indexPath, renderPortalIndex(config.studio, config.apps), 'utf8');
  generatedFiles.push('index.html');

  const privacyIndexPath = path.join(targetPrivacyDir, 'index.html');
  fs.writeFileSync(privacyIndexPath, renderPrivacyIndex(config.studio, config.apps), 'utf8');
  generatedFiles.push('privacy/index.html');

  for (const app of config.apps) {
    if (!app.slug || !/^[a-z0-9-]+$/.test(app.slug)) {
      throw new Error(`Invalid app slug "${app.slug}". Use lowercase letters, numbers, and hyphens only.`);
    }
    const appPath = path.join(targetPrivacyDir, `${app.slug}.html`);
    fs.writeFileSync(appPath, renderAppPage(config.studio, app), 'utf8');
    generatedFiles.push(`privacy/${app.slug}.html`);
  }

  console.log(`Built Munferit Game GitHub Pages site (${config.apps.length} apps) -> ${targetDir}:`);
  for (const file of generatedFiles) {
    console.log(`  - ${file}`);
  }
}

main();
