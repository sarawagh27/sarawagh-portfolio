import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { peelSound, pressSound, unlockSound } from './stickerSound';

const INK = '#161311';
const PAPER = '#fbf6ec';
const RUST = '#b5482a';
const RUST_DARK = '#7f3219';
const DISPLAY = 'var(--font-display)';
const SERIF = 'var(--font-serif)';

const Bold = (props) => <text fontFamily={DISPLAY} fontWeight="800" {...props} />;
const Script = (props) => <text fontFamily={SERIF} fontStyle="italic" fontWeight="600" {...props} />;

// Die-cut outlines. A _FACE is the printed area just inside a cream border.
const TICKET = 'M-88 -43H38A8 8 0 0 0 54 -43H88Q92 -43 92 -39V39Q92 43 88 43H54A8 8 0 0 0 38 43H-88Q-92 43 -92 39V-39Q-92 -43 -88 -43Z';
const EGG = 'M0 -88C40 -88 70 -38 70 8C70 54 40 82 0 82C-40 82 -70 54 -70 8C-70 -38 -40 -88 0 -88Z';
const EGG_FACE = 'M0 -80C35 -80 62 -34 62 8C62 49 35 74 0 74C-35 74 -62 49 -62 8C-62 -34 -35 -80 0 -80Z';
const WAX = `M${Array.from({ length: 72 }, (_, i) => {
  const a = (i * Math.PI) / 36;
  const radius = 46 + 2.2 * Math.sin(3 * a + 1) + 1.8 * Math.sin(7 * a) + 1.2 * Math.sin(11 * a + 2);
  return `${(radius * Math.cos(a)).toFixed(1)} ${(radius * Math.sin(a) - 24).toFixed(1)}`;
}).join('L')}Z`;
const RIBBONS = ['M-30 4L-38 72L-23 62L-10 76L0 14Z', 'M30 4L38 72L23 62L10 76L0 14Z'];
// Every other wedge of a sunburst, printed in the second foil so neighbours flash in turn.
const RAYS = Array.from({ length: 24 }, (_, i) => {
  const at = (k) => `${(130 * Math.cos((k * Math.PI) / 24)).toFixed(1)} ${(130 * Math.sin((k * Math.PI) / 24)).toFixed(1)}`;
  return `M0 0L${at(2 * i)}L${at(2 * i + 1)}Z`;
}).join('');
const FOIL = ['#c08a5e', '#ecd0a4', '#fffaf0', '#efbfa6', '#cf9068', '#f3dcb5', '#fff6e4', '#d6bc96'];
const NOVA = ['...hhhhhh...', '..hhhhhhhh..', 'dddddddddddd', '..yyyyyyyy..', '.yywkyykwyy.', '.yykkyykkyy.', '.ypyyyyyypy.', '.bbyykkyybb.', '.bbbbkkbbbb.', '..bbbbbbbb..', '...bb..bb...'];
const NOVA_COLORS = { h: '#f0b33c', d: '#c9862a', y: '#f5c564', w: PAPER, k: INK, p: '#e08a5b', b: '#9a5a2c' };

