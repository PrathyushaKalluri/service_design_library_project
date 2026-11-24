# Reimagining the Campus Learning Ecosystem — IIIT Hyderabad

A Claude Code-ready academic service design project, initialized 24 November 2026. All campus observations supplied by the team are provisional until checked. No field research has been performed in this starter kit.

## Setup on macOS / VS Code
1. Extract the ZIP into a local folder named `iiith-service-design`. Open that folder (not its parent) in VS Code. Open Terminal → New Terminal.
2. Check tools: `git --version`, `claude --version`, `code --version` (the latter optional). If Claude Code is not installed, use the official installation guide at https://code.claude.com/docs/en/quickstart ; follow its authentication prompts. Do not paste credentials into the repo.
3. Copy lecture PDFs to `sources/local/lectures/`, the legally obtained service design book PDF to `sources/local/book/`, and Behance/Canva exports to `sources/local/references/`. The supplied blueprint photo is already in the latter. Do not add student PII or raw interview material to Git. Use `research/private/` for restricted raw material, with consent and institutional storage rules.
4. Create the local repository from this folder:

```bash
 git init -b main
 git status --short --ignored
 git add .
 git diff --cached --stat
 git diff --cached --name-only
 git commit -m "Initialize IIITH service design research project"
```

Review staged files carefully; ignored sources, notes and any sensitive data must NOT be in the commit. If Git needs identity, set your own Git name/email. Create an empty **private** repository on GitHub (no auto README), then replace placeholders:

```bash
 git remote add origin https://github.com/YOUR-USERNAME/YOUR-PRIVATE-REPO.git
 git push -u origin main
```

Do not push if your course or ethics requirements prohibit it. Private repos still require access control; share only anonymized approved materials. To check ignored source directories: `git check-ignore sources/local/book/example.pdf research/private/example.txt`.

5. Start Claude Code in this folder: `claude`. It reads project instructions in `CLAUDE.md`; `/memory` (if supported by your version) helps inspect them. You do not need `/init` because this repository already has project instructions. Paste the bootstrap prompt in `prompts/BOOTSTRAP.md`.
6. Work stage by stage. For each new session, paste a relevant prompt from `prompts/SESSION-PLAYBOOK.md`. Use `git diff`, review changes, and commit a completed milestone yourself. Avoid auto-push or broad permissions.
7. VS Code Markdown preview: `Cmd+Shift+V` on macOS. Mermaid preview support varies; use a trusted Mermaid extension or local rendering tool; do not upload private diagrams to web tools. Export SVG/PDF locally for the poster after checking labels and readability.

## Folder responsibilities
| Path | Purpose |
|---|---|
| CLAUDE.md | Durable project operating instructions |
| project/ | Brief, full prompt, milestone plan, progress and decisions |
| sources/ | Source register, course requirements matrix and ignored local sources |
| research/ | Field strategy, question bank, instruments, private raw notes |
| evidence/ | Anonymized evidence register and traceability |
| methods/ | Detailed mapping, blueprint, redesign, poster instructions |
| deliverables/ | Actual evolving project outputs; starter templates only |
| prompts/ | Bootstrap and milestone session prompts |

## Current status
Stage 1 (source intake / framing) is not completed. The lecture PDFs and book have not been supplied; reference webpages could not be fully inspected. Start by adding materials and running bootstrap. Fieldwork and course approval are human responsibilities; Claude can prepare and synthesize but cannot replace real evidence.
