# Camões: A Epopeia dos Mares - Deployment Guide for EdgeOne Pages

This project has been built and is ready for deployment as a static site.

## Build Artifacts
The production-ready files are located in the `dist/public` directory.

## Deployment to EdgeOne Pages
1.  **Preparation**: Ensure you have the contents of the `dist/public` folder.
2.  **Upload**: Upload all files from `dist/public` to your EdgeOne Pages project.
3.  **Configuration**:
    *   **Framework**: Static Site / React (Vite)
    *   **Output Directory**: `dist/public` (if building on the platform) or simply upload the contents if manual.
    *   **Routing**: Since this is a Single Page Application (SPA), ensure your hosting provider redirects all requests to `index.html` to allow `wouter` to handle client-side routing.

## Project Summary
*   **Frontend**: React 18 + TypeScript + Vite
*   **Styling**: Tailwind CSS
*   **Game Logic**: Client-side state (Note: Database persistence requires a backend; for static deployment, progress is saved in the browser's session/local storage if implemented, or reset on refresh).

## Files to Upload:
- `index.html`
- `assets/` (containing CSS and JS bundles)
- Any other assets in the `public` directory.
