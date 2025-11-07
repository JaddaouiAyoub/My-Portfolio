// src/utils/particlesConfig.ts
const particlesConfig = {
  fpsLimit: 60,
  interactivity: {
    events: {
      onHover: { enable: true, mode: "repulse" },
      onClick: { enable: false },
      resize: true,
    },
    modes: { repulse: { distance: 120, duration: 0.4 } },
  },
  particles: {
    number: { value: 35, density: { enable: true, area: 800 } },
    color: { value: "#6366F1" },
    links: { enable: true, color: "#6366F1", distance: 130, opacity: 0.12, width: 1 },
    move: { enable: true, speed: 0.8 },
    size: { value: { min: 1, max: 3 } },
    opacity: { value: 0.7 },
  },
  detectRetina: true,
};

export default particlesConfig;
