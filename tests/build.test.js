const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const source = 'content/year1/cs118/revision/page.md';
const output = 'notes/year1/cs118/revision/page.html';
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
    write('content/year1/cs118/revision/note.json', JSON.stringify({
        title: 'Revision', pages: [{ title: 'Page', file: 'page.md' }]
    }));
    write(list, JSON.stringify({ [source]: output }));
    function run(...args) {
        const result = spawnSync('make', args, { cwd: root, encoding: 'utf8' });
        if (result.error) throw result.error;
        return result;
    }
    return { file, write, run };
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
    const { file, write, run } = fixture(t);
    write('renderer.js', "require('fs').writeFileSync('started', 'yes')");
    for (const target of ['../page.html', 'notes/../page.html', 'notes/page.html',
        'notes\\page.html', output + '.txt', file(output), null]) {
        write(list, JSON.stringify({ [source]: target }));
        const result = run('build', 'TATUM=node renderer.js');
        assert.notEqual(result.status, 0);
        assert.match(result.stderr, /must map to/);
        assert.equal(fs.existsSync(file('started')), false);
    }
    write(list, JSON.stringify({ [source]: output }));
    fs.symlinkSync(file('content'), file('notes'), 'junction');
    assert.match(run('build', 'TATUM=node renderer.js').stderr, /Refusing to render through link/);
    assert.equal(fs.existsSync(file('started')), false);
});
