import botPkg from '../../package.json' with { type: 'json' };
import { globeScript } from '../globe';
import { capPageController } from './controller';
import { capPageStyles } from './styles';

/** Pure page renderer; no database, Telegram identity or verification side effects. */
export function renderCapPage(base: string): string {
  const version = `v${botPkg.version}`;
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>XM Gatekeeper</title>
<meta property="og:type" content="website" />
<meta property="og:url" content="__CAP_PUBLIC_URL__" />
<meta property="og:title" content="XM Gatekeeper" />
<meta property="og:description" content="Verify your access to an Ingress group on Telegram." />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="XM Gatekeeper" />
<meta name="twitter:description" content="Verify your access to an Ingress group on Telegram." />
<meta property="og:image" content="__CAP_PUBLIC_URL__/social.png" />
<meta property="og:image:type" content="image/png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="XM Gatekeeper with a golden lock." />
<meta name="twitter:image" content="__CAP_PUBLIC_URL__/social.png" />
<meta name="twitter:image:alt" content="XM Gatekeeper with a golden lock." />
<style>${capPageStyles}</style>
<main>
<header class="brand"><span class="mark" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6Z"/><path d="m8 12 3 3 5-6"/></svg></span>XM Gatekeeper<span class="version">${version}</span>
  <div class="picker">
    <button type="button" id="language" aria-controls="languages" aria-expanded="false">English</button>
    <div id="languages" role="group" aria-labelledby="language" hidden>
      <button type="button" lang="zh-CN" value="zh-CN">简体中文</button>
      <button type="button" lang="zh-HK" value="zh-TW">繁體中文</button>
      <button type="button" lang="en" value="en">English</button>
    </div>
  </div>
</header>
<div class="layout">
<div class="earth" aria-hidden="true"><canvas id="earth"></canvas></div>
<div class="content">
<div id="eyebrow" class="label">COMMUNITY VERIFICATION</div>
<h1 id="heading"><strong id="home-heading">Welcome, Agent.</strong><span id="tagline">Your next link awaits.</span></h1>
<ol id="steps" class="steps" hidden aria-label="Verification steps"><li id="step-browser" class="active" aria-current="step">1 · Browser check</li><li id="step-picture">2 · Picture question</li></ol>
<section id="card" class="card" aria-label="Verification status"><div id="progress" class="progress" hidden role="progressbar" aria-label="Preparing verification"></div>
<p id="status" role="status" aria-live="polite">Welcome to XM Gatekeeper</p>
<div id="check"></div><p id="guidance">A quick verification for your Ingress community. Tap Verify in your group to begin. Already verified? You’re ready to connect.</p>
<button id="close" hidden>Back to chat</button></section></div></div>
<p id="help">Built for Ingress communities. Unofficial; not affiliated with Niantic Spatial.</p>
</main>
<script src="https://telegram.org/js/telegram-web-app.js"></script><script>${capPageController(base)}</script><script>${globeScript}</script></html>`;
}
