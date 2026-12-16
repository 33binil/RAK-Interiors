import type Lenis from "lenis";

/* The one Lenis instance, so a section can pause page scrolling */
let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};

export const getLenis = () => instance;
