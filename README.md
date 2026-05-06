# NexaFlow Agency — Digital Agency Landing Page

A premium, high-converting digital agency landing page built with **React (Vite)**, **Tailwind CSS**, and **Framer Motion**. Designed with a dark, tech-focused aesthetic featuring glassmorphism, gradient effects, scroll-triggered animations, and a fully responsive mobile-first layout.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 + Vite | UI framework + ultra-fast build tool |
| Tailwind CSS 3 | Utility-first styling |
| Framer Motion 11 | Smooth animations & transitions |
| Lucide React | Clean, consistent icon library |
| Google Fonts | Syne (display) + DM Sans (body) + JetBrains Mono |

---

## Features

### Sections Included
- **Sticky Navbar** — Logo, navigation links with active state indicator (pill animation), mobile hamburger menu, CTA buttons
- **Hero** — Animated headline, gradient text, floating orbs, trust badges, stats bar, dual CTA buttons
- **Services** — 6 service cards (Web Dev, SEO, Ads, Content, Social Media, Video) with icon, features list, hover effects
- **Portfolio / Case Studies** — 3 project cards with images, metrics, tags, and category badges
- **Why Choose Us** — Skill bars animation, 6 benefit cards with icons and stats
- **Stats Counter** — Animated number counters triggered on scroll (250+ Clients, 1200+ Projects, 3.8x ROI, 98% Retention)
- **Pricing Tiers** — 3 plans (Starter, Growth, Enterprise) with feature lists and highlighted recommended plan
- **Process / Workflow** — 4-step process with connected timeline layout
- **Testimonials** — Auto-rotating carousel with manual controls, author avatars, star ratings
- **Contact Form** — Full-featured form with validation, service selector chips, budget dropdown, success state animation
- **CTA Banner** — Full-width gradient conversion banner with urgency copy
- **Footer** — Columns of links, social icons, newsletter subscription, copyright

### UI/UX Features
- Dark theme with teal/brand gradient accents
- Glassmorphism cards with backdrop-blur
- Animated gradient background orbs
- Grid pattern backgrounds
- Scroll-triggered reveal animations (stagger, fade-up, slide-in)
- Counter animation on scroll into view
- Framer Motion layout animations for nav active pill
- Smooth scroll navigation
- Mobile-first responsive design (320px → 1920px+)
- Custom scrollbar styling
- Text selection color branding
- Loading/submitting state animations

### SEO Features
- Semantic HTML5 (header, main, section, footer, article)
- Full meta tags (description, keywords, OG, Twitter Card)
- Google Fonts preconnect optimization
- alt attributes on all images
- Proper heading hierarchy (h1 → h2 → h3)
- Accessible button labels

---

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm 9+ or yarn 1.22+

### Installation

```bash
# 1. Clone or unzip the project
cd agency-landing

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
```

Output goes to the `/dist` folder. Ready to deploy to Vercel, Netlify, Cloudflare Pages, or any static host.

### Preview Production Build

```bash
npm run preview
```

---

## Project Structure

```
agency-landing/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         # Sticky navigation with mobile menu
│   │   ├── Hero.jsx           # Hero section with animations
│   │   ├── Services.jsx       # Services grid with cards
│   │   ├── Portfolio.jsx      # Case studies with metrics
│   │   ├── WhyUs.jsx          # Why Choose Us + skill bars
│   │   ├── Stats.jsx          # Animated counter section
│   │   ├── Pricing.jsx        # Pricing tiers
│   │   ├── Process.jsx        # 4-step workflow
│   │   ├── Testimonials.jsx   # Auto-rotating carousel
│   │   ├── Contact.jsx        # Lead capture form
│   │   ├── CTABanner.jsx      # Conversion banner
│   │   └── Footer.jsx         # Footer with newsletter
│   ├── data/
│   │   └── index.js           # All static demo data
│   ├── hooks/
│   │   ├── useScrollAnimation.js  # Framer Motion variants & helpers
│   │   └── useCounter.js          # Intersection Observer counter
│   ├── App.jsx                # Root component
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles + Tailwind directives
├── index.html                 # HTML shell with meta tags
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
└── README.md
```

---

## Customization

### Changing Brand Colors
Edit `tailwind.config.js` — the `brand` color palette uses teal by default. Change to any Tailwind color family.

### Updating Content
All demo data lives in `src/data/index.js`. Edit:
- `services` — service cards
- `portfolio` — case study cards
- `whyUs` — benefit cards
- `pricing` — pricing tiers
- `process` — workflow steps
- `testimonials` — client testimonials
- `stats` — counter values
- `navLinks` — navigation items

### Fonts
Fonts are loaded from Google Fonts in `index.html`. Change the `fontFamily` in `tailwind.config.js` to use different fonts.

---

## Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Drag & drop /dist folder to Netlify dashboard
```

### Cloudflare Pages
Connect your GitHub repo and set:
- Build command: `npm run build`
- Output directory: `dist`

---

## License

MIT — free to use for personal and commercial projects.

---

Built with by NexaFlow Agency Team
