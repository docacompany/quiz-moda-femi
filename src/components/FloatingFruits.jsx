import { useEffect, useMemo, useRef, useState } from 'react';

function Strawberry({ className = '', delay = '0s' }) {
  return (
    <svg className={className} style={{ animationDelay: delay }} viewBox="0 0 120 140" fill="none">
      <path d="M60 12c31 5 52 28 50 60-2 35-31 60-50 66-19-6-48-31-50-66C8 40 29 17 60 12Z" fill="url(#strawberryBody)" />
      <path d="M60 12c17 2 31 10 40 22-15-5-32-3-50 6-13 7-23 18-30 32C8 40 29 17 60 12Z" fill="rgba(238,224,198,.16)" />
      <path d="M35 12 49 0l11 17L74 1l7 19 22-4-16 17 18 11-25 2-8 19-13-17-21 15 7-24-24-7 25-7L35 12Z" fill="url(#leafGradient)" />
      {[
        [38, 50], [58, 46], [78, 55], [48, 72], [70, 78], [60, 99], [37, 94], [86, 94],
      ].map(([cx, cy]) => (
        <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx="3" ry="5" fill="rgba(238,224,198,.58)" transform={`rotate(18 ${cx} ${cy})`} />
      ))}
      <defs>
        <linearGradient id="strawberryBody" x1="26" y1="27" x2="94" y2="129" gradientUnits="userSpaceOnUse">
          <stop stopColor="#c85c51" />
          <stop offset=".48" stopColor="#a2473f" />
          <stop offset="1" stopColor="#4b1715" />
        </linearGradient>
        <linearGradient id="leafGradient" x1="28" y1="0" x2="88" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8aa464" />
          <stop offset="1" stopColor="#334827" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Pineapple({ className = '', delay = '0s' }) {
  return (
    <svg className={className} style={{ animationDelay: delay }} viewBox="0 0 140 210" fill="none">
      <path d="M70 69c31 0 52 26 52 68s-20 67-52 67-52-25-52-67 21-68 52-68Z" fill="url(#pineappleBody)" opacity=".9" />
      <path d="M70 69c22 0 39 13 47 36-31-10-61-4-91 18 4-33 22-54 44-54Z" fill="rgba(238,224,198,.13)" />
      <path d="M28 105c22 26 49 54 84 78M112 105c-22 26-49 54-84 78M22 138h96M36 84c22 26 43 51 64 92M104 84c-22 26-43 51-64 92" stroke="rgba(51,72,39,.48)" strokeWidth="4" />
      <path d="M67 79C49 56 36 40 20 25c22 1 37 9 49 25-2-18 0-34 6-50 10 18 14 36 11 54 13-18 29-29 49-34-9 20-21 38-41 55 17-7 31-6 44 3-21 10-44 10-71 1Z" fill="url(#pineappleLeaves)" />
      <defs>
        <linearGradient id="pineappleBody" x1="30" y1="72" x2="113" y2="201" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f0c777" />
          <stop offset=".52" stopColor="#a2473f" />
          <stop offset="1" stopColor="#43201a" />
        </linearGradient>
        <linearGradient id="pineappleLeaves" x1="20" y1="0" x2="134" y2="86" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8ea766" />
          <stop offset="1" stopColor="#27381f" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function BerryCluster({ className = '', delay = '0s' }) {
  const berries = [
    [42, 54, 25], [67, 46, 22], [78, 72, 25], [51, 80, 23], [33, 74, 17],
  ];

  return (
    <svg className={className} style={{ animationDelay: delay }} viewBox="0 0 120 120" fill="none">
      <path d="M36 30c18-12 36-14 58-7-22 3-39 13-52 30" stroke="rgba(142,164,100,.65)" strokeWidth="7" strokeLinecap="round" />
      <path d="M32 28c-9-13-4-22 12-26 3 14-1 23-12 26Z" fill="url(#berryLeaf)" />
      {berries.map(([cx, cy, r]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r={r} fill="url(#berryBody)" />
          <circle cx={cx - r * 0.32} cy={cy - r * 0.35} r={r * 0.22} fill="rgba(238,224,198,.62)" />
        </g>
      ))}
      <defs>
        <radialGradient id="berryBody" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(48 43) rotate(55) scale(64)">
          <stop stopColor="#d86b62" />
          <stop offset=".54" stopColor="#a2473f" />
          <stop offset="1" stopColor="#3c1210" />
        </radialGradient>
        <linearGradient id="berryLeaf" x1="25" y1="0" x2="44" y2="31" gradientUnits="userSpaceOnUse">
          <stop stopColor="#829c5d" />
          <stop offset="1" stopColor="#334827" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function IceCrystal({ className = '', delay = '0s' }) {
  return (
    <svg className={className} style={{ animationDelay: delay }} viewBox="0 0 80 80" fill="none">
      <path d="M40 5v70M5 40h70M16 16l48 48M64 16 16 64" stroke="rgba(238,224,198,.42)" strokeWidth="3" strokeLinecap="round" />
      <path d="M40 13 30 23M40 13l10 10M40 67 30 57M40 67l10-10M13 40l10-10M13 40l10 10M67 40 57 30M67 40 57 50" stroke="rgba(233,233,233,.34)" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="40" cy="40" r="5" fill="rgba(238,224,198,.22)" />
    </svg>
  );
}

function Leaf({ className = '', delay = '0s' }) {
  return (
    <svg className={className} style={{ animationDelay: delay }} viewBox="0 0 110 70" fill="none">
      <path d="M7 58C39 8 72-2 104 10 78 55 42 77 7 58Z" fill="url(#singleLeaf)" />
      <path d="M13 55c27-22 55-35 86-43" stroke="rgba(238,224,198,.22)" strokeWidth="3" strokeLinecap="round" />
      <defs>
        <linearGradient id="singleLeaf" x1="8" y1="58" x2="101" y2="8" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1f2e19" />
          <stop offset=".48" stopColor="#334827" />
          <stop offset="1" stopColor="#7e9560" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const iceParticles = Array.from({ length: 18 }, (_, index) => ({
  left: `${8 + ((index * 17) % 86)}%`,
  top: `${6 + ((index * 23) % 88)}%`,
  size: 2 + (index % 4),
  delay: `${index * -0.8}s`,
}));

const fruitComponents = {
  strawberry: Strawberry,
  pineapple: Pineapple,
  berries: BerryCluster,
  ice: IceCrystal,
  leaf: Leaf,
};

const desktopFruitConfig = [
  {
    id: 'strawberry-top',
    type: 'strawberry',
    xRatio: 0.82,
    yRatio: 0.1,
    vx: -32,
    vy: 22,
    size: 112,
    rotation: -8,
    rotationSpeed: 2.8,
    opacity: 0.78,
    blur: 0,
    depth: 'crisp',
  },
  {
    id: 'pineapple-depth',
    type: 'pineapple',
    xRatio: 0.94,
    yRatio: 0.7,
    vx: 18,
    vy: -16,
    size: 220,
    rotation: 6,
    rotationSpeed: -1.2,
    opacity: 0.34,
    blur: 2.2,
    depth: 'depth',
  },
  {
    id: 'berries-left',
    type: 'berries',
    xRatio: 0.06,
    yRatio: 0.34,
    vx: 26,
    vy: 18,
    size: 92,
    rotation: 12,
    rotationSpeed: 2,
    opacity: 0.6,
    blur: 0,
    depth: 'crisp',
  },
  {
    id: 'strawberry-depth',
    type: 'strawberry',
    xRatio: 0.02,
    yRatio: 0.72,
    vx: 20,
    vy: -18,
    size: 250,
    rotation: 18,
    rotationSpeed: -0.9,
    opacity: 0.24,
    blur: 4,
    depth: 'depth',
  },
  {
    id: 'berries-right',
    type: 'berries',
    xRatio: 0.73,
    yRatio: 0.58,
    vx: -23,
    vy: -20,
    size: 74,
    rotation: -14,
    rotationSpeed: 1.7,
    opacity: 0.38,
    blur: 1,
    depth: 'soft',
  },
  {
    id: 'ice-left',
    type: 'ice',
    xRatio: 0.27,
    yRatio: 0.82,
    vx: 18,
    vy: -26,
    size: 58,
    rotation: 0,
    rotationSpeed: 5,
    opacity: 0.44,
    blur: 0,
    depth: 'ice',
  },
  {
    id: 'ice-top',
    type: 'ice',
    xRatio: 0.68,
    yRatio: 0.16,
    vx: -20,
    vy: 15,
    size: 48,
    rotation: 20,
    rotationSpeed: -3.4,
    opacity: 0.34,
    blur: 0,
    depth: 'ice',
  },
  {
    id: 'leaf-side',
    type: 'leaf',
    xRatio: 0.14,
    yRatio: 0.12,
    vx: 16,
    vy: 18,
    size: 96,
    rotation: -20,
    rotationSpeed: 1,
    opacity: 0.32,
    blur: 0.5,
    depth: 'soft',
  },
];

const mobileFruitConfig = [
  {
    id: 'strawberry-mobile',
    type: 'strawberry',
    xRatio: 0.76,
    yRatio: 0.1,
    vx: -18,
    vy: 14,
    size: 76,
    rotation: -8,
    rotationSpeed: 1.8,
    opacity: 0.66,
    blur: 0,
    depth: 'crisp',
  },
  {
    id: 'berries-mobile',
    type: 'berries',
    xRatio: 0.05,
    yRatio: 0.62,
    vx: 16,
    vy: -12,
    size: 64,
    rotation: 12,
    rotationSpeed: -1.4,
    opacity: 0.38,
    blur: 1,
    depth: 'soft',
  },
  {
    id: 'pineapple-mobile',
    type: 'pineapple',
    xRatio: 0.76,
    yRatio: 0.75,
    vx: -12,
    vy: -10,
    size: 136,
    rotation: 4,
    rotationSpeed: 0.8,
    opacity: 0.2,
    blur: 3,
    depth: 'depth',
  },
  {
    id: 'ice-mobile',
    type: 'ice',
    xRatio: 0.18,
    yRatio: 0.18,
    vx: 14,
    vy: 12,
    size: 42,
    rotation: 0,
    rotationSpeed: 3,
    opacity: 0.32,
    blur: 0,
    depth: 'ice',
  },
];

function getViewport() {
  return {
    width: window.innerWidth || document.documentElement.clientWidth || 1280,
    height: window.innerHeight || document.documentElement.clientHeight || 720,
  };
}

export default function FloatingFruits({ phase = 0 }) {
  const fruitRefs = useRef(new Map());
  const animationRef = useRef(null);
  const fruitsRef = useRef([]);
  const viewportRef = useRef({ width: 1280, height: 720 });
  const lastFrameRef = useRef(0);
  const [isMobile, setIsMobile] = useState(false);

  const fruitConfig = useMemo(() => (isMobile ? mobileFruitConfig : desktopFruitConfig), [isMobile]);
  const phaseStyle = {
    '--phase-x': `${phase * 3}px`,
    '--phase-y': `${phase * -2}px`,
  };

  useEffect(() => {
    const syncViewport = () => {
      if (typeof window === 'undefined') return;
      const viewport = getViewport();
      viewportRef.current = viewport;
      setIsMobile(viewport.width < 720);
    };

    syncViewport();
    window.addEventListener('resize', syncViewport);

    return () => window.removeEventListener('resize', syncViewport);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    const speedMultiplier = isMobile ? 0.72 : 1;

    fruitsRef.current = fruitConfig.map((fruit) => {
      const maxX = Math.max(viewport.width - fruit.size, 0);
      const maxY = Math.max(viewport.height - fruit.size, 0);

      return {
        ...fruit,
        x: Math.min(Math.max(viewport.width * fruit.xRatio, 0), maxX),
        y: Math.min(Math.max(viewport.height * fruit.yRatio, 0), maxY),
        vx: fruit.vx * speedMultiplier,
        vy: fruit.vy * speedMultiplier,
      };
    });

    const renderFruit = (fruit) => {
      const node = fruitRefs.current.get(fruit.id);
      if (!node) return;

      node.style.transform = `translate3d(${fruit.x}px, ${fruit.y}px, 0) rotate(${fruit.rotation}deg)`;
    };

    const tick = (timestamp) => {
      const viewportNow = viewportRef.current;
      const previous = lastFrameRef.current || timestamp;
      const delta = Math.min((timestamp - previous) / 1000, 0.05);
      lastFrameRef.current = timestamp;

      fruitsRef.current.forEach((fruit) => {
        fruit.x += fruit.vx * delta;
        fruit.y += fruit.vy * delta;
        fruit.rotation += fruit.rotationSpeed * delta;

        const maxX = Math.max(viewportNow.width - fruit.size, 0);
        const maxY = Math.max(viewportNow.height - fruit.size, 0);

        if (fruit.x <= 0) {
          fruit.x = 0;
          fruit.vx = Math.abs(fruit.vx);
        } else if (fruit.x >= maxX) {
          fruit.x = maxX;
          fruit.vx = -Math.abs(fruit.vx);
        }

        if (fruit.y <= 0) {
          fruit.y = 0;
          fruit.vy = Math.abs(fruit.vy);
        } else if (fruit.y >= maxY) {
          fruit.y = maxY;
          fruit.vy = -Math.abs(fruit.vy);
        }

        renderFruit(fruit);
      });

      animationRef.current = window.requestAnimationFrame(tick);
    };

    lastFrameRef.current = 0;
    fruitsRef.current.forEach(renderFruit);
    animationRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (animationRef.current) {
        window.cancelAnimationFrame(animationRef.current);
      }
    };
  }, [fruitConfig, isMobile]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(30,30,30,0.98),rgba(10,15,10,0.96)_48%,rgba(30,30,30,0.99))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(162,71,63,0.34),transparent_27%),radial-gradient(circle_at_82%_12%,rgba(238,224,198,0.15),transparent_25%),radial-gradient(circle_at_50%_95%,rgba(51,72,39,0.68),transparent_48%)] driftFruit" />
      <div className="absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-doca-guava/18 pulseGlow md:h-[34rem] md:w-[34rem]" />
      <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-doca-green/36 pulseGlow md:h-[38rem] md:w-[38rem]" style={{ animationDelay: '-2s' }} />
      <div className="absolute inset-0 cold-mist" />
      <div className="absolute inset-0 cold-particles" />

      {fruitConfig.map((fruit) => {
        const FruitComponent = fruitComponents[fruit.type];

        return (
          <div
            key={fruit.id}
            ref={(node) => {
              if (node) {
                fruitRefs.current.set(fruit.id, node);
              } else {
                fruitRefs.current.delete(fruit.id);
              }
            }}
            className={`moving-fruit-shell fruit-${fruit.depth} absolute left-0 top-0`}
            style={{
              width: `${fruit.size}px`,
              height: `${fruit.size}px`,
              opacity: fruit.opacity,
              filter: `blur(${fruit.blur}px) drop-shadow(0 24px 44px rgba(0, 0, 0, 0.48)) drop-shadow(0 0 20px rgba(238, 224, 198, 0.08))`,
            }}
          >
            <FruitComponent className="h-full w-full" />
          </div>
        );
      })}

      <div className="absolute inset-0" style={phaseStyle}>
        {iceParticles.map((particle, index) => (
          <span
            key={`${particle.left}-${particle.top}`}
            className="iceParticle absolute rounded-full bg-doca-sand/45 shadow-[0_0_12px_rgba(238,224,198,0.45)]"
            style={{
              left: particle.left,
              top: particle.top,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDelay: particle.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
}
