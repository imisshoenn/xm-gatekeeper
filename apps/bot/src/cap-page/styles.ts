import { readFileSync } from 'node:fs';

// The Go server delivers a single embedded HTML file, including shared design tokens.
const tokens = readFileSync(new URL('./tokens.css', import.meta.url), 'utf8');

export const capPageStyles = `
${tokens}
:root {
  color-scheme: light;
  --surface: #f5f9f8;
  --text: #13201f;
  --muted: #506362;
  --primary: #00685f;
  --on-primary: #fff;
  --tonal: #e0eeeb;
  --outline: #708482;
  --error: #ac312a;
}
:root[data-theme=dark] {
  color-scheme: dark;
  --surface: #101617;
  --text: #eaf3f1;
  --muted: #afbfbd;
  --primary: #83dfcf;
  --on-primary: #003831;
  --tonal: #223131;
  --outline: #899f9c;
  --error: #ffb4ab;
}
* { box-sizing: border-box }
[hidden] { display: none !important }
body, p, h1, ol { margin: 0 }
body { background: var(--surface); color: var(--text); font: var(--ds-body) }
main {
  display: flex;
  flex-direction: column;
  max-width: 1120px;
  min-height: 100svh;
  margin: auto;
  padding: max(16px, env(safe-area-inset-top)) 24px max(24px, env(safe-area-inset-bottom));
}
.brand { display: flex; align-items: center; gap: 8px; font: var(--ds-title) }
.mark { display: flex; color: var(--primary) }
.version { font: var(--ds-label); color: var(--muted) }
.picker { margin-left: auto; position: relative }
#language::after {
  content: ""; position: absolute; top: 18px; right: 16px;
  width: 8px; height: 8px; border: solid currentColor; border-width: 0 2px 2px 0;
  transform: rotate(45deg); pointer-events: none;
}
button {
  appearance: none; min-height: var(--ds-hit-min); border: none;
  border-radius: var(--ds-radius-pill); font: var(--ds-action); cursor: pointer;
  transition: background-color var(--ds-feedback) var(--ds-ease);
}
#language { position: relative; width: 112px; padding: 0 32px 0 12px; background: var(--tonal); color: var(--text) }
#language[aria-expanded=true]::after { transform: translateY(4px) rotate(225deg) }
#languages {
  position: absolute; z-index: 1; top: calc(100% + var(--ds-space-8)); right: 0;
  width: 184px; padding: 8px; background: var(--tonal); box-shadow: var(--ds-shadow-overlay);
  border-radius: var(--ds-radius-overlay); max-height: calc(100dvh - 96px); overflow: auto;
}
#languages button {
  display: flex; align-items: center; justify-content: space-between;
  width: 100%; padding: 0 16px; color: var(--text); background: transparent;
}
#languages button[aria-pressed=true] { background: color-mix(in srgb, var(--primary) 16%, var(--tonal)); color: var(--primary) }
#languages button[aria-pressed=true]::after {
  content: ""; width: 12px; height: 6px; border: solid currentColor; border-width: 0 0 2px 2px;
  transform: translateY(-2px) rotate(-45deg);
}
#languages button:focus-visible { outline-offset: -2px }
#languages button:active { background: color-mix(in srgb, var(--tonal), var(--text) var(--ds-pressed)) }
.layout { width: 100%; margin: auto; padding: 16px 0 32px; display: grid; align-items: center }
.content { width: 100%; max-width: 448px; margin: auto; min-width: 0 }
.earth { height: clamp(176px, 36svh, 384px); pointer-events: none }
canvas { display: block; width: 100%; height: 100% }
.label { display: none }
h1 { font-size: clamp(28px, 7.6vw, 40px); font-weight: 600; letter-spacing: -.035em; line-height: 1.16; text-wrap: balance }
h1 strong { font-weight: inherit }
h1 span { display: block; color: var(--primary) }
#guidance, #help { color: var(--muted); text-wrap: pretty }
#guidance { margin-top: 16px; line-height: 1.6 }
#help { text-align: center; font: var(--ds-caption); text-wrap: balance }
:root:not([data-view=verify]) #status { display: none }
[data-view=verify] .earth { height: clamp(112px, 18svh, 192px) }
[data-view=verify] h1 { font-size: clamp(24px, 5vw, 32px) }
[data-view=verify] #guidance { font: var(--ds-caption) }
.steps { display: flex; gap: 8px; padding: 0; margin: 24px 0; list-style: none; font: var(--ds-caption); color: var(--muted) }
.steps li { flex: 1 }
.steps li::before { display: block; content: ""; background: var(--tonal); height: 4px; border-radius: 4px; margin-bottom: 8px }
.steps .active { color: var(--primary); font-weight: 600 }
.steps .active::before { background: currentColor }
#status { font: var(--ds-title); text-wrap: pretty }
.error #status { color: var(--error) }
#check:not(:empty) { margin-top: 16px }
cap-widget {
  display: block;
  --cap-widget-width: 100%;
  --cap-widget-height: 64px;
  --cap-background: var(--tonal);
  --cap-color: var(--text);
  --cap-border-radius: var(--ds-radius-media);
  --cap-border-color: transparent;
  --cap-checkbox-background: var(--surface);
  --cap-checkbox-border: 1px solid var(--outline);
  --cap-spinner-color: var(--primary);
  --cap-font: system-ui, sans-serif;
}
form { display: grid; grid-template-columns: 64px 1fr; gap: 8px 16px; align-items: center }
form img { display: block; width: 64px; height: 72px; object-fit: contain }
#faction-example { font: var(--ds-heading) }
form label, form input, form button { grid-column: 1 / -1 }
form label { font: var(--ds-caption); color: var(--muted); margin-top: 8px }
input {
  width: 100%; min-width: 0; padding: 12px 16px; border-radius: var(--ds-radius-media);
  border: 1px solid var(--outline); background: transparent; color: var(--text); font: var(--ds-body);
}
.card button { width: 100%; padding: 12px 16px; margin-top: 8px; background: var(--primary); color: var(--on-primary) }
#close { margin-top: 24px }
:focus-visible { outline: var(--ds-focus-width) solid var(--primary); outline-offset: 4px }
@media (hover: hover) {
  .card button:hover { background: color-mix(in srgb, var(--primary), var(--text) var(--ds-hover)) }
  #language:hover, #languages button:hover { background: color-mix(in srgb, var(--tonal), var(--text) var(--ds-hover)) }
}
.card button:active { background: color-mix(in srgb, var(--primary), var(--text) var(--ds-pressed)) }
.progress { height: 4px; border-radius: 4px; overflow: hidden; background: var(--tonal); margin-bottom: 16px }
.progress::after { content: ""; display: block; width: 40%; height: 100%; background: var(--primary); animation: progress 1.5s ease-in-out infinite }
@keyframes progress { from { transform: translateX(-100%) } to { transform: translateX(250%) } }
@media (max-width: 375px) {
  main { padding-inline: 16px }
  .version { display: none }
}
@media (max-width: 759px) {
  [data-view=verify] .layout { padding-block: 8px 24px }
  .earth { margin-bottom: 16px }
}
@media (max-width: 759px) and (max-height: 720px) {
  [data-view=verify] .earth { display: none }
  [data-view=verify] .layout { padding-top: 24px }
}
@media (min-width: 760px) {
  main { padding: 32px }
  .layout { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 48px; padding: 48px 0 }
  .earth, [data-view=verify] .earth { height: auto; aspect-ratio: 1 }
  h1 { font-size: clamp(32px, 4.2vw, 44px) }
  #guidance { font: var(--ds-reading) }
}
@media (prefers-reduced-motion: reduce) {
  .progress::after { animation: none }
  button { transition: none }
}
`;
