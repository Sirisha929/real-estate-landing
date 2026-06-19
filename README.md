# Lumina Realty – Real Estate Landing Page

A modern, luxury real estate landing page built with **React 18** + **Tailwind CSS 3**.

---

## 🗂 Folder Structure

```
real-estate-landing/
├── public/
│   └── index.html               # HTML shell (loads Google Fonts)
├── src/
│   ├── App.js                   # Root component – assembles all sections
│   ├── index.js                 # ReactDOM entry point
│   ├── index.css                # Tailwind directives + base styles
│   │
│   ├── data/
│   │   └── properties.js        # Mock data: properties, stats, testimonials
│   │
│   ├── hooks/
│   │   └── useScrolled.js       # Custom hook – detects scroll for sticky nav
│   │
│   └── components/
│       ├── layout/
│       │   ├── Navbar.jsx        # Sticky nav with transparent→white on scroll
│       │   └── Footer.jsx        # Site footer with links and contact info
│       │
│       ├── sections/
│       │   ├── Hero.jsx          # Full-screen hero with search bar + tabs
│       │   ├── Stats.jsx         # Key numbers strip (dark background)
│       │   ├── FeaturedProperties.jsx  # 4-column property card grid
│       │   ├── WhyUs.jsx         # Split layout: image + feature highlights
│       │   ├── Testimonials.jsx  # Client testimonials on dark background
│       │   └── Contact.jsx       # Enquiry form with success state
│       │
│       └── ui/
│           └── PropertyCard.jsx  # Reusable card: image, price, bed/bath/sqft
│
├── tailwind.config.js            # Custom brand colors + fonts
├── postcss.config.js             # PostCSS setup for Tailwind
└── package.json                  # Dependencies + scripts
```

---

## ⚡ Setup (in VS Code)

### 1. Open the project
```
File → Open Folder → select `real-estate-landing`
```

### 2. Open the integrated terminal
```
Ctrl + ` (backtick)
```

### 3. Install dependencies
```bash
npm install
```

### 4. Start the dev server
```bash
npm start
```

The app opens at **http://localhost:3000** automatically.

---

## 🎨 Customising

| What to change        | Where to change it                        |
|-----------------------|-------------------------------------------|
| Properties / data     | `src/data/properties.js`                  |
| Brand colors          | `tailwind.config.js` → `colors.brand`     |
| Google Font           | `public/index.html` → `<link>` tag        |
| Hero background photo | `src/components/sections/Hero.jsx`        |
| Nav links             | `src/components/layout/Navbar.jsx`        |
| Add a new section     | Create in `src/components/sections/`, import in `App.js` |

---

## 📦 Tech Stack

- **React 18** – UI framework  
- **Tailwind CSS 3** – Utility-first styling  
- **lucide-react** – Icon set  
- **Google Fonts** – Playfair Display (display) + Inter (body)