// Where each centre starts: [% across, px down], beside the text and, on small screens, below it.
const STICKERS = [
  {
    name: 'clario-ticket', wide: [36, 80], small: [29, 60], rotate: -9, cut: TICKET,
    art: () => (
      <>
        <path d={TICKET} fill={RUST} />
        <path d="M33 -36H-85V36H33M59 -36H85V36H59" fill="none" stroke={PAPER} strokeWidth="1" opacity="0.7" />
        <path d="M46 -32V34" stroke={PAPER} strokeWidth="1.6" strokeDasharray="1 5" strokeLinecap="round" />
        <g fill={PAPER} textAnchor="start">
          <Bold x="-78" y="-17" fontSize="16" letterSpacing="1">CLARIO</Bold>
          <circle cx="-27" cy="-22.5" r="3.2" />
          <Bold x="-20" y="-18" fontSize="12" fontWeight="500" letterSpacing="1">LIVE</Bold>
          <Bold x="-78" y="15" fontSize="36" fontWeight="900" textLength="107" lengthAdjust="spacingAndGlyphs">ADMIT TWO</Bold>
          <Script x="-78" y="29" fontSize="12">one to learn, one to teach</Script>
        </g>
        <g transform="translate(63 0) rotate(90)" fill={PAPER}>
          <Bold y="5" fontSize="21" fontWeight="400">1:1</Bold>
          <Bold y="-13" fontSize="9.5" fontWeight="500" letterSpacing="1">IN REAL TIME</Bold>
        </g>
      </>
    ),
  },
  {
    name: 'fixforward-seal', wide: [82, 120], small: [79, 84], rotate: -7, cut: `${WAX}${RIBBONS.join('')}`,
    art: (id) => (
      <>
        <path d={RIBBONS[0]} fill={`url(#${id}foil)`} />
        <path d={RIBBONS[1]} fill={`url(#${id}foil2)`} />
        <path d="M-25 8L-31 62M25 8L31 62" stroke={PAPER} strokeWidth="1.4" opacity="0.8" />
        <path d="M-32 16Q0 40 32 16L34 30Q0 54 -34 30Z" fill={INK} opacity="0.22" />
        <radialGradient id={`${id}wax`} cx="0.36" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#d9744d" />
          <stop offset="0.55" stopColor={RUST} />
          <stop offset="1" stopColor={RUST_DARK} />
        </radialGradient>
        <path d={WAX} fill={`url(#${id}wax)`} />
        <g transform="translate(0 -24)">
          <path d="M-39 -10A40 40 0 0 1 -14 -37" fill="none" stroke="#ffd9c2" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
          <circle cx="-41" cy="0" r="1.6" fill="#ffd9c2" opacity="0.65" />
          <circle r="36" fill="none" stroke={RUST_DARK} strokeWidth="2.5" />
          <circle cx="0.8" cy="1.2" r="36" fill="none" stroke="#e89a78" strokeWidth="0.9" />
          <path id={`${id}ring`} d="M0 25A25 25 0 1 1 0.1 25" fill="none" />
          {/* Pressed lettering: light edge below, dark on top. */}
          {[['#eda586', 0.9], ['#641f0c', 0]].map(([fill, shift]) => (
            <g key={fill} fill={fill} transform={`translate(${shift} ${shift})`}>
              <Bold fontSize="11" textAnchor="start">
                <textPath href={`#${id}ring`} textLength="154">FIXFORWARD 2026 ★ TOP FIVE ★</textPath>
              </Bold>
              <Bold y="14" fontSize="41" fontWeight="900">5</Bold>
            </g>
          ))}
        </g>
      </>
    ),
  },
  {
    name: 'gitagotchi-pet', wide: [56, 240], small: [46, 218], rotate: -6, cut: EGG,
    art: (id) => (
      <>
        <clipPath id={`${id}egg`}><path d={EGG_FACE} /></clipPath>
        <path d={EGG_FACE} fill={`url(#${id}foil)`} />
        <path d={RAYS} clipPath={`url(#${id}egg)`} fill={`url(#${id}foil2)`} opacity="0.75" />
        <rect x="-41" y="-49" width="82" height="70" rx="13" />
        <g transform="translate(-32.4 -44)" shapeRendering="crispEdges">
          {NOVA.flatMap((row, y) =>
            [...row].map((c, x) => c !== '.' && <rect key={`${x}-${y}`} x={x * 5.4} y={y * 5.4} width="5.5" height="5.5" fill={NOVA_COLORS[c]} />)
          )}
        </g>
        <Bold y="42" fontSize="23">GITAGOTCHI</Bold>
        {[[-19, 54], [0, 59], [19, 54]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill={RUST} />)}
      </>
    ),
  },
];

let topLayer = 1;

