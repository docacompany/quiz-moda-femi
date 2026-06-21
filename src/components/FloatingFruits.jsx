import { useEffect, useMemo, useRef, useState } from 'react';

function DressSilhouette({ className = '', delay = '0s' }) {
  return (
    <svg className={className} style={{ animationDelay: delay }} viewBox="0 0 130 160" fill="none">
      <path d="M65 8c15 0 24 9 27 25l22 101c3 13-8 20-49 20s-52-7-49-20L38 33C41 17 50 8 65 8Z" fill="url(#dressBody)" />
      <path d="M43 36c12 10 32 11 45 0l5 23c-17 10-39 10-56 0l6-23Z" fill="rgba(238,224,198,.18)" />
      <path d="M45 31c4 13 11 22 20 28 9-6 16-15 20-28" stroke="rgba(238,224,198,.62)" strokeWidth="4" strokeLinecap="round" />
      <path d="M34 92c22 14 44 19 68 0M28 118c25 15 49 20 74 0" stroke="rgba(238,224,198,.24)" strokeWidth="3" strokeLinecap="round" />
      <defs>
        <linearGradient id="dressBody" x1="25" y1="14" x2="105" y2="151" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f0d6c8" />
          <stop offset=".44" stopColor="#a2473f" />
          <stop offset="1" stopColor="#401514" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Hanger({ className = '', delay = '0s' }) {
  return (
    <svg className={className} style={{ animationDelay: delay }} viewBox="0 0 150 100" fill="none">
      <path d="M76 27c12-1 20-7 20-15C96 5 89 1 80 4c-8 2-13 8-13 17" stroke="rgba(238,224,198,.72)" strokeWidth="7" strokeLinecap="round" />
      <path d="M75 29 17 78c-6 5-2 15 6 15h104c8 0 12-10 6-15L75 29Z" stroke="url(#hangerStroke)" strokeWidth="8" strokeLinejoin="round" />
      <path d="M37 79h76" stroke="rgba(238,224,198,.36)" strokeWidth="5" strokeLinecap="round" />
      <defs>
        <linearGradient id="hangerStroke" x1="18" y1="31" x2="135" y2="92" gradientUnits="userSpaceOnUse">
          <stop stopColor="#eee0c6" />
          <stop offset=".55" stopColor="#a2473f" />
          <stop offset="1" stopColor="#334827" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function FabricRibbon({ className = '', delay = '0s' }) {
  return (
    <svg className={className} style={{ animationDelay: delay }} viewBox="0 0 170 110" fill="none">
      <path d="M7 72c36-55 72 26 112-28 14-19 28-25 44-20-36 58-72-23-114 29C34 72 20 78 7 72Z" fill="url(#fabricRibbon)" />
      <path d="M19 67c28-25 55 3 80-13 21-13 32-31 51-28" stroke="rgba(238,224,198,.28)" strokeWidth="4" strokeLinecap="round" />
      <path d="M43 83c20-13 39-13 58 0" stroke="rgba(238,224,198,.18)" strokeWidth="3" strokeLinecap="round" />
      <defs>
        <linearGradient id="fabricRibbon" x1="10" y1="75" x2="160" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#334827" />
          <stop offset=".5" stopColor="#a2473f" />
          <stop offset="1" stopColor="#eee0c6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function PriceTag({ className = '', delay = '0s' }) {
  return (
    <svg className={className} style={{ animationDelay: delay }} viewBox="0 0 120 120" fill="none">
      <path d="M15 52 52 15h46c4 0 7 3 7 7v46l-37 37c-5 5-13 5-18 0L15 70c-5-5-5-13 0-18Z" fill="url(#tagBody)" />
      <circle cx="83" cy="37" r="9" fill="#1e1e1e" opacity=".82" />
      <path d="M40 66h38M40 82h25" stroke="rgba(238,224,198,.58)" strokeWidth="6" strokeLinecap="round" />
      <defs>
        <linearGradient id="tagBody" x1="15" y1="18" x2="103" y2="104" gradientUnits="userSpaceOnUse">
          <stop stopColor="#eee0c6" />
          <stop offset=".46" stopColor="#a2473f" />
          <stop offset="1" stopColor="#321213" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Sparkle({ className = '', delay = '0s' }) {
  return (
    <svg className={className} style={{ animationDelay: delay }} viewBox="0 0 80 80" fill="none">
      <path d="M40 4 50 30l26 10-26 10-10 26-10-26L4 40l26-10L40 4Z" fill="rgba(238,224,198,.56)" />
      <path d="M40 18 46 34l16 6-16 6-6 16-6-16-16-6 16-6 6-16Z" fill="rgba(162,71,63,.72)" />
    </svg>
  );
}

const fashionParticles = Array.from({ length: 18 }, (_, index) => ({
  left: `${8 + ((index * 17) % 86)}%`,
  top: `${6 + ((index * 23) % 88)}%`,
  size: 2 + (index % 4),
  delay: `${index * -0.8}s`,
}));

const fashionComponents = {
  dress: DressSilhouette,
  hanger: Hanger,
  fabric: FabricRibbon,
  tag: PriceTag,
  sparkle: Sparkle,
};

const desktopFashionConfig = [
  {
    id: 'dress-top',
    type: 'dress',
    xRatio: 0.82,
    yRatio: 0.08,
    vx: -26,
    vy: 18,
    size: 118,
    rotation: -8,
    rotationSpeed: 2.2,
    opacity: 0.76,
    blur: 0,
    depth: 'crisp',
  },
  {
    id: 'fabric-depth',
    type: 'fabric',
    xRatio: 0.88,
    yRatio: 0.68,
    vx: 16,
    vy: -14,
    size: 250,
    rotation: 8,
    rotationSpeed: -1,
    opacity: 0.28,
    blur: 3,
    depth: 'depth',
  },
  {
    id: 'hanger-left',
    type: 'hanger',
    xRatio: 0.05,
    yRatio: 0.28,
    vx: 22,
    vy: 16,
    size: 118,
    rotation: 12,
    rotationSpeed: 1.6,
    opacity: 0.58,
    blur: 0,
    depth: 'crisp',
  },
  {
    id: 'dress-depth',
    type: 'dress',
    xRatio: 0.02,
    yRatio: 0.72,
    vx: 18,
    vy: -16,
    size: 246,
    rotation: 18,
    rotationSpeed: -0.8,
    opacity: 0.22,
    blur: 4,
    depth: 'depth',
  },
  {
    id: 'tag-right',
    type: 'tag',
    xRatio: 0.72,
    yRatio: 0.56,
    vx: -20,
    vy: -18,
    size: 82,
    rotation: -14,
    rotationSpeed: 1.5,
    opacity: 0.42,
    blur: 1,
    depth: 'soft',
  },
  {
    id: 'sparkle-left',
    type: 'sparkle',
    xRatio: 0.27,
    yRatio: 0.82,
    vx: 15,
    vy: -22,
    size: 54,
    rotation: 0,
    rotationSpeed: 4,
    opacity: 0.42,
    blur: 0,
    depth: 'ice',
  },
  {
    id: 'sparkle-top',
    type: 'sparkle',
    xRatio: 0.66,
    yRatio: 0.16,
    vx: -18,
    vy: 13,
    size: 44,
    rotation: 20,
    rotationSpeed: -3,
    opacity: 0.34,
    blur: 0,
    depth: 'ice',
  },
  {
    id: 'fabric-side',
    type: 'fabric',
    xRatio: 0.12,
    yRatio: 0.1,
    vx: 14,
    vy: 16,
    size: 112,
    rotation: -20,
    rotationSpeed: 0.8,
    opacity: 0.34,
    blur: 0.5,
    depth: 'soft',
  },
];

const mobileFashionConfig = [
  {
    id: 'dress-mobile',
    type: 'dress',
    xRatio: 0.74,
    yRatio: 0.09,
    vx: -16,
    vy: 12,
    size: 78,
    rotation: -8,
    rotationSpeed: 1.6,
    opacity: 0.66,
    blur: 0,
    depth: 'crisp',
  },
  {
    id: 'hanger-mobile',
    type: 'hanger',
    xRatio: 0.05,
    yRatio: 0.62,
    vx: 14,
    vy: -11,
    size: 74,
    rotation: 12,
    rotationSpeed: -1.2,
    opacity: 0.38,
    blur: 1,
    depth: 'soft',
  },
  {
    id: 'fabric-mobile',
    type: 'fabric',
    xRatio: 0.68,
    yRatio: 0.76,
    vx: -11,
    vy: -9,
    size: 150,
    rotation: 4,
    rotationSpeed: 0.7,
    opacity: 0.22,
    blur: 3,
    depth: 'depth',
  },
  {
    id: 'sparkle-mobile',
    type: 'sparkle',
    xRatio: 0.18,
    yRatio: 0.18,
    vx: 12,
    vy: 10,
    size: 40,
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
  const elementRefs = useRef(new Map());
  const animationRef = useRef(null);
  const elementsRef = useRef([]);
  const viewportRef = useRef({ width: 1280, height: 720 });
  const lastFrameRef = useRef(0);
  const [isMobile, setIsMobile] = useState(false);

  const fashionConfig = useMemo(() => (isMobile ? mobileFashionConfig : desktopFashionConfig), [isMobile]);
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

    elementsRef.current = fashionConfig.map((element) => {
      const maxX = Math.max(viewport.width - element.size, 0);
      const maxY = Math.max(viewport.height - element.size, 0);

      return {
        ...element,
        x: Math.min(Math.max(viewport.width * element.xRatio, 0), maxX),
        y: Math.min(Math.max(viewport.height * element.yRatio, 0), maxY),
        vx: element.vx * speedMultiplier,
        vy: element.vy * speedMultiplier,
      };
    });

    const renderElement = (element) => {
      const node = elementRefs.current.get(element.id);
      if (!node) return;

      node.style.transform = `translate3d(${element.x}px, ${element.y}px, 0) rotate(${element.rotation}deg)`;
    };

    const tick = (timestamp) => {
      const viewportNow = viewportRef.current;
      const previous = lastFrameRef.current || timestamp;
      const delta = Math.min((timestamp - previous) / 1000, 0.05);
      lastFrameRef.current = timestamp;

      elementsRef.current.forEach((element) => {
        element.x += element.vx * delta;
        element.y += element.vy * delta;
        element.rotation += element.rotationSpeed * delta;

        const maxX = Math.max(viewportNow.width - element.size, 0);
        const maxY = Math.max(viewportNow.height - element.size, 0);

        if (element.x <= 0) {
          element.x = 0;
          element.vx = Math.abs(element.vx);
        } else if (element.x >= maxX) {
          element.x = maxX;
          element.vx = -Math.abs(element.vx);
        }

        if (element.y <= 0) {
          element.y = 0;
          element.vy = Math.abs(element.vy);
        } else if (element.y >= maxY) {
          element.y = maxY;
          element.vy = -Math.abs(element.vy);
        }

        renderElement(element);
      });

      animationRef.current = window.requestAnimationFrame(tick);
    };

    lastFrameRef.current = 0;
    elementsRef.current.forEach(renderElement);
    animationRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (animationRef.current) {
        window.cancelAnimationFrame(animationRef.current);
      }
    };
  }, [fashionConfig, isMobile]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(30,30,30,0.98),rgba(18,22,18,0.96)_48%,rgba(30,30,30,0.99))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(162,71,63,0.36),transparent_27%),radial-gradient(circle_at_82%_12%,rgba(238,224,198,0.16),transparent_25%),radial-gradient(circle_at_50%_95%,rgba(51,72,39,0.56),transparent_48%)] driftFruit" />
      <div className="absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-doca-guava/18 pulseGlow md:h-[34rem] md:w-[34rem]" />
      <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-doca-green/30 pulseGlow md:h-[38rem] md:w-[38rem]" style={{ animationDelay: '-2s' }} />
      <div className="absolute inset-0 cold-mist" />
      <div className="absolute inset-0 cold-particles" />

      {fashionConfig.map((element) => {
        const FashionComponent = fashionComponents[element.type];

        return (
          <div
            key={element.id}
            ref={(node) => {
              if (node) {
                elementRefs.current.set(element.id, node);
              } else {
                elementRefs.current.delete(element.id);
              }
            }}
            className={`moving-fruit-shell fruit-${element.depth} absolute left-0 top-0`}
            style={{
              width: `${element.size}px`,
              height: `${element.size}px`,
              opacity: element.opacity,
              filter: `blur(${element.blur}px) drop-shadow(0 24px 44px rgba(0, 0, 0, 0.48)) drop-shadow(0 0 20px rgba(238, 224, 198, 0.08))`,
            }}
          >
            <FashionComponent className="h-full w-full" />
          </div>
        );
      })}

      <div className="absolute inset-0" style={phaseStyle}>
        {fashionParticles.map((particle) => (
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
