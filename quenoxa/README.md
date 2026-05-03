# QUENOXA — Build · Scale · Innovate

International web development company website built with Next.js 14, Tailwind CSS, Framer Motion, and TypeScript.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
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
# Clone the repo
git clone <your-repo-url>
cd quenoxa

# Install dependencies
npm install
# or
pnpm install

# Run development server
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Build for Production

```bash
npm run build
npm start
```

---

## File Structure

```
quenoxa/
├── app/
│   ├── layout.tsx          # Root layout: fonts, metadata, global styles
│   ├── page.tsx            # Main page (imports all sections)
│   └── globals.css         # CSS variables, keyframes, utility classes
│
├── components/
│   ├── Navbar.tsx          # Fixed nav with logo, links, mobile hamburger
│   ├── Hero.tsx            # Animated grid, logo, stats, CTA buttons
│   ├── Services.tsx        # 6 service cards with green reveal hover
│   ├── Portfolio.tsx       # 3 project cards with tech badge chips
│   ├── Internship.tsx      # 4-step process + 5 perk cards
│   ├── About.tsx           # Rotating ring, hex logo, brand values
│   ├── Contact.tsx         # Form with validation and success toast
│   └── Footer.tsx          # Logo, nav links, copyright
│
├── public/
│   └── logo.png            # ← DROP YOUR REAL LOGO HERE
│
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
└── README.md
```

---

## Adding Your Logo

1. Place your `logo.png` (or `.svg`) in `/public/logo.png`
2. In `Navbar.tsx`, replace the text-based logo with:
   ```tsx
   import Image from "next/image";
   // ...
   <Image src="/logo.png" alt="QUENOXA" width={140} height={36} />
   ```
3. Do the same in `Footer.tsx` if desired.

---

## Adding Portfolio Images

Place project screenshots in `/public/portfolio/`:
- `nexus-analytics.png`
- `aria-fashion-store.png`  
- `vault-document-manager.png`

Then in `Portfolio.tsx`, uncomment the `<Image>` tag inside each card and remove the placeholder div.

---

## Customizing Colors

All brand colors are defined as CSS variables in `app/globals.css`:

```css
:root {
  --green: #4cff4c;    /* Primary accent */
  --black: #080808;    /* Page background */
  --dark:  #0f0f0f;    /* Section alternate background */
  --card:  #141414;    /* Card background */
}
```

---

## Contact Form Backend

The contact form currently simulates an API call (1.2s delay). To wire it up to a real backend:

1. **Email service (Resend/SendGrid):**
   Create `app/api/contact/route.ts`:
   ```ts
   import { Resend } from 'resend';
   const resend = new Resend(process.env.RESEND_API_KEY);
   
   export async function POST(req: Request) {
     const { name, email, service, message } = await req.json();
     await resend.emails.send({ from: 'noreply@quenoxa.com', to: 'hello@quenoxa.com', subject: `New inquiry from ${name}`, text: message });
     return Response.json({ success: true });
   }
   ```

2. In `Contact.tsx`, replace the `setTimeout` with:
   ```ts
   const res = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(data), headers: { 'Content-Type': 'application/json' } });
   if (!res.ok) throw new Error('Failed');
   ```

---

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm ci && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## License

© 2025 QUENOXA. All rights reserved.
