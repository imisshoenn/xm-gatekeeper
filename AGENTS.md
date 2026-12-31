# XM Gatekeeper

## Interactive examples

Use fictional chats and local sample questions. Keep tokens, real group data and live Telegram actions out of previews. Let the visitor submit each answer, retry and restart. Label the simulated browser check and verify that the chat stays locked until completion.

The [interactive example](https://imisshoenn.com/projects/xm-gatekeeper/#demo) lives in the personal blog. Keep its description and link in sync with this project. Preserve README badges and centre each logo or screenshot in its own paragraph.

## Interaction and accessibility

- Give each interaction a specific question to answer. Start with a useful static view and explain what changes when the reader acts. Keep the explanation available without JavaScript.
- Put controls below the visual so hands stay clear of the result. Let readers choose the pace, pause or replay a tour, and restart explicitly. Never reset their work or resume a tour after inactivity.
- Reserve space for images, captions and controls across states and screen sizes. Use intrinsic dimensions or `aspect-ratio` to prevent layout shifts. Keep comparisons aligned.
- Prefer native HTML, CSS and the Web Animations API. Use `requestAnimationFrame` for work that needs per-frame updates. Pause animation and expensive work offscreen and in hidden tabs. Respect reduced motion.
- Preserve page scrolling and pinch zoom. Use `touch-action: manipulation` for tap controls. For dragging, capture the pointer, handle cancellation and provide a keyboard alternative.
- Use native controls with accessible names, visible focus and a clear state independent of colour. Test touch, keyboard, reduced motion, colour and contrast, and VoiceOver reading order and announcements.
- When using canvas, scale its backing store for the current pixel ratio, handle zoom and display changes, and redraw immediately after resizing. Move expensive computation to a worker when needed.
- Avoid adding a framework for a small interaction. Check layout shifts and unnecessary repaints on phone, tablet and desktop. Verify performance outside DevTools too.
