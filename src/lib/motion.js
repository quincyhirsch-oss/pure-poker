// Shared animation variants

// True when the visitor's device asks for less motion (accessibility setting).
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export const pageVariants = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } },
}

export const fadeUp = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
}

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
}

export const stagger = {
  animate: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}

export const staggerFast = {
  animate: { transition: { staggerChildren: 0.05 } },
}

export const slideInLeft = {
  initial: { opacity: 0, x: -24 },
  animate: { opacity: 1, x: 0 },
}

export const defaultTransition = { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
export const fastTransition    = { duration: 0.32, ease: [0.22, 1, 0.36, 1] }
