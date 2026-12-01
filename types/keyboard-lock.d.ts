// The Keyboard Lock API (https://wicg.github.io/keyboard-lock/), which TypeScript's DOM types leave out because only
// Chromium browsers have it. Optional, so code has to check for it. Used in js/main.js.
interface Keyboard {
  /** Sends these keys (KeyboardEvent.code values) to the page while it is fullscreen, instead of to the browser. */
  lock(keyCodes?: string[]): Promise<void>;
  unlock(): void;
}

interface Navigator {
  readonly keyboard?: Keyboard;
}