/**
 * The sticker peels from the edge opposite the pull. Everything behind the fold line is mirrored
 * across it, showing the paper back. Once the fold is as big as it gets, the sticker comes along.
 */
function Sticker({ cut, x, y, scale, rotate, art }) {
  const id = useId();
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const [front, lifted, flap, shade, back] = ['front', 'lifted', 'flap', 'shade', 'back'].map((part) =>
      root.querySelector(`[data-part=${part}]`)
    );
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const angle = (rotate * Math.PI) / 180;
    const offset = { x: 0, y: 0 };
    const pull = { x: 0, y: 0 }; // from the stuck-down point to the pointer
    let drag = null;
    let frame = 0;

    // How far the cut-out extends towards (-dx, -dy), the edge that lifts first.
    const path = root.querySelector('[data-part=cut]');
    const outline = Array.from({ length: 200 }, (_, i) => path.getPointAtLength((path.getTotalLength() * i) / 200));
    const reach = (dx, dy) => Math.max(...outline.map((p) => -p.x * dx - p.y * dy));
    const local = () => {
      const length = Math.hypot(pull.x, pull.y) / scale;
      if (length < 0.5) return { length: 0, dx: 1, dy: 0 };
      const ux = pull.x / scale / length;
      const uy = pull.y / scale / length;
      return {
        length,
        dx: ux * Math.cos(angle) + uy * Math.sin(angle),
        dy: uy * Math.cos(angle) - ux * Math.sin(angle),
      };
    };

    const render = () => {
      const { length, dx, dy } = local();
      root.style.transform = `translate(${offset.x}px, ${offset.y}px)`;
      flap.style.display = length ? '' : 'none';
      const fold = -reach(dx, dy) + length / 2;
      const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
      front.setAttribute('transform', `rotate(${deg}) translate(${length ? fold : -999} 0)`);
      lifted.setAttribute('transform', `rotate(${deg}) translate(${fold} 0)`);
      // Mirror across the line p . d = fold.
      flap.setAttribute(
        'transform',
        `matrix(${1 - 2 * dx * dx} ${-2 * dx * dy} ${-2 * dx * dy} ${1 - 2 * dy * dy} ${2 * fold * dx} ${2 * fold * dy})`
      );
      shade.setAttribute('gradientTransform', `rotate(${deg}) translate(${fold} 0) scale(${Math.max(1, length / 2)} 1)`);
      back.style.filter = `drop-shadow(0 0 ${4 + length * 0.08}px rgba(0,0,0,0.45))`;
    };

    // Ease the fold towards a resting pull.
    const settle = (tx, ty) => {
      cancelAnimationFrame(frame);
      const step = () => {
        const k = still ? 1 : 0.2;
        pull.x += (tx - pull.x) * k;
        pull.y += (ty - pull.y) * k;
        const done = Math.hypot(tx - pull.x, ty - pull.y) < 0.5;
        if (done) Object.assign(pull, { x: tx, y: ty });
        render();
        if (!done) frame = requestAnimationFrame(step);
      };
      step();
    };

    const onEnter = (event) => {
      if (!drag && event.pointerType === 'mouse') settle(-15, 15); // lift the top-right corner as a hint
    };
    const onLeave = () => {
      if (!drag) settle(0, 0);
    };
    const onDown = (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      unlockSound();
      cancelAnimationFrame(frame);
      // Anywhere in the section is fair game.
      const area = root.closest('section').getBoundingClientRect();
      const at = root.getBoundingClientRect();
      const homeX = at.left - offset.x;
      const homeY = at.top - offset.y;
      drag = {
        peeled: false,
        x: event.clientX - offset.x - pull.x,
        y: event.clientY - offset.y - pull.y,
        minX: area.left - homeX, maxX: area.right - homeX,
        minY: area.top - homeY, maxY: area.bottom - homeY,
      };
      root.style.zIndex = ++topLayer;
      root.setPointerCapture(event.pointerId);
    };
    const onMove = (event) => {
      if (!drag) return;
      const px = event.clientX - drag.x;
      const py = event.clientY - drag.y;
      pull.x = px - offset.x;
      pull.y = py - offset.y;
      const { length, dx, dy } = local();
      const max = reach(dx, dy) * 1.1;
      if (length > max) {
        const excess = 1 - max / length;
        offset.x = Math.max(drag.minX, Math.min(drag.maxX, offset.x + pull.x * excess));
        offset.y = Math.max(drag.minY, Math.min(drag.maxY, offset.y + pull.y * excess));
        pull.x *= 1 - excess;
        pull.y *= 1 - excess;
      }
      // Only the paper coming unstuck makes a noise, not carrying it around.
      const lifted = Math.min(length, max);
      // A swipe that turns out to be a scroll ends within the first few pixels, so stay quiet until then.
      if (lifted > 16 && !drag.peeled) {
        drag.peeled = true;
        unlockSound().then(peelSound);
        root.dispatchEvent(new Event('peeled', { bubbles: true }));
      }
      render();
    };
    const onUp = (event) => {
      if (!drag) return;
      if (drag.peeled && event.type === 'pointerup') unlockSound().then(pressSound);
      drag = null;
      settle(0, 0);
    };

    // Lifts its own corner for a moment, to show that it can.
    const onPeek = () => {
      if (drag || still || root.matches(':hover')) return;
      settle(-34, 34);
      setTimeout(() => !drag && !root.matches(':hover') && settle(0, 0), 900);
    };

    const events = { peek: onPeek, pointerenter: onEnter, pointerleave: onLeave, pointerdown: onDown, pointermove: onMove, pointerup: onUp, pointercancel: onUp };
    Object.entries(events).forEach(([name, handler]) => root.addEventListener(name, handler));
    render();
    return () => {
      cancelAnimationFrame(frame);
      Object.entries(events).forEach(([name, handler]) => root.removeEventListener(name, handler));
    };
  }, [cut, rotate, scale]);

  return (
    <div ref={rootRef} data-sticker className="absolute w-0 h-0" style={{ left: `${x}%`, top: y }}>
      <svg
        width="1"
        height="1"
        className="overflow-visible select-none touch-pan-y pointer-events-auto cursor-grab active:cursor-grabbing"
        textAnchor="middle"
        fill={INK}
      >
        <defs>
          <clipPath id={`${id}f`}>
            <rect data-part="front" x="0" y="-500" width="2000" height="1000" />
          </clipPath>
          <clipPath id={`${id}l`}>
            <rect data-part="lifted" x="-1000" y="-500" width="1000" height="1000" />
          </clipPath>
          <linearGradient id={`${id}s`} data-part="shade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="-1" y2="0">
            <stop offset="0" stopColor="#8f7a5c" />
            <stop offset="0.3" stopColor="#fffaf0" />
            <stop offset="1" stopColor="#d9cbb4" />
          </linearGradient>
          {['foil', 'foil2'].map((foil, i) => (
            <linearGradient key={foil} id={`${id}${foil}`} data-foil={i ? -1 : 1} gradientUnits="userSpaceOnUse" spreadMethod="reflect" x1="-60" y1={i ? 35 : -35} x2="60" y2={i ? -35 : 35}>
              {FOIL.map((color, k) => <stop key={k} offset={k / (FOIL.length - 1)} stopColor={color} />)}
            </linearGradient>
          ))}
          {/* Light falls from the top left: a soft sheen, and a lit and a shaded edge. */}
          <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
            <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#2a1608" stopOpacity="0.14" />
          </linearGradient>
          <linearGradient id={`${id}e`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.6" />
            <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#2a1608" stopOpacity="0.4" />
          </linearGradient>
          <clipPath id={`${id}c`}>
            <path d={cut} />
          </clipPath>
        </defs>
        <g transform={`rotate(${rotate}) scale(${scale})`}>
          {/* Keeps the full shape grabbable while a corner is lifted. */}
          <path d={cut} fill="none" pointerEvents="all" />
          <g style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.45))' }}>
            <g clipPath={`url(#${id}f)`}>
              <path data-part="cut" d={cut} fill={PAPER} />
              {art(id)}
              <g clipPath={`url(#${id}c)`} fill="none" strokeLinecap="round">
                <path d={cut} fill={`url(#${id}g)`} />
                <path d={cut} stroke={`url(#${id}e)`} strokeWidth="2.4" />
              </g>
            </g>
          </g>
          <g data-part="back">
            <g data-part="flap">
              <g clipPath={`url(#${id}l)`}>
                <path d={cut} fill={`url(#${id}s)`} />
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

