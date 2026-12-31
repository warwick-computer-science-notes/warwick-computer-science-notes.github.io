import { setupFlicker } from './flicker.js';

const accents = ['var(--blue)', 'var(--mauve)', 'var(--mint)', 'var(--peach)'];

export function yearAccent(position) {
  return accents[position % accents.length] || 'var(--mint)';
}

function folderName(path) {
  return path.split('/').pop();
}

export function folderLabel(path) {
  if (/^(cs|ib)\d+[-_]/i.test(folderName(path))) return noteLabel(path);
  return path === '/' ? 'All notes' : folderName(path).toUpperCase().replace(/^YEAR\s*(\d+)$/, 'Year $1');
}

export function folderLink(path, title = folderLabel(path)) {
  const link = document.createElement('a');
  link.href = '?note=' + encodeURIComponent(path);
  link.textContent = title;
  return link;
}

export function sortedChildren(index, path) {
  if (index[path].paginated) return index[path].children;
  return [...index[path].children].sort((a, b) =>
    Number(index[a].isFile) - Number(index[b].isFile) ||
    folderName(a).localeCompare(folderName(b), 'en', { numeric: true }));
}

export function renderLanding(main, index, years, signal) {
  document.title = 'Warwick CS Notes';
  main.append(document.querySelector('#landing').content.cloneNode(true));
  setupFlicker(main.querySelector('button'), signal);
  const grid = main.querySelector('#years');
  years.forEach((year, position) => {
    const row = document.createElement('section');
    row.style.setProperty('--accent', yearAccent(position));
    const heading = document.createElement('h2');
    const link = folderLink(year);
    const modules = sortedChildren(index, year).filter(path => !index[path].isFile);
    const count = document.createElement('small');
    count.textContent = modules.length + (modules.length === 1 ? ' module' : ' modules');
    link.append(count);
    heading.append(link);
    const list = document.createElement('div');
    list.className = 'modules';
    list.append(...modules.map(key => folderLink(key)));
    row.append(heading, list);
    grid.append(row);
  });
}

function countLabel(index, path) {
  const children = index[path].children;
  const count = children.length;
  if (index[path].paginated || index[path].type === 'note') return count + (count === 1 ? ' page' : ' pages');
  let unit = 'item';
  if (children.every(child => !index[child].isFile)) {
    if (path === '/') unit = 'year';
    else if (index[path].parent === '/') unit = 'module';
    else if (children.every(child => index[child].type === 'note')) unit = 'note';
  } else if (children.every(child => index[child].isFile)) unit = 'note';
  return count + ' ' + unit + (count === 1 ? '' : 's');
}

export function noteLabel(path) {
  return folderName(path)
    .replace(/\.html$/i, '')
    .replace(/^(cs|ib)\d+[-_]/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, char => char.toUpperCase())
    .replace(/\bOs\b/g, 'OS');
}

export function renderDirectory(main, index, trail, years) {
  const path = trail.at(-1);
  const home = document.createElement('a');
  home.href = './';
  home.textContent = 'Home';
  main.className = 'browser';

  const crumbs = document.createElement('nav');
  crumbs.className = 'crumbs';
  crumbs.setAttribute('aria-label', 'Breadcrumb');
  crumbs.append(home);
  for (const key of trail.slice(0, -1)) crumbs.append(folderLink(key, index[key].title));

  const heading = document.createElement('div');
  heading.className = 'directory-title';
  const title = document.createElement('h1');
  title.textContent = index[path].title ?? folderLabel(path);
  if (index[path].type === 'note') title.className = 'book';
  document.title = title.textContent + ' · Warwick CS Notes';
  const count = document.createElement('small');
  count.textContent = countLabel(index, path);
  heading.append(title, count);

  const entries = document.createElement('nav');
  entries.className = 'entries';
  entries.setAttribute('aria-label', title.textContent);
  const children = sortedChildren(index, path);
  for (const key of children) {
    const link = folderLink(key, index[key].title);
    if (index[key].isFile) {
      link.className = index[path].type === 'note' ? 'note page' : 'note';
      link.textContent = index[key].title ?? noteLabel(key);
    } else {
      if (index[key].type === 'note') link.className = 'book';
      if (path === '/') link.style.setProperty('--accent', yearAccent(years.indexOf(key)));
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
