import { renderLanding, renderDirectory, yearAccent, sortedChildren } from './scripts/directory.js';
import { renderReader } from './scripts/reader.js';

const main = document.querySelector('main');
let view;
let index;
let years;

function showError(message) {
  document.title = 'Unavailable · Warwick CS Notes';
  const text = document.createElement('p');
  text.setAttribute('role', 'alert');
  text.textContent = message;
  const link = document.createElement('a');
  link.href = './';
  link.textContent = 'Return home';
  main.replaceChildren(text, link);
}

// The index is generated with the build machine's path separators.
function normalize(path) {
  return path.replaceAll('\\', '/');
}

function isSinglePageNote(path) {
  const item = index[path];
  return item.type === 'note' && item.children.length === 1;
}

function renderRoute() {
  if (view) {
    view.abort();
    main.focus({ preventScroll: true });
  }
  view = new AbortController();
  document.body.classList.remove('reading');
  document.body.style.removeProperty('--accent');
  main.className = '';
  main.replaceChildren();
  window.scrollTo(0, 0);

  const query = new URLSearchParams(location.search).get('note');
  if (query === null) {
    renderLanding(main, index, years, view.signal);
    return;
  }
  let path = normalize(query);
  // Preserve the original Fast Notes directory bookmark.
  if (path === '/year1/cs132/cs132-fast-notes') path = '/year1/cs132/fast-notes';
  if (!Object.hasOwn(index, path)) {
    showError('This page could not be found in the notes library.');
    return;
  }
  if (isSinglePageNote(path)) path = index[path].children[0];
  const trail = [];
  for (let key = path; key !== null; key = index[key].parent) {
    if (!isSinglePageNote(key)) trail.unshift(key);
  }
  document.body.style.setProperty('--accent', yearAccent(years.indexOf(trail[1])));
  if (index[path].isFile) renderReader(main, index, trail, view.signal);
  else renderDirectory(main, index, trail, years);
}

function followLink(event) {
  const link = event.target.closest('a');
  if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
      event.altKey || event.shiftKey || link.target || link.hasAttribute('download')) return;
  const url = new URL(link.href);
  if (url.origin !== location.origin || url.pathname !== location.pathname) return;
  event.preventDefault();
  if (url.href !== location.href) history.pushState(null, '', url);
  renderRoute();
}

async function initialise() {
  try {
    const response = await fetch('structure.json');
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    index = Object.create(null);
    for (const [key, item] of Object.entries(data)) {
      index[normalize(key)] = {
        ...item,
        parent: item.parent === null ? null : normalize(item.parent),
        children: item.children.map(normalize)
      };
    }
    years = sortedChildren(index, '/').filter(path => !index[path].isFile);
  } catch (error) {
    console.error('Failed to load directory', error);
    showError('The notes directory is unavailable. Please refresh and try again.');
    return;
  }
  document.addEventListener('click', followLink);
  window.addEventListener('popstate', renderRoute);
  renderRoute();
}

initialise();
