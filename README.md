# 🌿 VERDANT 
**Immersive Botanical Sanctuary & Digital Herbarium**

![Verdant Hero](https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=1200)

## 📖 Overview

**Verdant** is a premium, high-performance web application designed for a fictional 200-acre botanical sanctuary. It acts as the digital twin to the physical sanctuary, offering an immersive digital herbarium, interactive mapping, and a seamless frosted-glass booking flow.

Built with bleeding-edge web technologies, Verdant emphasizes a tactile, "Organic Earth" design system. It eschews standard web aesthetics for a deeply serene, cinematic experience—utilizing a custom WebGL forest floor, smooth scrolling, and dynamic layout animations to mirror the beauty of nature.

---

## ✨ Key Features

*   **Three.js Hero Canvas**: An interactive, low-poly forest floor rendered with React Three Fiber, featuring dynamic volumetric lighting and floating pollen particles driven by global mouse coordinates.
*   **Digital Herbarium (`/collection`)**: A beautiful masonry grid acting as a living database of flora. It utilizes Framer Motion's `layoutId` for buttery-smooth layout reshuffling when filtering by plant type, season, or light requirement.
*   **Immersive Ticketing Flow (`/visit`)**: A multi-step, state-driven (via Zustand) booking wizard housed in a premium frosted-glass container, complete with slide transitions and curated add-ons.
*   **Interactive Sanctuary Map (`/explore`)**: A draggable, pinch-to-zoom SVG map built with `@use-gesture/react` and `@react-spring/web`, featuring interactive zones with animated tooltip discovery cards.
*   **Sanctuary Conditions Widget**: A live-updating UI element in the navigation bar that dynamically changes its weather iconography and copy based on the local time.
*   **Global Ambient Audio**: A persistent audio controller utilizing a custom Zustand store, allowing users to toggle an ambient acoustic soundscape (represented by a real-time animated equalizer widget).
*   **High-Performance Architecture**: 
    *   **Custom Event Routing**: Mouse coordinates (`--mouse-x`, `--mouse-y`) are tracked globally and written directly to `:root` CSS variables, avoiding React re-render cycles entirely for maximum FPS.
    *   **Lenis Smooth Scroll**: Implemented globally for a luxurious, high-friction scrolling experience.

---

## 🛠 Tech Stack

*   **Framework**: Next.js 14 (App Router)
*   **Styling**: Tailwind CSS (Custom "Organic Earth" Token System)
*   **State Management**: Zustand
*   **3D / WebGL**: Three.js, `@react-three/fiber`, `@react-three/drei`
*   **Animations**: Framer Motion, `@react-spring/web`
*   **Gestures**: `@use-gesture/react`
*   **Layout**: `react-masonry-css`
*   **Icons**: `lucide-react`
*   **Dates**: `date-fns`

---

## 🚀 Getting Started

### Prerequisites
*   Node.js 18.x or later
*   npm or yarn

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/verdant-sanctuary.git
    cd verdant-sanctuary
    ```

2.  **Install dependencies**
    *Note: Due to Next.js 15 / React 19 peer-dependency mismatches with some animation libraries, use the legacy flag if necessary.*
    ```bash
    npm install --legacy-peer-deps
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

4.  **Explore the Sanctuary**
    Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🎨 Design System

The application strictly adheres to the "Organic Earth" design system.

*   **Typography**: 
    *   Headings: *Playfair Display* (Elegant, editorial)
    *   Body: *DM Sans* (Clean, legible)
    *   Accents: *Cormorant Garamond* (Italic, botanical naming)
*   **Color Palette**:
    *   `earth-cream`: `#F9F6F0` (Backgrounds)
    *   `forest-900`: `#1A2E24` (Primary Text, Buttons)
    *   `moss`: `#4A6B53` (Highlights)
    *   `earth-terracotta`: `#C67C63` (Accents)

---

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.
