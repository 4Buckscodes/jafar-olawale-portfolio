export const EASE = [0.16, 1, 0.3, 1] as const;

/** `i` is a delay in seconds, added to the per-line stagger by the caller. */
export const lineReveal = {
  hidden: { y: '110%' },
  show: (i: number = 0) => ({
    y: '0%',
    transition: { duration: 0.8, ease: EASE, delay: i },
  }),
};

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE, delay: i * 0.08 },
  }),
};

export const viewOnce = { once: true, margin: '0px 0px -12% 0px' } as const;
