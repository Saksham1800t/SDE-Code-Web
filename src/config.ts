// Single place holding the repo slug — used only server-side (build time) to fetch
// releases from the GitHub API in src/lib/releases.ts. The repo itself is private;
// no page should ever link to it or otherwise expose it to visitors.
export const GITHUB_REPO = 'Saksham1800t/SDE-Code-App';
export const PRODUCT_NAME = 'SDE Code';
export const TAGLINE = 'The AI-first IDE.';

// Same backend the desktop app talks to (SDE-Code-Backend, see its own serverConfig.ts) — the
// suggestions form writes into the same MongoDB instance rather than standing up a second one.
export const BACKEND_URL = 'https://sde-code-backend.onrender.com';

// Shows this website in AR: an Android phone with Chrome opens the camera view, a computer gets a
// QR code to scan, and other phones are offered the ordinary site.
export const AR_URL = 'https://ar.sdeview.workers.dev/e/sde-code';
