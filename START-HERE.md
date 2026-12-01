# Start here

1. Move this `project-pane` folder to where you keep projects, e.g. `~/Developer/Projects/`.
2. In a terminal:
   ```bash
   cd ~/Developer/Projects/project-pane
   git init
   git add . && git commit -m "docs: add project context and documentation kit"
   claude
   ```
   (Or open the folder in the Claude Code desktop/VS Code extension.)
3. Claude Code reads `CLAUDE.md` automatically. Paste this as your first message:

> Read CLAUDE.md and docs/README.md. We're starting the "Scaffold monorepo" step from the
> status list. First explain the plan and the purpose of each tool/config file (pnpm
> workspaces, Turborepo, tsconfig strict, ESLint/Prettier, CI). Then let's build it step by
> step — pause after each step so I can ask questions.

You can delete this file once you're set up.
