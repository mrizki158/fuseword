// Keyboard and mouse, turned into a small queue of game events. The canvas is scaled to
// the window, so clicks are mapped back into the 1280x720 logical field first.

import { FIELD } from './config.js';
import { hitTest } from './render.js';

export function createInput(canvas, screenOf, stateOf) {
  const events = [];
  let confirmHeld = false;

  function toLogical(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * FIELD.width,
      y: ((clientY - rect.top) / rect.height) * FIELD.height,
    };
  }

  canvas.addEventListener('pointerdown', (ev) => {
    const { x, y } = toLogical(ev.clientX, ev.clientY);
    const hit = hitTest(screenOf(), stateOf(), x, y);
    if (hit) events.push(hit);
  });

  window.addEventListener('keydown', (ev) => {
    if (ev.repeat) return;
    const key = ev.key.toLowerCase();
    if (key >= '1' && key <= '6') {
      events.push({ type: 'tile', index: Number(key) - 1 });
    } else if (key === 'h') {
      events.push({ type: 'hint' });
    } else if (key === 'p') {
      events.push({ type: 'pause' });
    } else if (key === 'enter' || key === ' ') {
      if (!confirmHeld) events.push({ type: 'confirm' });
      confirmHeld = true;
      ev.preventDefault();
    }
  });
  window.addEventListener('keyup', (ev) => {
    if (ev.key === 'Enter' || ev.key === ' ') confirmHeld = false;
  });

  return {
    takeEvents() {
      return events.splice(0, events.length);
    },
  };
}
