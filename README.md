# Proxify.io Landing Page Clone

A responsive landing page clone of [Proxify.io](https://proxify.io/) — a platform for hiring top vetted remote developers. Built as a frontend assignment to replicate the layout, structure, and responsiveness of the original website.

---

## 🚀 Live Preview

> Deploy via Vercel / Netlify after cloning (see below)

---

## 📦 Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework (functional components only) |
| Vite 7 | Build tool & dev server |
| Tailwind CSS 4 | Utility-first styling & responsiveness |
| @iconify/react | Icon library |

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js >= 18
- npm >= 9

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/your-username/proxify-landing-page.git

# 2. Navigate into the project
cd proxify-landing-clone

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Folder Structure

```
src/
├── assets/                   # Static assets (logo, images)
│   ├── logo.svg
│   ├── globe-people.webp
│   └── step-1.webp, step-2.webp, step-3.webp
├── components/
│   ├── Navbar/               # Sticky navbar with dropdowns & mobile menu
│   │   ├── Navbar.jsx
│   │   ├── DropdownMenu.jsx
│   │   ├── MobileMenu.jsx
│   │   ├── LanguageSwitcher.jsx
│   │   ├── navData.js
│   │   └── index.js
│   ├── Hero/                 # Hero section with developer card slider
│   ├── TrustedBy/            # Infinite logo marquee
│   ├── SecurityCompliance/   # Security badges section
│   ├── ProxifyWay/           # Animated feature section
│   ├── StackSelector/        # Sticky floating stack selector bar
│   ├── HowItWorks/           # 3-step process section
│   ├── Testimonials/         # Video testimonial with modal
│   ├── DreamTeam/            # Team cards section
│   ├── CompanyNumbers/       # Stats grid
│   ├── Review/               # Client reviews grid + expert articles carousel
│   ├── CollapsableDevs/      # Category tabs with developer cards
│   ├── BuildersFeaturedList/ # Podcast episodes carousel
│   ├── BannerSlider/         # Feature banner with image carousel
│   ├── FAQ/                  # Accordion FAQ section
│   ├── HiringBanner/         # CTA banner with globe image
│   └── footer/               # Footer with nav links & language switcher
├── App.jsx
├── main.jsx
└── index.css
```

---

## 📐 Sections Implemented

| Section | Description |
|---|---|
| Navbar | Sticky, scroll-aware with mega dropdowns and mobile hamburger menu |
| Hero | H1, CTAs, Trustpilot badge, ISO badge, developer card slider, stats |
| TrustedBy | Infinite auto-scrolling company logo marquee |
| Security & Compliance | ISO / compliance badges with dividers |
| The Proxify Way | Hover-animated feature cards (sticky on mobile) |
| Stack Selector | Floating pill bar — appears after scrolling past ProxifyWay, disappears after FAQ |
| How It Works | 3-step process with animated CTA arrow |
| Testimonials | Customer video testimonial with modal popup |
| Dream Team | Team member cards with CTA |
| Company Numbers | Stats grid with gradient icons |
| Reviews | Sticky two-column client review cards grid + expert articles horizontal carousel |
| Collapsable Devs | Tabbed categories with accordion + developer card slider |
| Builders Podcast | Horizontal episode carousel with progress bar |
| Banner Slider | 2-slide image carousel with dotted background |
| FAQ | Two-column accordion with smooth expand/collapse |
| Hiring Banner | Dark CTA card with globe illustration |
| Footer | Nav columns, social icons, language switcher, legal links |

---

## 📱 Responsive Breakpoints

| Breakpoint | Width |
|---|---|
| Mobile | < 768px |
| Tablet | 768px – 1024px |
| Desktop | > 1024px |
| Wide | > 1280px |

All sections are fully responsive using Tailwind CSS utility classes (`sm:`, `md:`, `lg:`, `xl:`, `2xl:`).

---

## ⚙️ Assumptions Made

- **Images** — Developer profile photos and podcast episode images are loaded from Proxify's public Cloudinary CDN. Logo and step images are stored locally in `src/assets/`.
- **Missing images (Reviews section)** — Several reviewer avatar images from the original Proxify website could not be downloaded as they are not publicly accessible via direct URL. Affected reviewers: *Christian Elfving Hauan*, *Patrick in de Maur*, *Kris Huybs*, and *David Adewunmi*. These fall back to auto-generated initials placeholder avatars. In a production build these would be replaced with the actual images once access is available.
- **Links** — All navigation links use the original Proxify URL paths (e.g. `/hiring`, `/pricing`). Since this is a single-page clone, links do not navigate to actual pages.
- **Trustpilot widget** — The official Trustpilot iframe widget is replaced with the official Trustpilot SVG wordmark + rating text, since the widget requires a registered business account.
- **Video testimonial** — The testimonial section uses the original Cloudinary-hosted video URL. Playback requires an internet connection.
- **Language switcher** — Clicking a language option refreshes to the selected path but does not actually translate the page (static clone).
- **Stack Selector visibility** — The floating bar becomes visible after the "Proxify Way" section is fully scrolled past and disappears once the FAQ section is fully scrolled past.
- **No backend** — This is a purely static frontend clone with no API calls, forms submission, or authentication.

---

## 🎨 Design Tokens

| Token | Value |
|---|---|
| Brand Dark | `#0f1623` |
| Purple Accent | `#c4b5fd` |
| Purple Dark | `#472ce8` |
| Green Accent | `#39d87d` |
| Font | System sans-serif (matching Proxify's stack) |

---

## 📌 Notes

- Built with **functional components only** — no class-based components
- No jQuery used anywhere
- Component structure is modular and reusable
- Tailwind CSS used exclusively for styling — no custom CSS files except `index.css` for base resets

---


Nidhi Mishra 
Frontend Developer