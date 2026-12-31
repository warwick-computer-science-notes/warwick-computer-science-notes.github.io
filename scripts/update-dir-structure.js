const fs = require('fs');
const path = require('path');
const renderList = require('../.tatum/render-list.json');

function checkOutputPath(output) {
    // Even a mirrored path can escape notes/ through a symlink or junction.
    let current = '';
    for (const part of output.split('/')) {
        current = path.join(current, part);
        const entry = fs.lstatSync(current, { throwIfNoEntry: false });
        if (!entry) break;
        if (entry.isSymbolicLink()) throw new Error(`Refusing to render through link: ${current}`);
    }
}

function filesUnder(root, pattern) {
    return fs.readdirSync(root, { recursive: true, withFileTypes: true })
        .filter(entry => entry.isFile() && pattern.test(entry.name))
        .map(entry => path.join(entry.parentPath, entry.name).split(path.sep).join('/'));
}

function folder(parent) {
    return { isFile: false, children: [], parent };
}

function addNote(table, dir, remainingSources, remainingOutputs) {
    const manifest = 'content' + dir + '/note.json';
    const { title, pages } = JSON.parse(fs.readFileSync(manifest, 'utf8')) ?? {};
    if (typeof title !== 'string' || !title.trim()) throw new Error(`${manifest}: missing note title`);
    if (!Array.isArray(pages) || !pages.length) {
        throw new Error(`${manifest}: expected a non-empty pages array`);
    }

    const parent = path.posix.dirname(dir);
    const note = { ...folder(parent), type: 'note', title: title.trim(), paginated: pages.length > 1 };
    table[parent].children.push(dir);
    table[dir] = note;
    for (const page of pages) {
        const { title, file } = page ?? {};
        if (typeof title !== 'string' || !title.trim() ||
            typeof file !== 'string' || !/^[^/\\]+\.md$/.test(file)) {
            throw new Error(`${manifest}: expected a title and a local Markdown filename`);
        }
        const source = 'content' + dir + '/' + file;
        if (!remainingSources.delete(source)) {
            throw new Error(`${manifest}: missing or duplicate source ${source}`);
        }
        const key = dir + '/' + file.replace(/\.md$/, '.html');
        const output = 'notes' + key;
        if (renderList[source] !== output) {
            throw new Error(`.tatum/render-list.json: ${source} must map to ${output}`);
        }
        checkOutputPath(output);
        if (remainingOutputs && !remainingOutputs.delete(output)) {
            throw new Error(`${manifest}: missing or duplicate HTML ${output}`);
        }
        table[key] = { isFile: true, children: [], parent: dir, title: title.trim() };
        note.children.push(key);
    }
}

function checkRemaining(files) {
    if (files.size) throw new Error(`Files missing from note manifests: ${[...files].join(', ')}`);
}

function buildIndex(outputs) {
    if (!renderList || typeof renderList !== 'object' || Array.isArray(renderList)) {
        throw new Error('.tatum/render-list.json: expected a source-to-output mapping');
    }
    const table = { '/': folder(null) };
    const sources = new Set();
    const modules = new Map();
    for (const file of filesUnder('content', /^(?:note\.json|.*\.md)$/i)) {
        if (/\.md$/i.test(file)) {
            sources.add(file);
            continue;
        }
        const parts = file.split('/');
        if (parts.length !== 5 || parts[4] !== 'note.json' || /\.html$/i.test(parts[3]) || file.includes('\\')) {
            throw new Error(`${file}: expected content/<year>/<module>/<note>/note.json`);
        }
        const dir = '/' + parts[1] + '/' + parts[2];
        if (!modules.has(dir)) modules.set(dir, []);
        modules.get(dir).push(dir + '/' + parts[3]);
    }

    for (const source of Object.keys(renderList)) {
        if (!sources.has(source)) throw new Error(`.tatum/render-list.json: missing source ${source}`);
    }

    for (const [dir, notes] of modules) {
        const year = path.posix.dirname(dir);
        if (!table[year]) {
            table['/'].children.push(year);
            table[year] = folder('/');
        }
        table[year].children.push(dir);
        table[dir] = folder(year);
        for (const note of notes) addNote(table, note, sources, outputs);
    }
    checkRemaining(sources);
    if (outputs) checkRemaining(outputs);
    return table;
}

if (process.argv.includes('--validate-only')) {
    buildIndex();
} else {
    const outputs = new Set(filesUnder('notes', /\.html$/i));
    fs.writeFileSync('structure.json', JSON.stringify(buildIndex(outputs), null, 2));
}
