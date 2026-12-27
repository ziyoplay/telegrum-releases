// Puts the working demo over the pictures. Without it (no JS, error) the pictures stay and the design switch still works.
const frameBox = document.querySelector('.window');
const tryButton = document.querySelector('.try');
const isPhone = matchMedia('(max-width: 760px)').matches;
const chosenDesign = () => document.querySelector('[name=design]:checked').value;
let demo;

function openDemo() {
  tryButton.hidden = true;
  frameBox.classList.add('loading');
  demo = document.createElement('iframe');
  demo.title = 'Telegrum namunasi';
  demo.src = `/demo/index.html?design=${chosenDesign()}`;
  demo.allow = "microphone 'none'; camera 'none'; geolocation 'none'";
  demo.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox');
  frameBox.append(demo);
}

const sendDesign = () => demo?.contentWindow.postMessage({ design: chosenDesign() }, location.origin);

addEventListener('message', ({ origin, source, data }) => {
  if (origin !== location.origin || source !== demo?.contentWindow || !data?.design) return;
  if (frameBox.classList.contains('live')) {
    const input = [...document.querySelectorAll('[name=design]')].find(({ value }) => value === data.design);
    if (input) input.checked = true;
    return;
  }
  // The first message says that the demo is ready; the choice may have changed while it was loading
  frameBox.classList.remove('loading');
  frameBox.classList.add('live');
  sendDesign();
});
document.querySelector('.designs fieldset').addEventListener('change', sendDesign);

if (isPhone) {
  tryButton.hidden = false;
  tryButton.addEventListener('click', openDemo);
} else {
  new IntersectionObserver((entries, observer) => {
    if (!entries.some(({ isIntersecting }) => isIntersecting)) return;
    observer.disconnect();
    openDemo();
  }, { threshold: 0.15 }).observe(frameBox);
}
