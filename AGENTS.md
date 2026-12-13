# Warwick Computer Science revision notes

## Site structure

- `index.html`, `style.css`, and `script.js` make up the static GitHub Pages viewer. The viewer reads `structure.json` to build the navigation and opens rendered HTML from `notes/` in an iframe.
- Edit Markdown in `content/<year>/<module>/`. When adding a note, map its source to an HTML path under `notes/` in `.tatum/render-list.json`.
- Tatum renders the notes with the `.tatum/bluetot` template, and `scripts/update-dir-structure.js` generates the navigation index. Git ignores `notes/` and `structure.json`.

## Build and preview

Install Node.js, GNU Make, and [Tatum](https://github.com/BlueTot/tatum). From the repository root, run `make clean` followed by `make build`. Cleaning first avoids Tatum's overwrite prompts. Once the build succeeds, start the local server with `npx serve -l 3000` and open `http://localhost:3000`.

See the [README](README.md#contributing) for the manual build steps and GitHub Pages setup.

## CI and deployment

The [GitHub Pages workflow](.github/workflows/pages.yml) runs `make clean && make build`. Pull requests targeting `main` get the `build` check and a downloadable `pr-site` preview artifact. Pushes to `main` and manual runs build and deploy to GitHub Pages.

## Branches and commits

Name branches `<action>/<ticket-number>-<description>` and write commit subjects as `<action>: #<ticket number> <description>`. Use a Conventional Commits keyword such as `feat`, `fix`, `test`, `refactor`, `chore`, or `docs`. Take the ticket number from the branch name and keep the commit description short.

For example, on `docs/35-add-agents-md-documentation`, use `docs: #35 add AGENTS.md`.
