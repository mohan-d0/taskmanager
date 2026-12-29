# TaskBuddy — React Task Management App

Built with React and Vite following the TaskBuddy tutorial structure:
- Add tasks with priority (`High`, `Medium`, `Low`) and category (`General`, `Work`, `Personal`)
- Toggle `Complete` / `Undo` with strike-through styling
- Delete individual tasks or clear all tasks
- Live completion counter and progress bar
- Automatic persistence in browser `localStorage` under the `tasks` key

## Run Locally
```bash
npm install
npm run dev
```

## Dependency audit

`npm audit` reports one critical Vite advisory and one moderate advisory in its
transitive `esbuild` dependency. Both are development tooling; `npm audit
--omit=dev` reports no production dependency vulnerabilities. The critical
advisory affects network-exposed Vite development servers, so keep the dev
server bound to localhost and do not expose it to untrusted networks.

The available automatic fix requires a breaking Vite major upgrade, so it was
not applied without testing that upgrade separately.