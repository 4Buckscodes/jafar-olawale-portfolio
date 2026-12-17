export const EASE = [0.16, 1, 0.3, 1] as const;

export const lineReveal = {
  hidden: { y: '110%' },
  show: (i: number = 0) => ({
    y: '0%',
    transition: { duration: 0.8, ease: EASE, delay: i * 0.06 },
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
