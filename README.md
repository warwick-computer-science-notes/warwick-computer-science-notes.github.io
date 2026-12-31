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

### Website viewer

The homepage, directories and reader share `index.html`, `style.css` and the router in `script.js`. Frontend modules in `scripts/` handle directory listings, the reader and the title animation. Their styles live in `styles/`, with the book icon in `assets/`. The reader applies `styles/note.css` to the iframe for responsive layout. Tatum supplies the note colours and typography.

Use the existing `?note=` URLs when sharing a directory or note. The viewer accepts both Windows and Linux path separators. When adding frontend files, check the artifact assembly step in `.github/workflows/pages.yml` so the PR preview and deployed site include them.

### Rerendering Notes

Markdown note files are located in the `content/` directory, separated by year and module. The rendered HTML notes are located in the `notes/` directory. Building requires [Tatum](https://github.com/BlueTot/tatum), Node.js, and GNU Make.

From the repository root, rebuild the complete website with:

```bash
make clean && make build
```

`make clean` removes the generated HTML files listed in `.tatum/render-list.json` and the generated `structure.json`. `make build` then renders all notes with the `.tatum/bluetot` template and regenerates the directory structure. Cleaning first prevents Tatum from prompting before overwriting each existing page.

To remove the generated files without rebuilding them, run:

```bash
make clean
```

The cleanup script validates that every render target is an HTML file under `notes/`; it does not delete unlisted files. To inspect what it would remove without changing anything, run:

```bash
node scripts/clean-generated.js --dry-run
```

Without Make, the equivalent manual workflow is:

```bash
node scripts/clean-generated.js
tatum render-all --template .tatum/bluetot -p
node scripts/update-dir-structure.js
```

### GitHub Pages deployment

Generated pages in `notes/` and the generated `structure.json` are ignored by Git. A pull request targeting `main` runs `.github/workflows/pages.yml` to clean and build the site. The build result appears as the `build` check on the PR, and the `pr-site` artifact can be downloaded from the workflow run. PRs do not deploy. A push to `main` runs the same build and deploys the resulting site as a GitHub Pages artifact. The workflow can also be started manually from the repository's **Actions** tab.

In the GitHub repository settings, set **Pages > Build and deployment > Source** to **GitHub Actions**. Build and deployment results are shown in the repository's **Actions** tab. To require the build before merging, add the `build` job as a required status check in the protection rules for `main`.

### Adding a markdown file

To render a new markdown file, add a line to `.tatum/render-list.json` in the format `"<markdown path>": "<html path>`. For example:

```json
"content/year2/cs275/notes.md": "notes/year2/cs275/cs275-revision-notes.html"
```

### Note folders in CS118 and CS132

These two modules use one folder per note, even for a single page. Each folder
contains its Markdown files and a `note.json` manifest. For example,
[CS118 Revision Notes](content/year1/cs118/revision-notes/note.json) uses

```json
{
    "title": "Revision Notes",
    "pages": [
        { "title": "Revision Notes", "file": "revision-notes.md" }
    ]
}
```

The viewer shows each note as an open book and uses the array order for its
pages. Modules always list their notes, even when there is only one.
Selecting a single-page note opens the reader directly. See
[CS132 Fast Notes](content/year1/cs132/fast-notes/note.json) for a multi-page example.

When migrating a module, move all of its notes together and update relative
image paths. Update the source keys in `.tatum/render-list.json` and keep the
existing HTML paths within the module so bookmarks still work. Each rendered
page must belong to exactly one note. Other modules still use the format below.

### Paginated modules

Run `make clean`, then `make build`, then `node scripts/update-dir-structure.js --demo`.
Start the preview server and open [Year 1 / Sample](http://localhost:3000/?note=/year1/sample).
Run `node scripts/update-dir-structure.js` again to hide the sample from navigation.
The normal build still renders its HTML.

To paginate a module, give each topic its own Markdown file and render-list entry.
Add a [pages.json](content/year1/sample/pages.json) array in the same directory.
Each entry needs a `title` and a local Markdown filename in `file`. List every rendered
page in the folder exactly once. Array order controls the module listing and the Back and Next
links. Back is omitted on the first page and Next on the last. Folders without a manifest retain
their existing sorting and have no pagination.

#### Migration plan

1. Pilot CS131. Start with Number Systems, Linear Algebra and Matrices, Sequences and
   Series, and Calculus. Split long topics further at subsection boundaries, for
   example vectors and bases (2.1-2.4), matrix operations (2.5-2.8), and linear
   transformations and eigenvalues (2.9-2.11).
2. Keep the existing HTML URL for the opening page. Preserve the original wording,
   numbering, examples, proofs and equations. Promote topic and subsection headings
   to H1 and H2 for the reader. Keep each proof, list and maths block together.
3. Compare the concatenated sources in manifest order with the original, allowing
   only heading depth and boundary whitespace changes. Check links, images and
   anchors across splits. Remove obsolete generated files before changing mappings.
4. Clean-build and test direct links, the section list, Next and browser Back on
   desktop and mobile. Compare initial HTML size and load time with the original.
   Repeat module by module. Keep independent sets of notes in separate folders
   when they need different reading orders.
