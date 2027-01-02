/** Mannequins offered in the bag. Only women's S is drawn so far; M and L come later. */
export const mannequins = [
  { id: 'women-s', size: 'S', available: true },
  { id: 'women-m', size: 'M', available: false },
  { id: 'women-l', size: 'L', available: false },
] as const;
