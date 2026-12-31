const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const note = '/year1/cs118/revision';
const manifest = 'content' + note + '/note.json';
const source = 'content' + note + '/page.md';
const output = 'notes' + note + '/page.html';
const page = { title: 'Page', file: 'page.md' };
const list = '.tatum/render-list.json';

function fixture(t) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'notes-build-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const file = name => path.join(root, name);
    function write(name, data = '') {
        fs.mkdirSync(path.dirname(file(name)), { recursive: true });
        fs.writeFileSync(file(name), data);
    }
    for (const name of ['Makefile', 'scripts/clean-generated.js', 'scripts/update-dir-structure.js']) {
        write(name, fs.readFileSync(path.join(__dirname, '..', name)));
    }
    write(source, '# Page');
    write(manifest, JSON.stringify({ title: 'Revision', pages: [page] }));
    write(list, JSON.stringify({ [source]: output }));
    function run(...args) {
        const result = spawnSync('make', args, { cwd: root, encoding: 'utf8' });
        if (result.error) throw result.error;
        return result;
    }
    function build(outputs = [output]) {
        write('renderer.js', `
            const fs = require('node:fs');
            const path = require('node:path');
            fs.writeFileSync('started', 'yes');
            fs.mkdirSync('notes', { recursive: true });
            for (const target of ${JSON.stringify(outputs)}) {
                fs.mkdirSync(path.dirname(target), { recursive: true });
                fs.writeFileSync(target, '<h1>Page</h1>');
            }
        `);
        return run('build', 'TATUM=node renderer.js');
    }
    return { file, write, run, build };
}

test('clean removes stale output independently of the render list and leaves linked files alone', t => {
    const { file, write, run } = fixture(t);
    write(list, 'invalid JSON');
    write('notes/year1/cs118/cs118-revision-notes.html');
    write('notes/stale.txt');
    write('structure.json');
    fs.symlinkSync(file('content'), file('notes/link'), 'junction');
    const preview = spawnSync(process.execPath, [file('scripts/clean-generated.js'), '--dry-run']);
    assert.equal(preview.status, 0);
    assert.ok(fs.existsSync(file('notes/stale.txt')));
    assert.ok(fs.existsSync(file('structure.json')));
    assert.equal(run('clean').status, 0);
    assert.equal(fs.existsSync(file('notes')), false);
    assert.equal(fs.existsSync(file('structure.json')), false);
    assert.ok(fs.existsSync(file(source)));
    assert.equal(run('clean').status, 0);
});

test('build rejects invalid mappings before starting Tatum', t => {
    const { file, write, build } = fixture(t);
    for (const target of ['../page.html', 'notes/../page.html', 'notes/page.html',
        'notes\\page.html', output + '.txt', file(output), null]) {
        write(list, JSON.stringify({ [source]: target }));
        const result = build();
        assert.notEqual(result.status, 0);
        assert.match(result.stderr, /must map to/);
        assert.equal(fs.existsSync(file('started')), false);
    }
    write(list, JSON.stringify({ [source]: output }));
    fs.symlinkSync(file('content'), file('notes'), 'junction');
    assert.match(build().stderr, /Refusing to render through link/);
    assert.equal(fs.existsSync(file('started')), false);
});

test('a single-page note is indexed without pagination', t => {
    const { file, build } = fixture(t);
    const result = build();
    assert.equal(result.status, 0, result.stderr);
    const index = JSON.parse(fs.readFileSync(file('structure.json'), 'utf8'));
    assert.equal(index[note].type, 'note');
    assert.equal(index[note].paginated, false);
    assert.deepEqual(index[note].children, [note + '/page.html']);
});

test('a multi-page note follows manifest order regardless of filename or render order', t => {
    const { file, write, build } = fixture(t);
    const secondSource = 'content' + note + '/appendix.md';
    const secondOutput = 'notes' + note + '/appendix.html';
    write(secondSource, '# Appendix');
    write(manifest, JSON.stringify({
        title: 'Revision', pages: [page, { title: 'Appendix', file: 'appendix.md' }]
    }));
    write(list, JSON.stringify({ [secondSource]: secondOutput, [source]: output }));
    const result = build([secondOutput, output]);
    assert.equal(result.status, 0, result.stderr);
    const index = JSON.parse(fs.readFileSync(file('structure.json'), 'utf8'));
    assert.equal(index[note].paginated, true);
    assert.deepEqual(index[note].children, [note + '/page.html', note + '/appendix.html']);
    assert.equal(index[note + '/appendix.html'].parent, note);
    assert.equal(index[note + '/appendix.html'].title, 'Appendix');
});

for (const [name, data, error] of [
    ['duplicate page', { pages: [page, page] }, /missing or duplicate source/],
    ['missing source', { pages: [{ ...page, file: 'missing.md' }] }, /missing or duplicate source/],
    ['empty pages', { pages: [] }, /non-empty pages array/],
    ['missing note title', { title: undefined }, /missing note title/],
    ['blank note title', { title: ' ' }, /missing note title/],
    ['missing page title', { pages: [{ file: page.file }] }, /expected a title/],
    ['blank page title', { pages: [{ ...page, title: ' ' }] }, /expected a title/]
]) {
    test(`build rejects ${name} before starting Tatum`, t => {
        const { file, write, build } = fixture(t);
        write(manifest, JSON.stringify({ title: 'Revision', pages: [page], ...data }));
        const result = build();
        assert.notEqual(result.status, 0);
        assert.match(result.stderr, error);
        assert.equal(fs.existsSync(file('started')), false);
    });
}

test('build rejects unlisted Markdown before starting Tatum', t => {
    const { file, write, build } = fixture(t);
    write('content' + note + '/extra.md', '# Extra');
    const result = build();
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Files missing from note manifests: .*extra\.md/);
    assert.equal(fs.existsSync(file('started')), false);
});

for (const [name, outputs, error] of [
    ['missing HTML', [], /missing or duplicate HTML .*page\.html/],
    ['unexpected HTML', [output, 'notes/extra.html'], /Files missing from note manifests: notes\/extra\.html/]
]) {
    test(`build rejects ${name} after rendering and leaves the index unpublished`, t => {
        const { file, build } = fixture(t);
        const result = build(outputs);
        assert.notEqual(result.status, 0);
        assert.match(result.stderr, error);
        assert.ok(fs.existsSync(file('started')));
        assert.equal(fs.existsSync(file('structure.json')), false);
    });
}
