const variant = document.body.className;
const directoryPath = variant === 'hybrid' ? new URLSearchParams(location.search).get('note') : null;
const variants = ['minimal', 'directory', 'typographic', 'hybrid'];
document.body.insertAdjacentHTML('afterbegin', `
  <header>
    <a class="brand" href="./"><span aria-hidden="true">&lt;/&gt;</span> Warwick CS Notes</a>
    <a href="https://github.com/warwick-computer-science-notes/warwick-computer-science-notes.github.io">GitHub ↗</a>
  </header>`);
document.body.insertAdjacentHTML('beforeend', `
  <footer>
    <nav aria-label="Compare previews">
      <a href="../../">Current</a>
      ${variants.map(name => `<a href="../${name}/" ${name === variant ? 'aria-current="page"' : ''}>${name}</a>`).join('')}
    </nav>
    <label>Flicker
      <select>
        <option value="1200">Quick · 1.2s</option>
        <option value="3250">Original · 3.25s</option>
        <option value="800">Subtle · 0.8s</option>
        <option value="0">Off</option>
      </select>
    </label>
  </footer>`);

function folderName(path) {
  return path.split(/[\\/]/).pop();
}

function folderLabel(path) {
  return path === '/' ? 'All notes' : folderName(path).toUpperCase().replace(/^YEAR\s*(\d+)$/, 'Year $1');
}

function folderLink(path) {
  const link = document.createElement('a');
  link.href = (variant === 'hybrid' ? '?note=' : '../../?note=') + encodeURIComponent(path);
  link.textContent = folderLabel(path);
  return link;
}

function moduleRow(link, modules) {
  const row = document.createElement('section');
  const heading = document.createElement('h2');
  heading.append(link);
  const list = document.createElement('div');
  list.className = 'modules';
  list.append(...modules.map(folderLink));
  row.append(heading, list);
  return row;
}

async function loadPreview() {
  const years = document.querySelector('#years');
  if (directoryPath !== null) {
    document.querySelector('footer label').remove();
    document.querySelector('main').replaceChildren(years);
    years.textContent = 'Loading directory…';
  } else {
    setupFlicker();
  }
  try {
    const response = await fetch('../../structure.json');
    if (!response.ok) throw new Error('Directory unavailable');
    const index = await response.json();
    if (directoryPath !== null) {
      renderDirectory(index, directoryPath);
      return;
    }
    const folders = parent => index[parent].children.filter(path => !index[path].isFile)
      .sort((a, b) => folderName(a).localeCompare(folderName(b), 'en', { numeric: true }));
    for (const path of folders('/')) {
      const link = folderLink(path);
      const modules = folders(path);
      if (variant === 'directory' || variant === 'hybrid') {
        const count = modules.length;
        const detail = document.createElement('small');
        detail.textContent = count + (count === 1 ? ' module' : ' modules');
        link.append(detail);
      }
      years.append(variant === 'hybrid' ? moduleRow(link, modules) : link);
    }
  } catch {
    years.textContent = 'Could not load the directory. Please refresh.';
  }
}
loadPreview();

function setupFlicker() {
  const title = document.querySelector('h1 em') || document.querySelector('h1');
  const word = title.textContent;
  const replay = document.createElement('button');
  replay.type = 'button';
  replay.title = 'Replay flicker';
  replay.setAttribute('aria-label', word + ' — replay flicker');
  title.replaceChildren(replay);

  // Keep each glyph in its final position, even with proportional type.
  const letters = [...word].map(char => {
    const slot = document.createElement('span');
    slot.textContent = char;
    slot.dataset.glyph = char;
    replay.append(slot);
    return slot;
  });

  // BlueTot's 13-step probability curve, restricted to printable characters.
  const curve = [.008, .039, .098, .183, .288, .406, .529, .652, .765, .861, .935, .983, 1];
  const symbols = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&!?+=/<>[]{}';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const speed = document.querySelector('select');
  const key = 'preview-flicker';
  speed.value = sessionStorage.getItem(key) || '1200';
  let timer;
  function flicker() {
    clearInterval(timer);
    const duration = motion.matches ? 0 : Number(speed.value);
    const start = performance.now();
    function tick() {
      const step = duration ? Math.floor((performance.now() - start) * curve.length / duration) : curve.length;
      const done = step >= curve.length - 1;
      letters.forEach((letter, i) => {
        const fixed = done || word[i] === ' ' || (duration === 800 && i % 3 !== 1);
        const pool = variant === 'typographic' && word[i] === 'i' ? 'il!|:.' : symbols;
        letter.dataset.glyph = fixed || Math.random() < curve[step]
          ? word[i] : pool[Math.floor(Math.random() * pool.length)];
      });
      if (done) clearInterval(timer);
    }
    timer = setInterval(tick, 20);
    tick();
  }
  replay.onclick = flicker;
  speed.onchange = () => {
    sessionStorage.setItem(key, speed.value);
    flicker();
  };
  motion.onchange = flicker;
  const seen = key + '-' + variant;
  if (!sessionStorage.getItem(seen)) flicker();
  sessionStorage.setItem(seen, 'seen');
}
