# Warwick Computer Science revision notes

## Site structure

- `index.html`, `style.css`, and `script.js` are the viewer entry points. Frontend modules live in `scripts/`, with additional styles in `styles/` and artwork in `assets/`. The viewer reads `structure.json` to build the navigation and opens rendered HTML from `notes/` in an iframe. Keep the Pages artifact assembly in sync with frontend dependencies.
- Use one folder per note in `content/<year>/<module>/<note>/`, including single-page notes. List each Markdown page once in the folder's `note.json` in reading order. In `.tatum/render-list.json`, change only the leading `content/` to `notes/` and the final `.md` to `.html`. Update links to moved pages. See [Notes and pagination](README.md#notes-and-pagination).
- Tatum renders the notes with the `.tatum/bluetot` template, and `scripts/update-dir-structure.js` generates the navigation index. Git ignores `notes/` and `structure.json`.

## Build and preview

Install Node.js, GNU Make, and [Tatum](https://github.com/BlueTot/tatum). From the repository root, run `make clean` followed by `make build`. Cleaning removes the entire `notes/` directory and `structure.json` and avoids Tatum's overwrite prompts. Once the build succeeds, start the local server with `npx serve -l 3000` and open `http://localhost:3000`.

See the [README](README.md#contributing) for the manual build steps and GitHub Pages setup.

## CI and deployment

The [GitHub Pages workflow](.github/workflows/pages.yml) runs `make test` before `make clean && make build`. Pull requests targeting `main` get the `build` check and a downloadable `pr-site` preview artifact. Pushes to `main` and manual runs build and deploy to GitHub Pages.

## Branches and commits

Name branches `<action>/<ticket-number>-<description>` and write commit subjects as `<action>: #<ticket number> <description>`. Use a Conventional Commits keyword such as `feat`, `fix`, `test`, `refactor`, `chore`, or `docs`. Take the ticket number from the branch name and keep the commit description short.

For example, on `docs/35-add-agents-md-documentation`, use `docs: #35 add AGENTS.md`.

## Code Review Rules

When Codex reviews a pull request, use the PR description and linked issue to establish the expected behavior. Review the full diff against the PR's target branch, then read the surrounding code and trace affected callers and outputs.

- Check for bugs introduced or exposed by the PR. Consider edge cases such as missing inputs, existing notes, path handling across Windows and Linux, and what happens if a build fails partway through.
- For changes to notes, templates, or rendering scripts, trace affected files from the Markdown source through `note.json` and `.tatum/render-list.json` to the generated HTML, `structure.json`, and the viewer. Check page order, broken links and missing navigation entries. For cleanup changes, verify that deletion stays within the documented scope.
- For workflow changes, check triggers, permissions, artifact contents, and when deployment runs. Confirm that PR builds still produce an artifact and that deployment remains gated to the intended events.
- Run checks that exercise the changed behavior when possible. For rendering or build changes, run a clean build and inspect affected output. For viewer changes, open the local preview and exercise the affected navigation. Report what you verified and any checks you could not run.
- Lead with actionable findings in severity order. Cite the changed file and line, describe the conditions that trigger the problem and its impact, and suggest a concrete fix. Flag a test gap when it leaves a specific regression at risk. If there are no findings, say so and mention any remaining verification gaps.
