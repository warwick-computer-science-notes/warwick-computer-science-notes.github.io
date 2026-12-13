// BlueTot's character probabilities, using printable characters and a 1.2s reveal.
const curve = [.008, .039, .098, .183, .288, .406, .529, .652, .765, .861, .935, .983, 1];
const symbols = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&!?+=/<>[]{}';
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let seen = false;

export function setupFlicker(button, signal) {
  const word = button.textContent;
  // The original letters reserve their final widths during the animation.
  const letters = [...word].map(char => {
    const slot = document.createElement('span');
    slot.textContent = slot.dataset.glyph = char;
    return slot;
  });
  button.replaceChildren(...letters);
  let timer;
  function play() {
    clearInterval(timer);
    const start = performance.now();
    function tick() {
      const step = Math.floor((performance.now() - start) * curve.length / 1200);
      const done = motion.matches || step >= curve.length - 1;
      letters.forEach((letter, i) => {
        letter.dataset.glyph = done || word[i] === ' ' || Math.random() < curve[step]
          ? word[i] : symbols[Math.floor(Math.random() * symbols.length)];
      });
      if (done) clearInterval(timer);
    }
    timer = setInterval(tick, 20);
    tick();
  }
  signal.addEventListener('abort', () => clearInterval(timer));
  button.onclick = play;
  if (seen) return;
  seen = true;
  try {
    if (sessionStorage.getItem('title-seen')) return;
    sessionStorage.setItem('title-seen', 'yes');
  } catch {
    // Storage may be disabled. The in-memory flag still covers internal navigation.
  }
  play();
}
