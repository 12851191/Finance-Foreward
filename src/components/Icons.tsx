"use client";

import React, { useEffect, useState } from "react";

const icons = ["💰", "📈", "💳", "🏦", "🏛️", "💵", "🧾", "📊", "💸"];

const FloatingFinanceIcons = () => {
  const [particles, setParticles] = useState<
    { id: number; icon: string; left: string; delay: string; size: string }[]
  >([]);
  const [isAtTop, setIsAtTop] = useState<boolean | null>(null);

  useEffect(() => {
    const count = 20;
    const newParticles = Array.from({ length: count }).map((_, i) => {
      const segmentWidth = 100 / count;
      const offset = Math.random() * (segmentWidth - 2);
      const left = i * segmentWidth + offset;

      return {
        id: i,
        icon: icons[Math.floor(Math.random() * icons.length)],
        left: `${left}%`,
        delay: `${Math.random() * 7}s`,
        size: `${Math.random() * 1 + 1.5}rem`,
      };
    });
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    const checkScroll = () => {
      setIsAtTop(window.scrollY < 75);
    };

    checkScroll(); // check on first mount
    window.addEventListener("scroll", checkScroll);

    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  if (isAtTop === null) return null;


  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-700 ${
        isAtTop ? "opacity-100" : "opacity-0"
      }`}
    >
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute animate-float-up"
          style={{
            left: particle.left,
            bottom: 0,
            animationDelay: particle.delay,
            fontSize: particle.size,
          }}
        >
          {particle.icon}
        </div>
      ))}
    </div>
  );
};

export default FloatingFinanceIcons;
