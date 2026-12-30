import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

const DISPLAY = '"Sofia Sans Extra Condensed", Oswald, sans-serif';
const SERIF = '"Instrument Serif", Georgia, serif';

const INK = [22, 19, 17];
const CREAM = [247, 242, 234];
const ACCENT = '#d6bc96';

// Sky gradient stops, day -> dusk -> night. Dusk keeps the midpoint warm instead of grey.
const SKY = [
  { at: 0, day: [196, 164, 122], dusk: [104, 74, 44], night: [10, 9, 8] },
  { at: 0.45, day: [226, 205, 174], dusk: [136, 100, 62], night: [30, 24, 19] },
  { at: 0.78, day: [245, 235, 220], dusk: [172, 133, 88], night: [62, 47, 33] },
  { at: 1, day: [251, 247, 240], dusk: [205, 168, 122], night: [112, 84, 55] },
];

/**
 * Scroll timeline. Each word enters from the lower right, is level-ish in the middle at `mid`,
 * and has drifted off to the upper left by `out`. `weights` gives one font weight per letter.
 */
const WORDS = [
  { text: 'ENGINEERING', in: -0.3, mid: 0.08, out: 0.35, weights: [100, 100, 100, 600, 700, 800, 850, 900, 900, 900, 900] },
  { text: 'INTERFACES', in: 0.14, mid: 0.36, out: 0.62, weights: [900, 900, 900, 900, 900, 700, 400, 150, 100, 100] },
  { text: 'THAT FEEL', in: 0.38, mid: 0.57, out: 0.82, weights: Array(9).fill(900), outlineFrom: 5 },
];
const ALIVE = { in: 0.56, mid: 0.8 };
const NIGHT = [0.44, 0.76];
const RING = [0.66, 0.9];
const SETTLE = [0.85, 0.96];
const INTRO_SECONDS = 1.8;

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const range = (v, [a, b]) => clamp01((v - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;
const mixRgb = (a, b, t) => `rgb(${a.map((v, i) => Math.round(mix(v, b[i], t))).join(',')})`;
const skyColor = ({ day, dusk, night }, t) =>
  t < 0.5 ? mixRgb(day, dusk, t * 2) : mixRgb(dusk, night, t * 2 - 1);

// Deterministic, so clouds and stars land in the same place on every load.
function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function makeClouds() {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 480;
  const ctx = canvas.getContext('2d');
  const random = seededRandom(11);
  for (let bank = 0; bank < 9; bank++) {
    const cx = random() * 640;
    const cy = 60 + random() * 230;
    for (let puff = 0; puff < 14; puff++) {
      const x = cx + (random() - 0.5) * 210;
      const y = cy + (random() - 0.5) * 62;
      const r = 22 + random() * 52;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(255,250,242,0.13)');
      g.addColorStop(1, 'rgba(255,250,242,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
  }
  return canvas;
}

function makeStars() {
  const random = seededRandom(29);
  return Array.from({ length: 95 }, () => ({
    x: random(),
    y: random() * 0.82,
    tall: random() > 0.72,
    phase: random() * Math.PI * 2,
    speed: 0.6 + random() * 1.6,
  }));
}

// Studio lighting: black room, bright softboxes. Only reflections see this.
function makeEnvironment(renderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0.16, 0.145, 0.125);
  const panel = (color, strength, w, h, position) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(strength),
        side: THREE.DoubleSide,
      })
    );
    mesh.position.set(...position);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  panel('#fffaf2', 17, 3.6, 2.6, [-4.2, 5, 4.6]);
  panel('#fff6e8', 15, 0.8, 6.5, [6.4, 2.4, 3.2]);
  panel('#d6bc96', 9, 1, 1, [3.4, -1.6, 6]);
  panel('#fff3e0', 5, 3.4, 0.5, [-1.2, -4.6, 5]);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(room, 0.008);
  pmrem.dispose();
  room.traverse((object) => {
    object.geometry?.dispose();
    object.material?.dispose();
  });
  return target;
}

