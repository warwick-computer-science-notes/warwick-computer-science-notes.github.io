function countLabel(index, path) {
  const children = index[path].children;
  const count = children.length;
  let unit = 'item';
  if (children.every(child => !index[child].isFile)) {
    if (path === '/') unit = 'year';
    else if (index[path].parent === '/') unit = 'module';
    else if (!count) unit = 'note';
  } else if (children.every(child => index[child].isFile)) unit = 'note';
  return count + ' ' + unit + (count === 1 ? '' : 's');
}

function noteLink(path) {
  const link = document.createElement('a');
  link.href = '?note=' + encodeURIComponent(path);
  link.className = 'note';
  link.textContent = folderName(path)
    .replace(/\.html$/i, '')
    .replace(/^(cs|ib)\d+[-_]/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, char => char.toUpperCase())
    .replace(/\bOs\b/g, 'OS');
  return link;
}

function renderDirectory(index, path) {
  const main = document.querySelector('main');
  const home = document.createElement('a');
  home.href = './';
  home.textContent = 'Home';
  if (!Object.hasOwn(index, path)) {
    document.title = 'Directory unavailable · Warwick CS Notes';
    const message = document.createElement('p');
    message.textContent = 'This directory is unavailable.';
    main.replaceChildren(message, home);
    return;
  }

  const trail = [];
  for (let key = path; key !== null; key = index[key].parent) trail.unshift(key);
  const years = index['/'].children.filter(key => !index[key].isFile)
    .sort((a, b) => folderName(a).localeCompare(folderName(b), 'en', { numeric: true }));
  const accents = ['var(--blue)', 'var(--mauve)', 'var(--mint)', '#fab387'];
  const accent = key => accents[years.indexOf(key) % accents.length] || 'var(--mint)';
  if (index[path].isFile) {
    renderReader(trail, accent(trail[1]));
    return;
  }
  main.className = 'browser';
  main.style.setProperty('--accent', accent(trail[1]));

  const crumbs = document.createElement('nav');
  crumbs.className = 'crumbs';
  crumbs.setAttribute('aria-label', 'Breadcrumb');
  crumbs.append(home);
  for (const key of trail.slice(0, -1)) crumbs.append(folderLink(key));

  const heading = document.createElement('div');
  heading.className = 'directory-title';
  const title = document.createElement('h1');
  title.textContent = folderLabel(path);
  document.title = title.textContent + ' · Warwick CS Notes';
  const count = document.createElement('small');
  count.textContent = countLabel(index, path);
  heading.append(title, count);

  const entries = document.createElement('nav');
  entries.className = 'entries';
  entries.setAttribute('aria-label', title.textContent);
  const children = [...index[path].children].sort((a, b) =>
    Number(index[a].isFile) - Number(index[b].isFile) ||
    folderName(a).localeCompare(folderName(b), 'en', { numeric: true }));
  for (const key of children) {
    const link = index[key].isFile ? noteLink(key) : folderLink(key);
    if (!index[key].isFile) {
      if (path === '/') link.style.setProperty('--accent', accent(key));
      const detail = document.createElement('small');
      detail.textContent = countLabel(index, key);
      link.append(detail);
    }
    entries.append(link);
  }
  if (!children.length) entries.textContent = 'This directory is empty.';
  const back = crumbs.lastElementChild.cloneNode(true);
  const current = document.createElement('span');
  current.setAttribute('aria-current', 'page');
  current.textContent = title.textContent;
  crumbs.append(current);
  back.className = 'all';
  back.textContent = '← Back to ' + back.textContent;
  main.replaceChildren(crumbs, heading, entries, back);
}
