import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import Lenis from "lenis";

// Initialize Lenis smooth scroll
const lenis = new Lenis({
  autoResize: true,
  smoothWheel: true, // Renamed from 'smooth' to 'smoothWheel' in Lenis v1.x
  lerp: 0.1,
})

// Update Lenis on every frame
function raf(time: number) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)