// src/components/LottieHero.jsx
"use client";
import { useEffect, useState } from "react";
import Lottie from "lottie-react";

export default function LottieHeroBadge() {
  const [anim, setAnim] = useState(null);
  const [animationError, setAnimationError] = useState(false);
  
  useEffect(() => {
    fetch("/animation.json")
      .then(r => {
        if (!r.ok) throw new Error('Animation not found');
        return r.json();
      })
      .then(setAnim)
      .catch(() => setAnimationError(true));
  }, []);

  if (animationError) return null;
  if (!anim) return null;

  return (
    <div className="absolute -top-6 -right-6 w-28 h-28 opacity-70">
      <Lottie animationData={anim} loop />
    </div>
  );
}
