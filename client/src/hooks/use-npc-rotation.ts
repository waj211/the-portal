import { useState, useEffect } from "react";
import type { NpcPersona } from "@shared/schema";

export function useNpcRotation(personas: NpcPersona[], intervalMs: number = 8000) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (personas.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % personas.length);
    }, intervalMs);

    return () => clearInterval(interval);
  }, [personas.length, intervalMs]);

  return personas.length > 0 ? personas[currentIndex] : null;
}
