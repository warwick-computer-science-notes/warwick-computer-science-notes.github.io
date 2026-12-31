const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const dryRun = process.argv.includes('--dry-run');

// Only the generated notes directory may be removed recursively.
for (const name of ['notes', 'structure.json']) {
    const target = path.join(repoRoot, name);
    if (dryRun) {
        console.log(`Would remove ${name === 'notes' ? 'notes/ (all contents)' : name}`);
        continue;
    }

    fs.rmSync(target, { recursive: name === 'notes', force: true });
    console.log(`Removed ${name}`);
}
