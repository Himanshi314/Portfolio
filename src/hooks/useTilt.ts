import { useRef, useState, useCallback } from "react";

interface TiltState {
  rotateX: number;
  rotateY: number;
  glowX: number;
  glowY: number;
}

/**
 * Signature interaction: cursor-aware 3D tilt + glow spot on cards.
 * Gives cards a physical, tangible quality that separates this portfolio
 * from flat template designs.
 */
export function useTilt(intensity: number = 8) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<TiltState>({
    rotateX: 0,
    rotateY: 0,
    glowX: 50,
    glowY: 50,
  });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      setTilt({
        rotateX: (0.5 - y) * intensity,
        rotateY: (x - 0.5) * intensity,
        glowX: x * 100,
        glowY: y * 100,
      });
    },
    [intensity]
  );

  const handleMouseEnter = useCallback(() => setIsHovered(true), []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  }, []);

  const style: React.CSSProperties = {
    transform: `perspective(800px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
    transition: isHovered ? "transform 0.1s ease-out" : "transform 0.4s ease-out",
  };

  const glowStyle: React.CSSProperties = {
    background: `radial-gradient(circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(139,92,246,0.12) 0%, transparent 60%)`,
    opacity: isHovered ? 1 : 0,
    transition: "opacity 0.3s ease",
  };

  return {
    ref,
    style,
    glowStyle,
    isHovered,
    handlers: {
      onMouseMove: handleMouseMove,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
    },
  };
}
