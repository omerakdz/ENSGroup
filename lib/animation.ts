import type { Variants } from "framer-motion";

// Optimized fade in animation with reduced motion support
export const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

// Fast variant for quicker animations
export const fadeInFast: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

// Optimized stagger with less delay for smoother feel
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.02,
    },
  },
};

// Viewport settings for better performance - only animate once
export const viewportOnce = {
  once: true,
  amount: 0.15,
  margin: "0px 0px -100px 0px", // Start animation before element is in view
} as const;
