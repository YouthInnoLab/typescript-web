# Smart School Assistant - TypeScript Web App

This project is the React + TypeScript web version of Smart School Assistant. It runs locally with Vite and currently uses mock school data for calendar events, assignments, peer availability, and notification preferences.

## What You Can Test

- Student dashboard summary
- Calendar timeline
- Assignment priority list
- Assistant command box
- Peer meeting draft creation
- Notification preference toggles

## Windows Prerequisites

Install these before testing locally:

- Node.js 24 or newer
- npm 11 or newer
- PowerShell 7 or Windows PowerShell

Check your versions:

```powershell
node --version
npm --version
```

## First-Time Setup

From PowerShell:

```powershell
cd C:\temp\AI\techcamp\2026summer\SmartSchoolAssistant\codex\typescript-web
npm install
```

## Run Locally

```powershell
cd C:\temp\AI\techcamp\2026summer\SmartSchoolAssistant\codex\typescript-web
npm run dev
```

Vite will print a local URL, usually:

```text
http://localhost:5173
```

Open that URL in a browser. If port `5173` is already busy, Vite may choose another port. Use the URL printed in the terminal.

## Run On A Specific Port

```powershell
npm run dev -- --host 127.0.0.1 --port 5173
```

Then open:

```text
http://127.0.0.1:5173
```

## Build Test

Run this before sharing or deploying changes:

```powershell
npm run build
```

A successful build writes production files to:

```text
C:\temp\AI\techcamp\2026summer\SmartSchoolAssistant\codex\typescript-web\dist
```

## Preview The Production Build

After `npm run build`:

```powershell
npm run preview
```

Open the preview URL printed by Vite.

## Troubleshooting On Windows

If `npm` is not recognized, reinstall Node.js and make sure it is added to PATH.

If the browser cannot connect, check whether the dev server is still running and confirm the port printed in the terminal.

If a port is busy, run with a different port:

```powershell
npm run dev -- --host 127.0.0.1 --port 5174
```

If dependencies seem stale, reinstall them:

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
```

Only use the cleanup commands above from this `typescript-web` directory.
