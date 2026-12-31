import { folderLabel, folderLink, noteLabel } from './directory.js';

let desktopOpen = true;
try {
  desktopOpen = sessionStorage.getItem('reader-contents') !== 'closed';
} catch {
  // The reader also works when browser storage is disabled.
}

export function renderReader(main, index, trail, signal) {
  const path = trail.at(-1);
  const folder = index[index[path].parent];
  const isNote = folder.type === 'note';
  const modulePath = isNote ? folder.parent : trail.at(-2);
  const moduleName = folderLabel(modulePath);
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
  crumbs.append(...trail.slice(1, -1).map(key => folderLink(key, index[key].title)), current);

  const panel = reader.querySelector('#contents');
  const back = folderLink(modulePath);
  back.textContent = '← ' + back.textContent;
  panel.prepend(back);
  const sections = panel.querySelector('#sections');
  if (isNote) {
    const heading = panel.querySelector('h2');
    heading.textContent = folder.title;
    heading.className = 'book';
  }
  const pages = folder.paginated ? folder.children : null;
  const position = pages?.indexOf(path);
  const previous = pages?.[position - 1];
  const next = pages?.[position + 1];
  if (pages) {
    bar.append(pageControls(index, previous, next, position, pages.length));
    if (!isNote) panel.querySelector('h2').textContent = 'Module contents';
    buildModuleContents(panel, sections, index, pages, path);
  }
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
      const active = panel.querySelector('[aria-current="location"]');
      const target = active?.getClientRects().length ? active : panel.querySelector('[aria-current="page"]');
      target?.scrollIntoView({block:'nearest'});
    }
  }
  function resetLayout() {
    setContents(!mobile.matches && desktopOpen);
  }
  mobile.addEventListener('change', resetLayout, { signal });
  toggle.onclick = () => {
    setContents(panel.hidden);
    if (mobile.matches) {
      if (!panel.hidden) back.focus({preventScroll:true});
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
    if (pages) {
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
    buildSections(doc, sections, index[path].title, () => {
      if (mobile.matches) setContents(false);
      frame.focus();
    });
  };
  frame.src = 'notes' + path.split('/').map(encodeURIComponent).join('/');
  main.append(reader);
  resetLayout();
}

function pageControls(index, previous, next, position, count) {
  const nav = document.createElement('nav');
  nav.className = 'page-controls';
  nav.setAttribute('aria-label', 'Page ' + (position + 1) + ' of ' + count);

  function arrow(key, rel, glyph) {
    const item = key ? folderLink(key) : document.createElement('span');
    item.textContent = glyph;
    if (key) {
      item.rel = rel;
      item.title = (rel === 'prev' ? 'Previous: ' : 'Next: ') + index[key].title;
      item.setAttribute('aria-label', item.title);
    } else {
      item.setAttribute('aria-hidden', 'true');
    }
    return item;
  }

  nav.append(arrow(previous, 'prev', '‹'), (position + 1) + ' / ' + count, arrow(next, 'next', '›'));
  return nav;
}

function buildModuleContents(panel, sections, index, pages, path) {
  const list = document.createElement('div');
  list.className = 'module-pages';
  for (const key of pages) {
    if (key === path) {
      const details = document.createElement('details');
      details.open = true;
      const summary = document.createElement('summary');
      summary.textContent = index[key].title;
      summary.setAttribute('aria-current', 'page');
      details.append(summary, sections);
      list.append(details);
    } else {
      const link = folderLink(key);
      link.textContent = index[key].title;
      list.append(link);
    }
  }
  panel.append(list);
}

function buildSections(doc, sections, pageTitle, onSelect) {
  const headings = [...doc.querySelectorAll('#content h1, #content h2')];
  const nested = headings.some(node => node.tagName === 'H1');
  const links = headings.map(heading => {
    const button = document.createElement('button');
    const text = heading.innerText.trim();
    button.textContent = heading === headings[0] && text === pageTitle ? 'Top of page' : text;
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
