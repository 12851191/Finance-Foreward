'use client';

import { useState, useEffect } from "react";

const words = ["Foreward", "Smarter", "Better", "Easier"];

export default function TypingText() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(150);

  useEffect(() => {
    const currentWord = words[currentWordIndex];

    const type = () => {
      if (isDeleting) {
        setText((prev) => prev.slice(0, -1));
        setSpeed(100);
      } else {
        setText((prev) => currentWord.slice(0, prev.length + 1));
        setSpeed(150);
      }

      if (!isDeleting && text === currentWord) {
        setTimeout(() => setIsDeleting(true), 800);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }
    };

    const timer = setTimeout(type, speed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, currentWordIndex, speed]);

  return (
      <span className="bg-gradient-to-r from-sky-500 to-teal-500 bg-clip-text text-transparent animate-gradient">
        {text}
        <span className="animate-blink bg-gradient-to-r from-sky-500 to-teal-500 bg-clip-text text-transparent animate-gradient">|</span>
      </span>
  );
}
