const fs = require('fs');
const path = require('path');
const renderList = require('../.tatum/render-list.json');

function addPages(table, dir, manifest, pages, remaining) {
    if (!Array.isArray(pages) || !pages.length) {
        throw new Error(`${manifest} must contain a non-empty array of pages`);
    }

    const ordered = [];
    for (const page of pages) {
        const { title, file } = page ?? {};
        if (typeof title !== 'string' || !title.trim() ||
            typeof file !== 'string' || !/^[^/\\]+\.md$/.test(file)) {
            throw new Error(`${manifest}: expected a title and a local Markdown filename`);
        }
        const source = 'content' + dir + '/' + file;
        const key = renderList[source]?.replace(/^notes\//, '/');
        if (!fs.existsSync(source) || !remaining.delete(key) || !/\.html$/i.test(key)) {
            throw new Error(`${manifest}: missing or duplicate page for ${source} (check .tatum/render-list.json)`);
        }
        table[key] = { isFile: true, children: [], parent: dir, title: title.trim() };
        ordered.push(key);
    }
    table[dir].children = ordered;
    table[dir].paginated = ordered.length > 1;
}

function checkRemaining(manifest, remaining) {
    if (remaining.size) {
        throw new Error(`${manifest}: unlisted entries: ${[...remaining].join(', ')}`);
    }
}

// A note owns its pages even when their original HTML URLs predate the note folder.
function addNotes(table, dir) {
    const source = 'content' + dir;
    if (!fs.existsSync(source)) return false;
    const notes = fs.readdirSync(source).filter(name => fs.existsSync(path.join(source, name, 'note.json')));
    if (!notes.length) return false;
    if (fs.existsSync(path.join(source, 'pages.json'))) {
        throw new Error(`${source}: cannot mix pages.json with note folders`);
    }
    const remaining = new Set(fs.readdirSync('notes' + dir, { recursive: true })
        .filter(file => /\.html$/i.test(file))
        .map(file => dir + '/' + file.split(path.sep).join('/')));
    for (const name of notes) {
        const key = dir + '/' + name;
        const manifest = 'content' + key + '/note.json';
        const { title, pages } = JSON.parse(fs.readFileSync(manifest, 'utf8'));
        if (typeof title !== 'string' || !title.trim()) throw new Error(`${manifest}: missing note title`);
        table[dir].children.push(key);
        table[key] = { type: 'note', title: title.trim(), isFile: false, children: [], parent: dir };
        addPages(table, key, manifest, pages, remaining);
    }
    checkRemaining(source, remaining);
    return true;
}

function toJson(dir, table = {}, parent = null) {
    table[dir] = { isFile: false, children: [], parent };
    if (dir.split('/').length === 3 && addNotes(table, dir)) return table;
    for (const item of fs.readdirSync('notes' + dir, { withFileTypes: true })) {
        const key = path.posix.join(dir, item.name);
        if (key === '/year1/sample' && !process.argv.includes('--demo')) continue;
        if (item.isDirectory()) {
            table[dir].children.push(key);
            toJson(key, table, dir);
        } else if (/\.html$/i.test(item.name)) {
            table[dir].children.push(key);
            table[key] = { isFile: true, children: [], parent: dir };
        }
    }
    const manifest = path.join('content', dir, 'pages.json');
    if (fs.existsSync(manifest)) {
        const remaining = new Set(table[dir].children);
        addPages(table, dir, manifest, JSON.parse(fs.readFileSync(manifest, 'utf8')), remaining);
        checkRemaining(manifest, remaining);
    }
    return table;
}

fs.writeFileSync('structure.json', JSON.stringify(toJson('/'), null, 2));
