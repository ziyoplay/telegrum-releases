// Runs before the client. Each visit starts clean and does not talk to other tabs of the site.
localStorage.clear();
localStorage.setItem('account1', JSON.stringify({ dcId: 2, userId: '1' }));
localStorage.setItem('telegrumSeenVersion', '9.9.9');
window.BroadcastChannel = class extends EventTarget {
  postMessage() {}

  close() {}
};
delete window.SharedWorker;

// Opening a chat focuses its text field, which would scroll the page around the demo and take its keys.
// Until the visitor clicks inside, nothing here takes the focus.
const { focus } = HTMLElement.prototype;
let isTouched = false;
['pointerdown', 'keydown'].forEach((name) => addEventListener(name, () => { isTouched = true; }, true));
HTMLElement.prototype.focus = function focusAfterTouch(options) {
  if (isTouched) focus.call(this, { ...options, preventScroll: true });
};
