export const fadeIn = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
};

export const hoverScale = {
  whileHover: { scale: 1.03 },
  transition: { duration: 0.2, ease: "easeOut" }
};

export const tapScale = {
  whileTap: { scale: 0.98, opacity: 0.9 }
};
