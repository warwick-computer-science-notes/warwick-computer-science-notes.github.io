# Warwick Revision Notes

Computer Science revision notes collab, organised by year and module. Visit the link in the repository's About section to browse the notes.

## Modules Covered

**Year 1**
* CS118 - Programming for Computer Scientists
* CS126 - Design of Information Structures
* CS130 - Mathematics for Computer Scientists I
* CS131 - Mathematics for Computer Scientists II
* CS132 - Computer Organisation & Architecture
* CS133 - Professional Skills
* CS140 - Computer Security
* CS141 - Functional Programming
* IB104 - Mathematical Programming I

**Year 2**
* CS241 - Operating Systems and Networks
* CS257 - Advanced Computer Architecture
* CS258 - Database Systems
* CS260 - Algorithms
* CS263 - Cyber Security
* CS275 - Probability & Statistics

## Contributing

### Notes and pagination

The library is organised as **year → module → note → page**. Every module
lists its notes, even when it has only one. The open-book icon identifies a
note. A single-page note opens directly in the reader. A multi-page note
opens a list of pages in reading order.

Each note has its own folder under `content/<year>/<module>/`. Keep the
Markdown files and one `note.json` together. For example, CS241 has one
note with two pages.

```text
content/year2/cs241/
└── revision-notes/
    ├── note.json
    ├── os.md
    └── networks.md
```

The [CS241 manifest](content/year2/cs241/revision-notes/note.json) sets the
name of the book and puts Operating Systems before Networks.

```json
{
    "title": "Revision Notes",
    "pages": [
        { "title": "Operating Systems", "file": "os.md" },
        { "title": "Networks", "file": "networks.md" }
    ]
}
```

- Use a non-empty title for the note and each page. Each `file` is a Markdown
  filename relative to the note folder. List every page exactly once.
- For a single page, use the same format with one entry, as in
  [CS118](content/year1/cs118/revision-notes/note.json).
- To add a separate set of notes to a module, create a sibling folder with
  its own manifest, as in [CS132](content/year1/cs132).
- To add a chapter to an existing note, add a Markdown file and insert its
  entry in `pages`. Reorder the array to change the page list, sidebar,
  header arrows and footer links. Filenames can stay the same.

### Adding or moving a page

1. Create or edit the Markdown and `note.json` together. Use H1 and H2 for
   headings that should appear in the reader sidebar. Keep image paths
   relative to the Markdown file, for example `../../../Images/diagram.png`.
2. Add each Markdown file to [the Tatum render list](.tatum/render-list.json).
   Replace the leading `content/` with `notes/` and the final `.md` with
   `.html`. Keep every directory, the filename stem and the letter case
   identical. Use forward slashes, including on Windows. This rule also
   applies to single-page notes. For example, CS241 uses these entries.

   ```json
   {
       "content/year2/cs241/revision-notes/os.md": "notes/year2/cs241/revision-notes/os.html",
       "content/year2/cs241/revision-notes/networks.md": "notes/year2/cs241/revision-notes/networks.html"
   }
   ```

3. When moving, renaming or deleting a page, update `note.json`, relative
   image links and both sides of the render-list entry. Update links to the page because
   moving or renaming it changes its URL.
4. [Rebuild the site](#rerendering-notes), run `npx serve -l 3000` and open
   [the local viewer](http://localhost:3000). Check the module's note count,
   titles, page order, images and maths. For multiple pages, try the sidebar
   and both sets of navigation controls. For a single page, check the reader
   opens without a page list or pagination controls.

Before running Tatum, the build checks the manifests and verifies that
every Markdown source maps to its matching HTML path under `notes/`.
After rendering, the index generator checks for missing and unexpected
HTML files before writing `structure.json`. If a page is missing or duplicated, compare its
filename, render-list mapping and actual output, including letter case.
Commit the sources, manifests and render list. The generated HTML and
`structure.json` are ignored by Git.

### Website viewer

The homepage, directories and reader share `index.html`, `style.css` and the router in `script.js`. Frontend modules in `scripts/` handle directory listings, the reader and the title animation. Their styles live in `styles/`, with the icons in `assets/`. The reader applies `styles/note.css` to the iframe for responsive layout. Tatum supplies the note colours and typography.

Use the existing `?note=` URLs when sharing a directory or note. The viewer accepts both Windows and Linux path separators. When adding frontend files, check the artifact assembly step in `.github/workflows/pages.yml` so the PR preview and deployed site include them.

### Rerendering Notes

Building requires [Tatum](https://github.com/BlueTot/tatum), Node.js and GNU Make. The GitHub Pages workflow uses Node.js 24.

Run `make test` from the repository root to run the regression tests with Node.js and GNU Make. CI runs these tests before installing Tatum and building the site.

From the repository root, rebuild the complete website with:

```bash
make clean && make build
```

**`make clean` deletes the entire `notes/` directory and `structure.json`.**
Keep only generated files in `notes/`. Cleanup works independently of the
render list, so it also removes output from renamed or deleted pages.

`make build` validates the inputs, renders the notes with the `.tatum/bluetot`
template and regenerates the navigation index. Cleaning first avoids
Tatum's overwrite prompts.

To preview the cleanup without deleting files, run

```bash
node scripts/clean-generated.js --dry-run
```

Without Make, the equivalent manual workflow is:

```bash
node scripts/clean-generated.js
node scripts/update-dir-structure.js --validate-only
tatum render-all --template .tatum/bluetot -p
node scripts/update-dir-structure.js
```

### GitHub Pages deployment

Generated pages in `notes/` and the generated `structure.json` are ignored by Git. A pull request targeting `main` runs `.github/workflows/pages.yml` to clean and build the site. The build result appears as the `build` check on the PR, and the `pr-site` artifact can be downloaded from the workflow run. PRs do not deploy. A push to `main` runs the same build and deploys the resulting site as a GitHub Pages artifact. The workflow can also be started manually from the repository's **Actions** tab.

In the GitHub repository settings, set **Pages > Build and deployment > Source** to **GitHub Actions**. Build and deployment results are shown in the repository's **Actions** tab. To require the build before merging, add the `build` job as a required status check in the protection rules for `main`.
