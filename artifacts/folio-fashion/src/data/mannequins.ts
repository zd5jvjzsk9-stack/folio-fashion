/** Mannequins offered in the bag. Only women's S is drawn so far; M and L come later. */
export const mannequins = [
  { id: 'women-s', size: 'S', label: "Women's S", available: true },
  { id: 'women-m', size: 'M', label: "Women's M", available: false },
  { id: 'women-l', size: 'L', label: "Women's L", available: false },
] as const;
