# Agent instructions

## Tooling

- Prefer `mcp-cli` tools over shell commands whenever one exists for the task. For example, use `mcp-cli-build` instead of `npm run build`, `mcp-cli-typecheck` instead of `npm run typecheck`, `mcp-cli-serve` instead of `npm run serve`, and `mcp-cli-git-status` / `mcp-cli-git-commit` instead of `git status` / `git commit`.

## Mode-specific instructions

### Interactive mode

- If a task needs a command that `mcp-cli` doesn't provide, ask the user to add that tool to `mcp-cli` before falling back to the shell.
- When using `mcp-cli-serve`, please kill the repl when you're done.

### Cloud mode

- Please open a PR when you are done.
- Please include a screenshot of the new feature in the PR description.
