// This script injects environment variables at build time
// Run during Netlify build via package.json build script
const fs = require('fs');

const PASSWORD = process.env.LEMNIWAVE_PASSWORD || 'LEMNIWAVE2026';
const API_KEY  = process.env.ANTHROPIC_API_KEY  || '';

let html = fs.readFileSync('index.html', 'utf8');

const inject = `<script>window.__ENV__ = { PASSWORD: "${PASSWORD}", API_KEY: "${API_KEY}" };</script>`;
html = html.replace('</head>', inject + '\n</head>');

fs.writeFileSync('index.html', html);
console.log('✓ Environment variables injected');
