import React, { useEffect, useRef } from "react";

const MagicBento = ({
  textAutoHide = true,
  enableStars = true,
  enableSpotlight = true,
  enableBorderGlow = true,
  enableTilt = true,
  enableMagnetism = true,
  clickEffect = true,
  spotlightRadius = 300,
  particleCount = 12,
  glowColor = "132, 0, 255", // RGB
}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (enableTilt) {
        const tiltX = ((y / rect.height - 0.5) * 20).toFixed(2);
        const tiltY = ((x / rect.width - 0.5) * 20).toFixed(2);
        container.style.transform = `rotateX(${-tiltX}deg) rotateY(${tiltY}deg)`;
      }

      if (enableSpotlight) {
        container.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(${glowColor},0.2), rgba(0,0,0,0.05))`;
      }
    };

    const handleMouseLeave = () => {
      if (enableTilt) container.style.transform = `rotateX(0deg) rotateY(0deg)`;
      if (enableSpotlight) container.style.background = "";
    };

    const handleClick = (e) => {
      if (!clickEffect) return;
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("div");
        particle.style.position = "absolute";
        particle.style.width = "6px";
        particle.style.height = "6px";
        particle.style.borderRadius = "50%";
        particle.style.backgroundColor = `rgb(${glowColor})`;
        particle.style.top = `${e.nativeEvent.offsetY}px`;
        particle.style.left = `${e.nativeEvent.offsetX}px`;
        particle.style.pointerEvents = "none";
        particle.style.opacity = "1";
        particle.style.transform = `translate(0,0)`;
        particle.style.transition = "all 0.6s ease-out";

        container.appendChild(particle);

        const angle = Math.random() * 2 * Math.PI;
        const radius = Math.random() * 50;
        requestAnimationFrame(() => {
          particle.style.transform = `translate(${Math.cos(angle) * radius}px, ${Math.sin(angle) * radius}px)`;
          particle.style.opacity = "0";
        });

        setTimeout(() => particle.remove(), 600);
      }
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);
    if (clickEffect) container.addEventListener("click", handleClick);

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      if (clickEffect) container.removeEventListener("click", handleClick);
    };
  }, [enableTilt, enableSpotlight, clickEffect, particleCount, glowColor]);

  return (
    <div
      ref={containerRef}
      className={`relative rounded-2xl p-6 shadow-xl border-4 ${
        enableBorderGlow ? "border-purple-500 animate-pulse" : "border-gray-300"
      }`}
      style={{
        background: "#fff",
        cursor: "pointer",
        transition: "transform 0.2s ease, background 0.2s ease",
      }}
    >
      <h2 className="text-xl font-bold text-gray-800 text-center">
        ✨ Magic Bento ✨
      </h2>
    </div>
  );
};

export default MagicBento;
