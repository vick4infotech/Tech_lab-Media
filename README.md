# Tech Lab Media

Production-ready React/Vite project for Tech Lab Media.

## Run locally

```bash
npm install
npm run dev
```

If you previously attempted installation and saw an `EPERM` cleanup warning on Windows, close VS Code/terminals using the folder, delete `node_modules`, then run `npm install` again.

This project includes a local `.npmrc` that forces npm to use the public npm registry:

```ini
registry=https://registry.npmjs.org/
```

That prevents package downloads from resolving to private/internal registry URLs.
