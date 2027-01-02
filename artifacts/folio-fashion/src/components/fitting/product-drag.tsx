import { createContext, type PointerEvent as ReactPointerEvent, type ReactNode, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import type { Product } from '@/data/products';
import { useI18n } from '@/lib/i18n';
import { type BagEntry, useBag } from '@/lib/bag';
import { GarmentThumb } from './garment';
import { Mannequin } from './mannequin';

const MOUSE_DISTANCE = 6;
const TOUCH_SLOP = 10;
const LONG_PRESS = 280;

interface Payload {
  brandId: string;
  product: Product;
  size: string;
  /** Bag key, when the garment is being dragged off the mannequin. */
  wornKey?: string;
}
interface Pending extends Payload { pointerId: number; x: number; y: number; timer?: number }
interface Drag {
  press: (e: ReactPointerEvent, payload: Payload) => void;
  /** Adds without dragging (buttons, keyboard) and shows the result on the mannequin. */
  addToBag: (payload: Payload) => void;
  dragged: Payload | null;
  over: boolean;
}

export const FITTING_ZONE = { 'data-fitting-zone': '' };

function isOverZone({ x, y }: { x: number; y: number }) {
  const r = document.querySelector('[data-fitting-zone]')?.getBoundingClientRect();
  return !!r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
}

const DragContext = createContext<Drag | null>(null);

/**
 * Lets products be dragged onto the mannequin, which puts them in the bag, and
 * worn garments be dragged off it, which removes them. Mouse drags start on
 * movement; touch drags after a long press, so that swipes still scroll.
 * The drop area is the element marked with FITTING_ZONE: the dock, or the
 * mannequin panel on the bag page.
 */
export function ProductDragProvider({ children }: { children: ReactNode }) {
  const bag = useBag();
  const { t, pick } = useI18n();
  const [location] = useLocation();
  const [dragged, setDragged] = useState<Payload | null>(null);
  const [docked, setDocked] = useState(false);
  const [message, setMessage] = useState('');
  const [over, setOver] = useState(false);
  const pending = useRef<Pending | null>(null);
  const active = useRef<Payload | null>(null);
  const point = useRef({ x: 0, y: 0 });
  const ghost = useRef<HTMLDivElement>(null);

  const addToBag = (p: Payload) => {
    bag.add(p.brandId, p.product.id, p.size);
    setDocked(true);
    setMessage(t.added(pick(p.product.name), p.size));
  };
  const drop = (p: Payload, inside: boolean) => {
    if (!p.wornKey) {
      if (inside) addToBag(p);
    } else if (!inside) {
      bag.remove(p.wornKey);
      setMessage(t.removed(pick(p.product.name)));
    }
  };
  const dropRef = useRef(drop);
  dropRef.current = drop;

  // The dock stays while browsing brands and products.
  const canDock = location.startsWith('/designers/');
  useEffect(() => { if (!canDock) setDocked(false); }, [canDock]);

  useEffect(() => {
    const place = () => {
      if (ghost.current) ghost.current.style.transform = `translate(${point.current.x}px, ${point.current.y}px) translate(-50%, -50%)`;
    };
    const stop = () => {
      window.clearTimeout(pending.current?.timer);
      pending.current = null;
      active.current = null;
      setDragged(null);
      setOver(false);
    };
    const onMove = (e: PointerEvent) => {
      const p = pending.current;
      if (!p || e.pointerId !== p.pointerId) return;
      point.current = { x: e.clientX, y: e.clientY };
      if (!active.current) {
        const distance = Math.hypot(e.clientX - p.x, e.clientY - p.y);
        if (e.pointerType === 'mouse') {
          if (distance > MOUSE_DISTANCE) begin();
        } else if (distance > TOUCH_SLOP) stop();
        return;
      }
      place();
      setOver(isOverZone(point.current));
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== pending.current?.pointerId) return;
      const payload = active.current;
      if (payload) {
        point.current = { x: e.clientX, y: e.clientY };
        dropRef.current(payload, isOverZone(point.current));
        // The release must not also open the product link it started on.
        const swallow = (c: MouseEvent) => { c.preventDefault(); c.stopPropagation(); };
        window.addEventListener('click', swallow, { capture: true, once: true });
        window.setTimeout(() => window.removeEventListener('click', swallow, true), 50);
      }
      stop();
    };
    const onCancel = (e: PointerEvent) => { if (e.pointerId === pending.current?.pointerId) stop(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && active.current) stop(); };
    const holdPage = (e: Event) => { if (active.current && e.cancelable) e.preventDefault(); };
    const noMenu = (e: Event) => { if (pending.current?.timer) e.preventDefault(); };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);
    window.addEventListener('keydown', onKey);
    window.addEventListener('blur', stop);
    window.addEventListener('contextmenu', noMenu);
    document.addEventListener('touchmove', holdPage, { passive: false });
    return () => {
      stop();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('blur', stop);
      window.removeEventListener('contextmenu', noMenu);
      document.removeEventListener('touchmove', holdPage);
    };
  }, []);

  function begin() {
    if (!pending.current) return;
    const { brandId, product, size, wornKey } = pending.current;
    active.current = { brandId, product, size, wornKey };
    window.getSelection()?.removeAllRanges();
    setOver(isOverZone(point.current));
    setDragged(active.current);
  }

  const press = (e: ReactPointerEvent, payload: Payload) => {
    if (e.button !== 0 || !e.isPrimary) return;
    window.clearTimeout(pending.current?.timer);
    point.current = { x: e.clientX, y: e.clientY };
    pending.current = { ...payload, pointerId: e.pointerId, x: e.clientX, y: e.clientY };
    if (e.pointerType !== 'mouse') pending.current.timer = window.setTimeout(begin, LONG_PRESS);
  };

  const fns = useRef({ press, addToBag });
  fns.current = { press, addToBag };
  const api = useMemo<Drag>(() => ({
    press: (e, p) => fns.current.press(e, p),
    addToBag: (p) => fns.current.addToBag(p),
    dragged,
    over,
  }), [dragged, over]);

  const pinned = docked && canDock;
  const removing = !!dragged?.wornKey && !over;
  return (
    <DragContext.Provider value={api}>
      <div className={pinned ? 'is-docked' : undefined}>{children}</div>
      <p className="sr-only" role="status">{message}</p>
      {canDock && (dragged || docked) && (
        <aside {...FITTING_ZONE} aria-label={t.bag} className={`fitting-dock ${dragged && over ? 'is-over' : ''}`} data-testid="dock-bag">
          {pinned && (
            <button type="button" onClick={() => setDocked(false)} aria-label={t.closeBag} className="folio-focus absolute right-2 top-2 z-10 inline-flex h-[44px] w-[44px] items-center justify-center" data-testid="button-close-dock">
              <X aria-hidden="true" size={20} strokeWidth={1} />
            </button>
          )}
          <FittingMannequin className="min-h-0 w-full flex-1" />
          <FittingHint className="py-2" />
          {pinned && !dragged
            ? <Link href="/bag" className="folio-ui folio-focus flex min-h-[48px] w-full items-center justify-center bg-foreground text-background" data-testid="link-view-bag">{t.viewBag}</Link>
            : <div className="min-h-[48px]" />}
        </aside>
      )}
      {dragged && (
        <div
          ref={ghost}
          className={`fitting-ghost ${removing ? 'is-removing' : ''}`}
          style={{ transform: `translate(${point.current.x}px, ${point.current.y}px) translate(-50%, -50%)` }}
          data-testid="drag-ghost"
        >
          <GarmentThumb product={dragged.product} className="h-40" />
        </div>
      )}
    </DragContext.Provider>
  );
}