const useMedia = (query) =>
  useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', notify);
      return () => media.removeEventListener('change', notify);
    },
    () => window.matchMedia(query).matches
  );

/** Decorative stickers lying loose on the page, to peel off and move around. Swiping up or down on one still scrolls. */
export default function Stickers() {
  const wide = useMedia('(min-width: 64rem)');
  const roomy = useMedia(wide ? '(min-width: 80rem)' : '(min-width: 40rem)');
  const zoom = roomy ? 1.2 : 1;
  const ref = useRef(null);
  const [peeled, setPeeled] = useState(false);

  // Until someone peels a sticker, the last one keeps lifting its corner while it is on screen.
  useEffect(() => {
    if (peeled) return;
    const board = ref.current;
    let timer;
    const peek = () => board.querySelector('[data-sticker]:last-of-type').dispatchEvent(new Event('peek'));
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearInterval(timer);
        if (entry.isIntersecting) timer = setInterval(peek, 2800);
      },
      { threshold: 0.6 }
    );
    const onPeeled = () => setPeeled(true);
    observer.observe(board);
    board.addEventListener('peeled', onPeeled);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      board.removeEventListener('peeled', onPeeled);
    };
  }, [peeled]);

  // Foil: its bands slide as the pointer moves or the page scrolls, like tilting it in the light.
  useEffect(() => {
    const section = ref.current.closest('section');
    const foils = [...ref.current.querySelectorAll('[data-foil]')];
    const pointer = { x: 0, y: 0 };
    let frame = 0;
    const paint = () => {
      frame = 0;
      const shift = pointer.x * 0.3 + pointer.y * 0.2 + window.scrollY * 0.2;
      foils.forEach((foil, i) => foil.setAttribute('gradientTransform', `translate(${(shift + i * 25) * foil.dataset.foil} 0)`));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(paint);
    };
    const onMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      queue();
    };
    paint();
    // Phones count lifting a finger, not touching down, as permission for sound: take the first one.
    window.addEventListener('pointerup', unlockSound, { once: true });
    section.addEventListener('pointermove', onMove);
    window.addEventListener('scroll', queue, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointerup', unlockSound);
      section.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', queue);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative isolate pointer-events-none"
      style={{ height: (wide ? 340 : 310) * zoom }}
      aria-hidden="true"
    >
      <p
        className={`absolute left-[69%] lg:left-[73%] flex items-start gap-2 text-sm sm:text-base font-medium leading-snug text-[#d6bc96] transition-opacity duration-500 ${
          peeled ? 'opacity-0' : ''
        }`}
        style={{ top: (wide ? 268 : 226) * zoom }}
      >
        <svg viewBox="0 0 34 24" className="w-7 shrink-0 -mt-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 20C24 21 12 18 4 7M3 16L3 6L13 7" />
        </svg>
        <span className="max-w-32">Drag a sticker to peel it off</span>
      </p>
      {STICKERS.map(({ name, wide: wideSpot, small, size = 1, ...sticker }) => {
        const [x, y] = wide ? wideSpot : small;
        return <Sticker key={name} {...sticker} x={x} y={y * zoom} scale={(wide ? 1 : 0.82) * zoom * size} />;
      })}
    </div>
  );
}
