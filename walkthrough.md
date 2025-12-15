# Horizon Grove - Luxury Landing Page Walkthrough

## 🚀 Project Overview
A high-end, animated real estate landing page built with **React**, **Tailwind CSS**, **Framer Motion**, and **Lenis Scroll**.

## ✨ Features

### 1. Hero Section
- **Immersive Parallax**: Background mountain scape moves slower than foreground.
- **Custom Typography**: "HORIZON" with a custom architectural "Arch" for the "O".
- **Floating Elements**: "Space that inspires" text and scroll indicators.

### 2. "Space That Inspires" (Intro)
- **Scroll-Triggered Animations**: Text reveals and image scaling using `useScroll` + `useSpring` for buttery smooth physics.
- **Video Call-to-Action**: "Watch The Video" button with a glassmorphism effect and glow.
- **Visuals**: High-definition architectural shots integrating nature and concrete.

### 3. "Perks of Living" (Features)
- **Parallax List**: Feature list items move at different speeds.
- **Interactive Visuals**: Central circular image rotates and scales on scroll.

### 4. Gallery
- **Horizontal Scroll**: Pinned section that scrolls horizontally to showcase apartment types (Luxury Living, Master Suite, Terrace).
- **Hover Effects**: Grayscale to Color transition on hover.

### 5. Tech Stack
- **Framework**: Vite + React + TypeScript
- **Styling**: Tailwind CSS (Custom Fonts: `Syne` & `Inter`)
- **Animation**: Framer Motion (Spring physics, Scroll triggers)
- **Scrolling**: `@studio-freight/react-lenis` for inertial smooth scrolling.

## 🛠️ How to Run

1. **Install Dependencies** (if not done):
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## 📁 Project Structure
- `src/components/ui`: Core sections (Hero, IntroSection, Features, Gallery).
- `src/components/layout`: Wrapper components (Navbar, Footer, SmoothScroll).
- `src/assets`: All generated high-quality images.
