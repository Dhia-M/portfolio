# Animated Portfolio Website

Modern, highly interactive professional portfolio for an IT Networking student with expertise in Web Development, Networking, Cybersecurity, and CTFs.

## Features

- 🎨 **Modern Dark UI** with neon gradient accents
- ✨ **Smooth Animations** using Framer Motion
- 🌌 **Particle Background** with interactive effects
- 📱 **Fully Responsive** design (mobile, tablet, desktop)
- 🔮 **Glassmorphism** effects throughout
- 🎯 **Scroll-based** animations and parallax
- 📧 **Contact Form** with validation
- 🚀 **Optimized Performance**

## Tech Stack

- **Frontend:** React 18
- **Build Tool:** Vite
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Styling:** Vanilla CSS with CSS Variables

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5173` to view the portfolio.

### Production Build

```bash
npm run build
npm run preview
```

## Customization

### Personal Information

Update the following files with your personal information:

- **Hero Section:** `src/sections/Hero.jsx` - Update name and title
- **About Section:** `src/sections/About.jsx` - Update bio and stats
- **Projects:** `src/data/projects.js` - Add your projects
- **CTF Data:** `src/data/ctf.js` - Add your CTF writeups and challenges
- **Certificates:** `src/data/certificates.js` - Add your certifications
- **Contact:** `src/sections/Contact.jsx` - Update email and social links

### Design Customization

Modify the color scheme and design tokens in `src/styles/index.css`:

```css
:root {
  --color-neon-cyan: #00ffff;
  --color-neon-magenta: #ff00ff;
  --color-neon-purple: #a855f7;
  /* ... more variables */
}
```

## Structure

```
src/
├── components/          # Reusable components
│   ├── ParticleBackground.jsx
│   ├── GlassCard.jsx
│   ├── AnimatedText.jsx
│   └── ScrollProgress.jsx
├── sections/            # Main sections
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Timeline.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── CTF.jsx
│   ├── Certificates.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── data/               # Data files
│   ├── projects.js
│   ├── ctf.js
│   └── certificates.js
├── styles/             # Global styles
│   └── index.css
├── App.jsx             # Main app component
└── main.jsx            # Entry point
```

## License

© 2025 Ahmed Dhia Mankai. All rights reserved.
