import { type PointerEvent, useId } from 'react';
import { SLOT, type Slot } from '@/data/products';
import { useI18n } from '@/lib/i18n';
import { type BagEntry, useBag } from '@/lib/bag';
import { Garment, GarmentBack } from './garment';
import { pair, symmetric } from './outline';

const HEAD = symmetric([[0, 26], [24, 34], [37, 62], [35, 92], [23, 122], [0, 138]]);
const TORSO = symmetric([[14, 118, 1], [15, 146], [23, 166], [52, 179], [75, 190], [82, 208], [67, 240], [66, 268], [56, 306], [46, 348], [55, 388], [69, 436], [72, 470, 1], [0, 500, 1]]);
const LEGS = pair([[56, 448], [71, 492], [67, 570], [56, 645], [49, 694], [51, 745], [43, 820], [29, 888], [30, 915], [38, 940], [36, 954], [22, 958], [11, 952], [10, 920], [13, 885], [13, 820], [8, 750], [10, 694], [6, 640], [3, 560], [0, 490]]);
const ARMS = pair([[62, 186], [84, 194], [95, 216], [101, 282], [107, 342], [117, 400], [123, 442], [131, 466], [131, 494], [122, 516], [114, 512], [111, 484], [109, 460], [110, 442], [103, 400], [93, 345], [85, 292], [72, 236]]);
const SEAMS = 'M183 150Q200 158 217 150M154 348Q200 358 246 348M77 440Q84 445 91 442M323 440Q316 445 309 442M150 694Q171 700 190 694M210 694Q229 700 250 694';

const LAYERS: Slot[] = ['bottom', 'dress', 'top', 'outer'];

interface Props {
  className?: string;
  /** Starts dragging a worn garment off the mannequin. */
  onGrab?: (e: PointerEvent, entry: BagEntry) => void;
  /** Key of the garment currently being dragged off. */
  lifted?: string;
}

/** Women's S mannequin wearing everything marked as worn in the bag. */
export function Mannequin({ className, onGrab, lifted }: Props) {
  const { t, pick } = useI18n();
  const id = useId();
  const worn = useBag().entries.filter((e) => e.worn)
    .sort((a, b) => LAYERS.indexOf(SLOT[a.product.type]) - LAYERS.indexOf(SLOT[b.product.type]));
  const hasOuter = worn.some((e) => e.key !== lifted && SLOT[e.product.type] === 'outer');
  const label = worn.length ? t.mannequinWearing(worn.map((e) => t.wornItem(pick(e.product.name), e.size)).join('; ')) : t.mannequinEmpty;
  const limb = (d: string) => <path key={d} d={d} fill={`url(#${id}limb)`} stroke="#8f8a82" strokeOpacity="0.45" strokeWidth="0.8" />;

  return (
    <svg viewBox="40 10 320 980" role="img" aria-label={label} className={className} data-testid="img-mannequin">
      <defs>
        <linearGradient id={`${id}limb`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#cfcac2" />
          <stop offset="0.32" stopColor="#faf9f7" />
          <stop offset="0.62" stopColor="#e6e2dc" />
          <stop offset="1" stopColor="#b3ada4" />
        </linearGradient>
        <radialGradient id={`${id}shadow`}>
          <stop offset="0" stopOpacity="0.28" />
          <stop offset="1" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}form`}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="956" rx="120" ry="20" fill={`url(#${id}shadow)`} />
      {worn.map((e) => e.key !== lifted && <GarmentBack key={e.key} product={e.product} />)}
      {LEGS.map(limb)}
      {ARMS.map(limb)}
      {limb(TORSO)}
      <ellipse cx="170" cy="256" rx="34" ry="34" fill={`url(#${id}form)`} />
      <ellipse cx="228" cy="256" rx="34" ry="34" fill={`url(#${id}form)`} />
      <path d="M143 272Q166 292 194 274M206 274Q234 292 257 272" fill="none" stroke="#8f8a82" strokeOpacity="0.3" strokeWidth="1.5" />
      {limb(HEAD)}
      <path d={SEAMS} fill="none" stroke="#8f8a82" strokeOpacity="0.5" strokeWidth="0.9" />
      {/* A lifted garment stays mounted: removing it would end the touch that is dragging it. */}
      {worn.map((e) => (
        <g key={e.key} className={onGrab && 'fitting-handle'} opacity={e.key === lifted ? 0 : undefined} onPointerDown={onGrab && ((ev) => onGrab(ev, e))} data-testid={`worn-${e.brandId}-${e.productId}`}>
          <Garment product={e.product} size={e.size} under={hasOuter && SLOT[e.product.type] === 'top'} />
        </g>
      ))}
    </svg>
  );
}
