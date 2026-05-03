# QUENOXA — Build · Scale · Innovate

International web development company website built with Vite, React, Tailwind CSS, Framer Motion, and TypeScript.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Vite + React |
| Styling | Tailwind CSS + CSS Variables |
| Animations | Framer Motion |
| Forms | React Hook Form |
| Notifications | react-hot-toast |
| Fonts | Rajdhani + Exo 2 (Google Fonts) |
| Language | TypeScript |

---

## Quick Start

### Prerequisites
- Node.js 18.17+ 
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Build for Production

```bash
npm run build
npm run preview
```

---

## File Structure

```
QueNoxa-main/
├── src/                # React source code
│   ├── App.tsx         # Main application entry
│   └── main.tsx        # Vite entry point
├── components/         # UI components
├── public/             # Static assets
├── index.html          # Entry HTML
├── tailwind.config.ts
├── vite.config.ts
├── tsconfig.json
└── README.md
```

---

## Adding Your Logo

1. Place your `logo.png` (or `.svg`) in `/public/logo.png`
2. In `src/components/Navbar.tsx`, replace the text-based logo.

---

## Adding Portfolio Images

Place project screenshots in `/public/portfolio/`:
- `nexus-analytics.png`
- `aria-fashion-store.png`  
- `vault-document-manager.png`

---

## Customizing Colors

All brand colors are defined as CSS variables in `src/index.css`.

---

## License

© 2026 QUENOXA. All rights reserved.

