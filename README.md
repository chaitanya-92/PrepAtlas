# PrepAtlas — Mission JBIMS

One React + Vite application for the browser and the Tauri desktop shell. Both use the same source, lessons, question banks, scoring, planner, revision and analytics. Do not duplicate or regenerate content for the web edition.

## Web development

```sh
npm install
npm run dev
```

Open the URL printed by Vite. To create and inspect a production build:

```sh
npm run test
npm run build
npm run preview
```

Vercel builds `dist` from the repository root using `vercel.json`. Test a preview before merging to main. Desktop packaging remains `npm run desktop:build`.

## Transfer your existing study profile

1. In the desktop app, pause the timer and finish or discard active sessions.
2. Open Settings, select the intended profile and export a profile backup.
3. Open the browser edition, select the matching profile, import the backup and review the restore preview before confirming.
4. Repeat for other profiles as needed. Keep the original backup separately.

The app stores progress in local browser/webview storage, isolated by origin and profile. Desktop and browser do not automatically share progress, and different browsers or preview URLs have separate storage. Use a single tab per profile to avoid conflicting edits. Backups replace the selected profile rather than merging it; active session checkpoints are excluded. Backups are unencrypted. No server-side account system or automatic cloud synchronization is provided by this web build.

Only publish content that you are permitted to distribute. Keep personal backups and unreleased benchmark papers out of the repository and deployment artifacts.
