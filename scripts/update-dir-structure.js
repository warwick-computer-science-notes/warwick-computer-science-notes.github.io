const fs = require('fs');
const path = require('path');
const renderList = require('../.tatum/render-list.json');

function applyPageOrder(table, dir, manifest) {
    const pages = JSON.parse(fs.readFileSync(manifest, 'utf8'));
    if (!Array.isArray(pages) || !pages.length) {
        throw new Error(`${manifest} must contain a non-empty array of pages`);
    }

    const remaining = new Set(table[dir].children);
    const ordered = [];
    for (const page of pages) {
        const { title, file } = page ?? {};
        if (typeof title !== 'string' || !title.trim() ||
            typeof file !== 'string' || !/^[^/\\]+\.md$/.test(file)) {
            throw new Error(`${manifest}: expected a title and a local Markdown filename`);
        }
        const source = 'content' + dir + '/' + file;
        const output = renderList[source];
        const key = output?.replace(/^notes\//, '/');
        if (!fs.existsSync(source) || !remaining.delete(key) || !table[key].isFile) {
            throw new Error(`${manifest}: missing or duplicate page for ${source} (check .tatum/render-list.json)`);
        }
        table[key].title = title.trim();
        ordered.push(key);
    }
    if (remaining.size) {
        throw new Error(`${manifest}: unlisted entries: ${[...remaining].join(', ')}`);
    }
    table[dir].children = ordered;
    table[dir].paginated = true;
}

function toJson(dir, table = {}, parent = null) {
    table[dir] = { isFile: false, children: [], parent };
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
    if (fs.existsSync(manifest)) applyPageOrder(table, dir, manifest);
    return table;
}

fs.writeFileSync('structure.json', JSON.stringify(toJson('/'), null, 2));
