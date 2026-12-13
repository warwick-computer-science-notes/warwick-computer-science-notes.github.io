function renderReader(trail, accent) {
  const path = trail.at(-1);
  const moduleName = folderLabel(trail.at(-2));
  const title = noteLink(path).textContent;
  document.title = title + ' · ' + moduleName + ' · Warwick CS Notes';
  document.body.classList.add('reading');
  document.body.style.setProperty('--accent', accent);
  document.querySelector('footer').remove();
  const header = document.querySelector('header');
  header.querySelector('.brand').insertAdjacentHTML('afterend', `
    <div class="reader-bar">
      <button id="toggle" aria-label="Toggle contents" aria-controls="contents" title="Toggle contents">☰</button>
      <nav class="crumbs" aria-label="Breadcrumb"></nav>
    </div>
    <details class="settings">
      <summary>View</summary>
      <div>
        <label>Note colours
          <select id="palette"><option value="original">Original</option><option value="pastel">Pastel</option></select>
        </label>
        <label>Sidebar
          <select id="sidebar"><option value="dark">Dark</option><option value="original">Original</option></select>
        </label>
      </div>
    </details>`);
  const crumbs = header.querySelector('.crumbs');
  const current = document.createElement('span');
  current.textContent = title;
  current.title = title;
  current.setAttribute('aria-current', 'page');
  crumbs.append(...trail.slice(1, -1).map(folderLink), current);

  const main = document.querySelector('main');
  main.innerHTML = `
    <nav id="contents" aria-label="Table of contents" hidden>
      <h2>Contents</h2>
      <div id="sections">Loading…</div>
    </nav>
    <div id="shade" hidden></div>
    <iframe></iframe>`;
  const panel = main.querySelector('#contents');
  const back = folderLink(trail.at(-2));
  back.textContent = '← ' + moduleName;
  panel.prepend(back);
  const sections = panel.querySelector('#sections');
  const frame = main.querySelector('iframe');
  frame.title = moduleName + ' · ' + title;
  const settings = header.querySelector('.settings');
  const palette = settings.querySelector('#palette');
  const sidebar = settings.querySelector('#sidebar');
  const toggle = header.querySelector('#toggle');
  const shade = main.querySelector('#shade');
  const mobile = matchMedia('(max-width: 760px)');

  function setContents(open) {
    panel.hidden = !open;
    shade.hidden = !open || !mobile.matches;
    frame.inert = !shade.hidden;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) {
      settings.open = false;
      panel.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
    }
  }
  function resetLayout() {
    setContents(!mobile.matches && sessionStorage.getItem('reader-contents') !== 'closed');
  }
  resetLayout();
  mobile.onchange = resetLayout;
  toggle.onclick = () => {
    setContents(panel.hidden);
    if (!mobile.matches) sessionStorage.setItem('reader-contents', panel.hidden ? 'closed' : 'open');
    else if (!panel.hidden) back.focus();
  };
  shade.onclick = () => {
    setContents(false);
    toggle.focus();
  };
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (settings.open) {
      settings.open = false;
      settings.querySelector('summary').focus();
    } else if (!shade.hidden) shade.click();
  });
  document.addEventListener('click', event => {
    if (!settings.contains(event.target)) settings.open = false;
  });
  settings.ontoggle = () => {
    if (settings.open && mobile.matches) setContents(false);
  };

  sidebar.value = sessionStorage.getItem('reader-sidebar') || 'dark';
  palette.value = sessionStorage.getItem('reader-palette') || 'original';
  panel.dataset.theme = sidebar.value;
  sidebar.onchange = () => {
    panel.dataset.theme = sidebar.value;
    sessionStorage.setItem('reader-sidebar', sidebar.value);
  };
  palette.onchange = () => {
    frame.contentDocument.documentElement.dataset.theme = palette.value;
    sessionStorage.setItem('reader-palette', palette.value);
  };

  const stylesheet = new URL('note.css', location.href);
  frame.onload = () => {
    const doc = frame.contentDocument;
    if (!doc?.querySelector('#content')) {
      frame.replaceWith('Could not load this note. Please return to the module and try again.');
      sections.textContent = 'Note unavailable';
      return;
    }
    doc.documentElement.dataset.theme = palette.value;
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
    doc.addEventListener('pointerdown', () => { settings.open = false; });
    buildSections(doc, sections, () => {
      if (mobile.matches) setContents(false);
      frame.focus();
    });
  };
  frame.src = '../../notes/' + path.split(/[\\/]/).map(encodeURIComponent).filter(Boolean).join('/');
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
