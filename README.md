<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/GSAP-3-88CE02?style=for-the-badge&logo=greensock&logoColor=white" />
</p>

# 🚀 Reetesh More — Portfolio Website

A modern, animation-rich **personal portfolio** built to make a bold first impression. Featuring immersive 3D tilt effects, scroll-triggered typography animations, and a cinematic video section — all wrapped in a sleek, minimal design.

---

## ✨ Features

| Feature | Description |
|---|---|
| **3D Tilt Hero** | Mouse-tracking tilt effect powered by GSAP for an interactive landing experience |
| **Scroll Animations** | Text reveals with `ScrollTrigger` — content unfolds as you scroll |
| **Cinematic Video Section** | Looping background video with bold overlay text |
| **Rotating Social Icons** | Infinitely spinning GitHub & LinkedIn icons with GSAP |
| **Tech Stack Showcase** | Visual icon gallery highlighting skills & technologies |
| **Responsive Design** | Fluid typography (`vw` units) and Tailwind utilities ensure it looks great on all screens |

---

## 🛠️ Tech Stack

- **Framework** — [React 19](https://react.dev/) with functional components & hooks
- **Bundler** — [Vite 6](https://vite.dev/) for blazing-fast HMR & builds
- **Styling** — [Tailwind CSS 4](https://tailwindcss.com/) (integrated via `@tailwindcss/vite`)
- **Animations** — [GSAP 3](https://gsap.com/) + `ScrollTrigger` + `@gsap/react`
- **Icons** — [React Icons](https://react-icons.github.io/react-icons/) (`ImGithub`, `FaLinkedinIn`, `CgMenuGridO`)

---

## 📁 Project Structure

```
portfolio-website/
├── public/                  # Static assets
├── src/
│   ├── assets/              # Images, fonts, video
│   │   ├── Photo.jpg        # Profile photo
│   │   └── file.mp4         # Background video
│   ├── components/
│   │   ├── Header.jsx       # Fixed navbar with "Hire Me" CTA
│   │   ├── Tilttext.jsx     # 3D tilt text on the hero
│   │   └── Page1Bottom.jsx  # Social icons + tagline
│   ├── pages/
│   │   ├── Page1.jsx        # Hero — 3D tilt card
│   │   ├── Page2.jsx        # Scroll typography + tech icons
│   │   ├── Page3.jsx        # "What I Do" section
│   │   ├── Page4.jsx        # "Helping Clients" scroll text
│   │   └── Page5.jsx        # About Me — video background
│   ├── App.jsx              # Root layout
│   ├── main.jsx             # React entry point
│   └── style.css            # Global styles
├── index.html               # HTML shell
├── vite.config.js           # Vite configuration
├── eslint.config.js         # ESLint rules
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/RvM07/portfolio-website.git
cd portfolio-website

# Install dependencies
npm install
```

### Development

```bash
# Start the dev server with hot-reload
npm run dev
```

The app will be available at **`http://localhost:5173`**.

### Production Build

```bash
# Build for production
npm run build

# Preview the production build
npm run preview
```

---

## 📸 Sections Overview

| # | Section | Highlight |
|---|---------|-----------|
| 1 | **Hero** | Full-screen dark card with 3D mouse-tilt effect & animated social icons |
| 2 | **Philosophy** | "Impactful Design Is the Design that Works" — scroll-scrubbed text reveal |
| 3 | **What I Do** | Bold orange headline over a dark cinematic panel |
| 4 | **Mission** | "Helping My Clients To Achieve Their Dreams" — scroll-triggered reveal |
| 5 | **About Me** | Looping background video with overlay title |

---

## 🔗 Connect

<p align="center">
  <a href="https://github.com/RvM07"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" /></a>
  <a href="https://www.linkedin.com/in/reetesh-more07/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" /></a>
</p>

---

<p align="center">
  Designed & Developed with ❤️ by <strong>Reetesh More</strong>
</p>
