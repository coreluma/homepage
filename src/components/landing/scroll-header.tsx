"use client";

import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from "react";

export function ScrollHeader({ className = "", ...props }: ComponentPropsWithoutRef<"header">) {
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY.current;

      if (currentScrollY < 24) {
        setVisible(true);
      } else if (Math.abs(delta) > 5) {
        setVisible(delta < 0);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return <header data-visible={visible} className={`landing-scroll-header ${className}`} {...props} />;
}
