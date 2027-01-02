import { useId } from 'react';
import { asset } from '@/data/hero';
import type { GarmentType, Product } from '@/data/products';
import { pair, type Pt, symmetric } from './outline';

interface Drawing {
  /** x, y, width, height of the piece, for thumbnails. */
  box: [number, number, number, number];
  sleeves?: [string, string];
  body: string;
  /** Inside of the back neck, seen above the front neckline. */
  neck?: string;
  /** Lapels and collars, drawn over the body. */
  flaps?: string[];
  /** Seams and folds. */
  lines: string[];
  buttons?: [number, number][];
}

const sleeve = (ease: number, cuff: number): Pt[] => [
  [60, 181], [84 + ease, 190], [99 + ease, 214], [107 + ease, 282], [114 + ease, 342], [123 + ease, 398], [128 + ease, cuff, 1],
  [112 - ease, cuff + 6, 1], [101 - ease, 398], [90 - ease, 345], [80 - ease, 292], [66, 236],
];

const DRAWINGS: Record<GarmentType, Drawing> = {
  coat: {
    box: [52, 140, 296, 620],
    sleeves: pair(sleeve(7, 446)),
    body: symmetric([[0, 312, 1], [25, 157, 1], [56, 174], [80, 186], [88, 206], [77, 250], [75, 300], [70, 350], [80, 430], [90, 560], [101, 742, 1], [0, 750]]),
    neck: symmetric([[0, 158], [25, 157, 1], [14, 200], [0, 232, 1]]),
    flaps: pair([[24, 155, 1], [40, 168, 1], [47, 232, 1], [37, 238, 1], [42, 252, 1], [0, 316, 1]]),
    lines: ['M200 314V749', 'M126 462l38 -8', 'M274 462l-38 -8', 'M128 560Q122 650 116 738', 'M272 560Q278 650 284 738', 'M157 480Q152 620 150 744', 'M243 480Q248 620 250 744'],
    buttons: [[190, 334], [190, 386], [190, 438]],
  },
  jacket: {
    box: [56, 140, 288, 350],
    sleeves: pair(sleeve(4, 440)),
    body: symmetric([[0, 300, 1], [24, 158, 1], [54, 175], [78, 186], [85, 206], [73, 250], [72, 285], [66, 348], [71, 400], [80, 462, 1], [0, 474]]),
    neck: symmetric([[0, 159], [24, 158, 1], [14, 200], [0, 232, 1]]),
    flaps: pair([[23, 156, 1], [37, 169, 1], [41, 222, 1], [33, 227, 1], [37, 240, 1], [0, 304, 1]]),
    lines: ['M200 302V473', 'M152 262Q160 340 150 466', 'M248 262Q240 340 250 466', 'M133 404l34 -5', 'M267 404l-34 -5'],
    buttons: [[191, 322], [191, 358]],
  },
  shirt: {
    box: [60, 140, 280, 360],
    sleeves: pair(sleeve(3, 440)),
    body: symmetric([[0, 196, 1], [20, 158, 1], [52, 175], [77, 187], [83, 206], [72, 250], [71, 290], [62, 348], [70, 410], [78, 452], [64, 478], [0, 486]]),
    neck: symmetric([[0, 155], [20, 156, 1], [12, 182], [0, 198, 1]]),
    flaps: pair([[19, 152, 1], [27, 164], [34, 194, 1], [3, 204, 1]]),
    lines: ['M194 204V486', 'M206 204V486', 'M140 300Q150 340 144 400', 'M260 300Q250 340 256 400'],
    buttons: [[200, 232], [200, 276], [200, 320], [200, 364], [200, 408], [200, 452]],
  },
  knit: {
    box: [54, 145, 292, 340],
    sleeves: pair(sleeve(9, 436)),
    body: symmetric([[0, 184], [22, 172], [29, 160, 1], [56, 174], [81, 187], [88, 208], [79, 252], [79, 310], [74, 360], [80, 410], [77, 452, 1], [74, 472, 1], [0, 476]]),
    neck: symmetric([[0, 158], [29, 159, 1], [20, 172], [0, 184]]),
    lines: [
      'M168 168Q176 194 200 195Q224 194 232 168', 'M123 452Q200 460 277 452',
      ...Array.from({ length: 15 }, (_, i) => `M${130 + i * 10} 455v18`),
      'M150 220Q146 330 148 445', 'M175 215V450', 'M225 215V450', 'M250 220Q254 330 252 445',
    ],
  },
  tank: {
    box: [110, 160, 180, 325],
    body: symmetric([[0, 228], [24, 214], [35, 173, 1], [51, 177, 1], [53, 212], [69, 250, 1], [67, 290], [53, 348], [62, 400], [72, 450, 1], [0, 458]]),
    lines: ['M150 250Q160 340 148 440', 'M250 250Q240 340 252 440', 'M131 442Q200 452 269 442'],
  },
  trousers: {
    box: [100, 335, 200, 610],
    body: symmetric([[0, 352], [49, 347, 1], [59, 382], [75, 438], [80, 520], [79, 700], [80, 926, 1], [7, 930, 1], [5, 700], [3, 540], [0, 502, 1]]),
    lines: ['M150 364Q200 370 250 364', 'M200 366V502', 'M200 366Q212 400 200 440', 'M155 372Q152 640 153 926', 'M245 372Q248 640 247 926', 'M136 392q4 24 -8 40', 'M264 392q-4 24 8 40'],
  },
  skirt: {
    box: [90, 335, 220, 430],
    body: symmetric([[0, 352], [49, 347, 1], [62, 385], [76, 435], [90, 570], [104, 742, 1], [60, 750], [0, 753]]),
    lines: ['M150 364Q200 370 250 364', 'M168 368Q158 540 150 750', 'M189 368Q184 560 183 753', 'M211 368Q216 560 217 753', 'M232 368Q242 540 250 750', 'M146 400Q128 560 118 744', 'M254 400Q272 560 282 744'],
  },
  dress: {
    box: [85, 160, 230, 670],
    body: symmetric([[0, 222], [22, 204], [33, 172, 1], [53, 178, 1], [55, 212], [70, 250, 1], [67, 290], [50, 348], [75, 436], [94, 610], [112, 802, 1], [60, 812], [0, 815]]),
    lines: ['M151 347Q200 356 249 347', 'M150 250Q160 300 158 345', 'M250 250Q240 300 242 345', 'M172 355Q160 560 148 810', 'M191 356Q187 580 184 814', 'M209 356Q213 580 216 814', 'M228 355Q240 560 252 810', 'M142 400Q122 600 108 800', 'M258 400Q278 600 292 800'],
  },
};

