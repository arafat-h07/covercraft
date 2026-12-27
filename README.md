# CoverCraft

Assignment and lab report cover page generator. Runs entirely in the browser.

## Run locally
    npm install
    npm run dev

## Production build
    npm run build      # output in dist/
    npm run preview

## Deploy on Vercel (free Hobby plan)
1. Create a GitHub repository and push this folder (node_modules is ignored).
2. On vercel.com, choose Add New > Project and import the repository.
3. Keep the detected Vite settings (build `npm run build`, output `dist`) and deploy.

## Limits
- PDF pages are 300 DPI images, so text is not selectable.