/** The whole hero picture: sky, moving words, stars, and the glass orb that refracts them. */
export default function LiquidOrbCanvas({ scrollProgressRef }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      return undefined; // No WebGL: the hero copy still reads over the section background.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 5.2;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    let texture;
    const planeZ = -3;
    const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial());
    backdrop.position.z = planeZ;
    scene.add(backdrop);

    const environment = makeEnvironment(renderer);
    scene.environment = environment.texture;

    // Merged vertices share normals; without this every triangle is shaded flat and the glass looks jagged.
    const raw = new THREE.IcosahedronGeometry(1, 34);
    raw.deleteAttribute('uv');
    raw.deleteAttribute('normal');
    const geometry = mergeVertices(raw);
    raw.dispose();
    const base = Float32Array.from(geometry.attributes.position.array);
    geometry.computeVertexNormals();

    const material = new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      roughness: 0.03,
      transmission: 1,
      ior: 1.33,
      thickness: 1.5,
      dispersion: 0.45,
      attenuationColor: new THREE.Color('#e3c79f'),
      attenuationDistance: 5,
      emissive: '#a87c4c',
      emissiveIntensity: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
    });
    // Lit rim, so the edge glows instead of going dark.
    const rim = { value: 0 };
    material.onBeforeCompile = (shader) => {
      shader.uniforms.rim = rim;
      shader.fragmentShader = shader.fragmentShader
        .replace('void main() {', 'uniform float rim;\nvoid main() {')
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
          float facing = saturate(dot(normal, normalize(vViewPosition)));
          totalEmissiveRadiance += vec3(1.0, 0.84, 0.62) * rim * pow(1.0 - facing, 3.0);`
        );
    };
    const orb = new THREE.Mesh(geometry, material);
    scene.add(orb);

    const clouds = makeClouds();
    const stars = makeStars();
    let dots;
    let viewH = 1;
    let viewW = 1;
    let landing = { x: 0, y: 0, radius: 0.1 }; // where the orb rests as the dot of the "i"

    const resize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      const tan = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      viewH = tan * camera.position.z;
      viewW = viewH * camera.aspect;
      const backH = tan * (camera.position.z - planeZ);
      backdrop.scale.set(backH * camera.aspect, backH, 1);

      const scale = Math.min(Math.min(window.devicePixelRatio, 2), 2400 / Math.max(w, h));
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      texture?.dispose();
      texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.generateMipmaps = false;
      texture.minFilter = THREE.LinearFilter;
      backdrop.material.map = texture;
      backdrop.material.needsUpdate = true;

      const cell = Math.max(3, Math.round(canvas.height / 300));
      const tile = document.createElement('canvas');
      tile.width = cell;
      tile.height = cell;
      const tileCtx = tile.getContext('2d');
      tileCtx.fillStyle = '#000';
      tileCtx.fillRect(0, 0, Math.ceil(cell / 2), Math.ceil(cell / 3));
      dots = ctx.createPattern(tile, 'repeat');
    };

    // u: -1 entering lower right, 0 centred, +1 gone upper left.
    const place = (u, width) => {
      const { width: W, height: H } = canvas;
      ctx.translate(
        W * 0.5 - u * (W * 0.5 + width * 0.5) * 0.62,
        H * 0.5 + (u < 0 ? 0.36 * Math.abs(u) ** 1.25 : -0.3 * u ** 1.25) * H
      );
      ctx.rotate(THREE.MathUtils.degToRad(3 + 13 * u * u));
    };

    const drawWord = (word, progress, night) => {
      const u =
        progress < word.mid
          ? (progress - word.mid) / (word.mid - word.in)
          : (progress - word.mid) / (word.out - word.mid);
      if (u <= -1.35 || u >= 1) return;

      const { width: W, height: H } = canvas;
      const letters = [...word.text];
      const font = (index, size) => `${word.weights[index]} ${size}px ${DISPLAY}`;
      const measure = (size) =>
        letters.map((letter, index) => {
          ctx.font = font(index, size);
          return ctx.measureText(letter).width;
        });
      const sum = (widths) => widths.reduce((a, b) => a + b, 0);
      // All words share one size: the first fills the width, or overflows it on tall screens.
      const size = (100 * Math.max(W * 0.92, H * 0.78)) / drawWord.unit;
      const widths = measure(size);
      const width = sum(widths);

      ctx.save();
      place(u, width);
      ctx.globalAlpha = u > 0 ? clamp01(1 - u ** 0.9) : 1;
      const color = mixRgb(INK, CREAM, smooth(range(night, [0.25, 0.6])));
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      ctx.lineWidth = size * 0.014;
      ctx.lineJoin = 'round';
      const baseline = size * 0.35;
      let x = -width / 2;
      letters.forEach((letter, index) => {
        ctx.font = font(index, size);
        if (word.outlineFrom !== undefined && index >= word.outlineFrom) ctx.strokeText(letter, x, baseline);
        else ctx.fillText(letter, x, baseline);
        x += widths[index];
      });
      ctx.restore();
    };

    const measureFirstWord = () => {
      drawWord.unit = [...WORDS[0].text].reduce((total, letter, index) => {
        ctx.font = `${WORDS[0].weights[index]} 100px ${DISPLAY}`;
        return total + ctx.measureText(letter).width;
      }, 0);
    };

    const drawAlive = (progress) => {
      const { width: W, height: H } = canvas;
      ctx.font = `italic 400 100px ${SERIF}`;
      // Dotless i: the orb becomes the dot.
      const target = Math.min(W * 0.53 + Math.max(0, H - W) * 0.4, W * 0.82);
      const size = (100 * target) / ctx.measureText('al\u0131ve.').width;
      ctx.font = `italic 400 ${size}px ${SERIF}`;
      const width = ctx.measureText('al\u0131ve').width;
      const dot = size * 0.062;
      const left = -(width + dot * 2.4) / 2;
      const xHeight = ctx.measureText('\u0131').actualBoundingBoxAscent;
      const baseline = xHeight * 0.75;

      const radius = size * 0.19;
      landing = {
        x: (left + ctx.measureText('al').width + ctx.measureText('\u0131').width * 0.72) / W,
        y: -(baseline - xHeight - radius * 0.8) / H,
        radius: radius / H,
      };

      if (progress <= ALIVE.in) return;
      const u = -(1 - smooth(range(progress, [ALIVE.in, ALIVE.mid])));
      ctx.save();
      place(u, width);
      ctx.rotate(THREE.MathUtils.degToRad(-3 * (1 + u)));
      ctx.fillStyle = `rgb(${CREAM.join(",")})`;
      ctx.fillText('al\u0131ve', left, baseline);
      ctx.fillStyle = ACCENT;
      ctx.beginPath();
      ctx.arc(left + width + dot * 1.4, baseline - dot * 0.8, dot, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const draw = (progress, time) => {
      const { width: W, height: H } = canvas;
      const night = smooth(range(progress, NIGHT));

      const sky = ctx.createLinearGradient(0, 0, 0, H);
      SKY.forEach((stop) => sky.addColorStop(stop.at, skyColor(stop, night)));
      ctx.globalAlpha = 1;
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      if (night < 0.6) {
        ctx.globalAlpha = 1 - night / 0.6;
        const cloudW = Math.max(W, (H * 4) / 3);
        ctx.drawImage(clouds, (W - cloudW) / 2, 0, cloudW, H);
      }

      ctx.globalAlpha = mix(0.05, 0.3, night);
      ctx.fillStyle = dots;
      ctx.fillRect(0, 0, W, H);

      const starlight = range(night, [0.45, 1]);
      if (starlight > 0) {
        const px = Math.max(2, H / 200);
        ctx.fillStyle = '#fff8ec';
        stars.forEach((star) => {
          const twinkle = still ? 0.8 : 0.55 + 0.45 * Math.sin(time * star.speed + star.phase);
          ctx.globalAlpha = starlight * twinkle * clamp01((0.86 - star.y) * 4);
          ctx.fillRect(star.x * W, star.y * H, px, star.tall ? px * 2 : px);
        });
      }

      const ring = range(progress, RING);
      if (ring > 0 && ring < 1) {
        ctx.globalAlpha = 0.6 * (1 - ring);
        ctx.strokeStyle = ACCENT;
        ctx.lineWidth = Math.max(1.5, H / 600);
        ctx.beginPath();
        ctx.arc(W / 2, H / 2, H * mix(0.16, 0.62, ring), 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      WORDS.forEach((word) => drawWord(word, progress, night));
      ctx.globalAlpha = 1;
      drawAlive(progress);
      texture.needsUpdate = true;
    };

    const morph = (strength, time) => {
      const position = geometry.attributes.position;
      for (let i = 0; i < position.count; i++) {
        const x = base[i * 3];
        const y = base[i * 3 + 1];
        const z = base[i * 3 + 2];
        const wave =
          Math.sin(x * 2.6 + time * 1.1) * Math.cos(y * 2.3 - time * 0.9) +
          Math.sin(z * 3.1 + y * 1.7 + time * 1.3) * 0.6 +
          Math.cos((x + z) * 4.2 - time * 1.5) * 0.4 +
          Math.sin(x * 5.1 - y * 4.3 + time * 1.7) * 0.28;
        const k = 1 + wave * strength;
        position.setXYZ(i, x * k, y * k, z * k);
      }
      position.needsUpdate = true;
      geometry.computeVertexNormals();
    };

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (event) => {
      pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = 1 - (event.clientY / window.innerHeight) * 2;
    };

    let frame = 0;
    let started = 0;
    let previous = 0;
    let eased = scrollProgressRef.current;
    let drawnAt = { progress: NaN, time: 0 };

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      if (container.getBoundingClientRect().bottom < 0) return; // scrolled past
      if (!started) started = now;
      const time = (now - started) / 1000;
      const dt = Math.min(0.05, Math.max(0.001, (now - previous) / 1000));
      previous = now;

      const target = scrollProgressRef.current;
      eased = still ? target : mix(eased, target, 1 - Math.exp(-8 * dt));

      // On load the first word swings in and the orb grows, before any scrolling.
      const intro = still ? 1 : 1 - (1 - clamp01(time / INTRO_SECONDS)) ** 3;
      const progress = eased - 0.3 * (1 - intro) * (1 - range(eased, [0, 0.1]));

      const twinkling = !still && progress > NIGHT[0] && time - drawnAt.time > 0.1;
      if (Math.abs(progress - drawnAt.progress) > 0.0002 || Number.isNaN(drawnAt.progress) || twinkling) {
        draw(progress, time);
        drawnAt = { progress, time };
      }

      const settle = smooth(range(eased, SETTLE));
      // Clear glass by day; at night it glows from within.
      const dark = smooth(range(eased, NIGHT));
      material.emissiveIntensity = 0.16 * dark + 0.08 * settle;
      rim.value = mix(0.35, 0.6, dark);
      const peak = Math.sin(Math.PI * range(eased, [0.6, 0.95]));
      if (!still) morph(mix(0.024, 0.045, range(eased, [0, 0.6])) + peak * 0.05, time);

      const grow = still ? 1 : smooth(clamp01((time - 0.25) / 1.3));
      const big = Math.min(0.235 * viewH, 0.31 * viewW) * (1 + peak * 0.1);
      orb.scale.setScalar(Math.max(0.0001, mix(big, landing.radius * viewH, settle) * grow));

      pointer.x = mix(pointer.x, pointer.tx, 0.05);
      pointer.y = mix(pointer.y, pointer.ty, 0.05);
      const sway = still ? 0 : 1 - settle * 0.85;
      orb.position.x = mix(0, landing.x * viewW, settle) + pointer.x * 0.12 * sway;
      orb.position.y = mix(0.02 * viewH, landing.y * viewH, settle) + pointer.y * 0.1 * sway;

      renderer.render(scene, camera);
    };

    const onResize = () => {
      resize();
      measureFirstWord();
      drawnAt = { progress: NaN, time: 0 };
    };

    let disposed = false;
    // Canvas text doesn't trigger web font loading, so ask for the faces before the first draw.
    Promise.allSettled([
      document.fonts.load(`100 100px ${DISPLAY}`, 'ENG'),
      document.fonts.load(`900 100px ${DISPLAY}`, 'ENG'),
      document.fonts.load(`italic 400 100px ${SERIF}`, 'al\u0131ve'),
    ]).then(() => {
      if (disposed) return;
      onResize();
      window.addEventListener('resize', onResize);
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      frame = requestAnimationFrame(tick);
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      geometry.dispose();
      material.dispose();
      backdrop.geometry.dispose();
      backdrop.material.dispose();
      texture?.dispose();
      environment.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [scrollProgressRef]);

  return <div ref={containerRef} aria-hidden="true" className="absolute inset-0 pointer-events-none" />;
}