function useDrag() {
  const drag = useContext(DragContext);
  if (!drag) throw new Error('Product drag hooks must be used inside ProductDragProvider');
  return drag;
}

/** The mannequin with garments that can be dragged off it. */
export function FittingMannequin({ className }: { className?: string }) {
  const { press, dragged } = useDrag();
  const grab = (e: ReactPointerEvent, { brandId, product, size, key }: BagEntry) => press(e, { brandId, product, size, wornKey: key });
  return <Mannequin className={className} onGrab={grab} lifted={dragged?.wornKey} />;
}

/** One line saying what dropping, or dragging next, will do. */
export function FittingHint({ className = '' }: { className?: string }) {
  const { dragged, over } = useDrag();
  const { t } = useI18n();
  const dressed = useBag().entries.some((e) => e.worn);
  const text = dragged
    ? dragged.wornKey ? (over ? t.dragOut : t.releaseRemove) : (over ? t.release : t.dropHere)
    : dressed ? t.dragOut : '';
  return <p className={`folio-ui min-h-[1.5em] text-center ${dragged ? '' : 'text-muted-foreground'} ${className}`} data-testid="text-fitting-hint">{text}</p>;
}

export const useAddToBag = () => useDrag().addToBag;

/** Props that make an element a drag handle for a product. */
export function useDragHandle() {
  const { press } = useDrag();
  return (brandId: string, product: Product, size = product.sizes[0]) => ({
    draggable: false,
    onDragStart: (e: { preventDefault: () => void }) => e.preventDefault(),
    onPointerDown: (e: ReactPointerEvent) => press(e, { brandId, product, size }),
  });
}