/** Ease added by each size, so a larger size hangs wider on the same mannequin. */
const EASE: Record<string, number> = { S: 1, M: 1.05, L: 1.1 };

/** The inside of the back neck, which belongs behind the wearer. */
export function GarmentBack({ product }: { product: Product }) {
  const neck = !product.fittingImage && DRAWINGS[product.type].neck;
  return neck ? <path d={neck} fill={product.color} style={{ filter: 'brightness(0.6)' }} /> : null;
}

/**
 * One garment, positioned for the mannequin canvas. Render inside an <svg>.
 * `under` is for a top beneath a coat or jacket: no sleeves, and drawn in close.
 */
export function Garment({ product, size = 'S', under = false }: { product: Product; size?: string; under?: boolean }) {
  const id = useId();
  const ease = under && !product.fittingImage ? 0.84 : EASE[size] ?? 1;
  const transform = ease === 1 ? undefined : `translate(${200 * (1 - ease)} 0) scale(${ease} 1)`;
  if (product.fittingImage) {
    return (
      <g transform={transform}>
        <image href={asset(product.fittingImage)} width="400" height="1000" pointerEvents="none" />
        {/* Grab area: the image's transparent parts must not cover the garments beneath. */}
        {[DRAWINGS[product.type].body, ...(under ? [] : DRAWINGS[product.type].sleeves ?? [])].map((d) => <path key={d} d={d} fill="transparent" />)}
      </g>
    );
  }

  const { sleeves = [], body, flaps = [], lines, buttons = [] } = DRAWINGS[product.type];
  const shade = `url(#${id})`;
  const piece = (d: string) => (
    <g key={d}>
      <path d={d} fill={product.color} stroke="#000" strokeOpacity="0.28" strokeWidth="1" strokeLinejoin="round" />
      <path d={d} fill={shade} />
    </g>
  );
  return (
    <g transform={transform}>
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="90" y1="0" x2="310" y2="0">
        <stop offset="0" stopOpacity="0.2" />
        <stop offset="0.3" stopColor="#fff" stopOpacity="0.16" />
        <stop offset="0.55" stopOpacity="0" />
        <stop offset="1" stopOpacity="0.32" />
      </linearGradient>
      {!under && sleeves.map(piece)}
      {piece(body)}
      <g fill="none" strokeLinecap="round">
        <path d={lines.join('')} stroke="#000" strokeOpacity="0.22" strokeWidth="1.2" />
        <path d={lines.join('')} stroke="#fff" strokeOpacity="0.12" strokeWidth="1" transform="translate(1.4 0)" />
      </g>
      {flaps.map(piece)}
      {buttons.map(([x, y]) => <circle key={y} cx={x} cy={y} r="3.2" fill={product.color} stroke="#000" strokeOpacity="0.5" />)}
    </g>
  );
}

/** The garment on its own, cropped to its shape. */
export function GarmentThumb({ product, className }: { product: Product; className?: string }) {
  return (
    <svg viewBox={DRAWINGS[product.type].box.join(' ')} className={className} aria-hidden="true">
      <GarmentBack product={product} />
      <Garment product={product} />
    </svg>
  );
}
