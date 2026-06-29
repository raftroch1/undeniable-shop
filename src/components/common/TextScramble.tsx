"use client";

import { useEffect, useState } from "react";

const CHARS = "!<>-_\\/[]{}—=+*^?#________";

export function TextScramble({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let frame = 0;
    const totalFrames = 40;

    const animate = () => {
      if (frame >= totalFrames) {
        setDisplayed(text);
        return;
      }

      const completed = Math.floor((frame / totalFrames) * text.length);
      const result = text
        .split("")
        .map((char, i) =>
          i < completed
            ? char
            : CHARS[Math.floor(Math.random() * CHARS.length)],
        )
        .join("");
      setDisplayed(result);
      frame++;
      requestAnimationFrame(animate);
    };

    animate();
  }, [text]);

  return <span className={className}>{displayed || text}</span>;
}
