"use client";

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;

      const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      setProgress(
        scrollHeight > 0
          ? (scrollTop / scrollHeight) * 100
          : 0
      );
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="fixed left-0 top-0 z-[100] h-[2px] bg-primary transition-[width] duration-150"
      style={{
        width: `${progress}%`,
      }}
    />
  );
}