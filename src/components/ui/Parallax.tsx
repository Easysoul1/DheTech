"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  distance?: number;
};

export function Parallax({
  children,
  className,
  distance = 48,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <div ref={ref} className={className}>
      {reduceMotion ? (
        children
      ) : (
        <motion.div style={{ y }} className="will-change-transform">
          {children}
        </motion.div>
      )}
    </div>
  );
}
