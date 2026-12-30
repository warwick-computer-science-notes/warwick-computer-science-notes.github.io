import { folderLabel, folderLink, noteLabel } from './directory.js';

let desktopOpen = true;
try {
  desktopOpen = sessionStorage.getItem('reader-contents') !== 'closed';
} catch {
  // The reader also works when browser storage is disabled.
}

export function renderReader(main, index, trail, signal) {
  const path = trail.at(-1);
  const moduleName = folderLabel(trail.at(-2));
  const title = index[path].title ?? noteLabel(path);
  document.title = title + ' · ' + moduleName + ' · Warwick CS Notes';
  document.body.classList.add('reading');
  const reader = document.querySelector('#reader').content.cloneNode(true);
  const bar = reader.querySelector('.reader-bar');
  document.querySelector('.brand').after(bar);
  signal.addEventListener('abort', () => bar.remove());
  const crumbs = bar.querySelector('.crumbs');
  const current = document.createElement('span');
  current.textContent = title;
  current.title = title;
  current.setAttribute('aria-current', 'page');
  crumbs.append(...trail.slice(1, -1).map(folderLink), current);

  const panel = reader.querySelector('#contents');
  const back = folderLink(trail.at(-2));
  back.textContent = '← ' + moduleName;
  panel.prepend(back);
  const sections = panel.querySelector('#sections');
  const frame = reader.querySelector('iframe');
  frame.title = moduleName + ' · ' + title;
  const toggle = bar.querySelector('#toggle');
  const shade = reader.querySelector('#shade');
  const mobile = matchMedia('(max-width: 760px)');

  function setContents(open) {
    panel.hidden = !open;
    shade.hidden = !open || !mobile.matches;
    frame.inert = !shade.hidden;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) {
      panel.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
    }
  }
  function resetLayout() {
    setContents(!mobile.matches && desktopOpen);
  }
  mobile.addEventListener('change', resetLayout, { signal });
  toggle.onclick = () => {
    setContents(panel.hidden);
    if (mobile.matches) {
      if (!panel.hidden) back.focus();
      return;
    }
    desktopOpen = !panel.hidden;
    try {
      sessionStorage.setItem('reader-contents', desktopOpen ? 'open' : 'closed');
    } catch {
      // Keep the preference in memory for this visit.
    }
  };
  shade.onclick = () => {
    setContents(false);
    toggle.focus();
  };
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!shade.hidden) shade.click();
  }, { signal });

  const stylesheet = new URL('../styles/note.css', import.meta.url);
  frame.onload = () => {
    if (signal.aborted) return;
    const doc = frame.contentDocument;
    if (!doc?.querySelector('#content')) {
      frame.replaceWith('Could not load this note. Please return to the module and try again.');
      sections.textContent = 'Note unavailable';
      return;
    }
    const link = doc.createElement('link');
    link.rel = 'stylesheet';
    link.href = stylesheet.href;
    doc.head.append(link);
    for (const table of doc.querySelectorAll('#content table')) {
      const wrapper = doc.createElement('div');
      wrapper.className = 'table-scroll';
      table.replaceWith(wrapper);
      wrapper.append(table);
    }
    const folder = index[trail.at(-2)];
    if (folder.paginated) {
      const pages = folder.children;
      const position = pages.indexOf(path);
      const previous = pages[position - 1];
      const next = pages[position + 1];
      const footer = doc.createElement('footer');
      footer.className = 'pagination';

      function pageLink(key, rel) {
        const link = doc.createElement('a');
        link.href = new URL('?note=' + encodeURIComponent(key), location.href).href;
        link.target = '_top';
        link.rel = rel;
        link.textContent = rel === 'prev'
          ? '← Back: ' + index[key].title
          : 'Next: ' + index[key].title + ' →';
        return link;
      }

      if (previous) footer.append(pageLink(previous, 'prev'));
      footer.append('Page ' + (position + 1) + ' of ' + pages.length);
      if (next) footer.append(pageLink(next, 'next'));
      doc.querySelector('#content').append(footer);
    }
    buildSections(doc, sections, () => {
      if (mobile.matches) setContents(false);
      frame.focus();
    });
  };
  frame.src = 'notes' + path.split('/').map(encodeURIComponent).join('/');
  main.append(reader);
  resetLayout();
}

function buildSections(doc, sections, onSelect) {
  const headings = [...doc.querySelectorAll('#content h1, #content h2')];
  const nested = headings.some(node => node.tagName === 'H1');
  const links = headings.map(heading => {
    const button = document.createElement('button');
    button.textContent = heading.innerText.trim();
    if (nested && heading.tagName === 'H2') button.className = 'subsection';
    button.onclick = () => {
      heading.scrollIntoView({block:'start'});
      onSelect();
    };
    return button;
  });
  sections.replaceChildren(...links);
  if (!links.length) {
    sections.textContent = 'No sections';
    return;
  }

  let active = -1;
  function update() {
    const root = doc.documentElement;
    const bottom = root.scrollTop > 0 && root.scrollHeight - root.clientHeight - root.scrollTop < 2;
    let next = bottom ? headings.length - 1 : 0;
    while (next + 1 < headings.length && headings[next + 1].getBoundingClientRect().top <= 36) next++;
    if (next === active) return;
    links[active]?.removeAttribute('aria-current');
    active = next;
    links[active].setAttribute('aria-current', 'location');
    if (!sections.matches(':hover, :focus-within')) links[active].scrollIntoView({block:'nearest'});
  }
  doc.addEventListener('scroll', update, {passive:true});
  doc.defaultView.addEventListener('resize', update);
  update();
}
