import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initHeroCanvas } from '../webgl/heroCanvas';
import {
  BLEND_META,
  BLEND_ORDER,
  BlendId,
} from '../data/catalog';
import { PRODUCT_IMAGES, SHOWCASE_STAGES } from '../data/media';
import { RoutePath } from '../utils/router';

interface HomePageProps {
  theme: 'light' | 'dark';
  blend: BlendId;
  onSelectBlend: (blend: BlendId) => void;
  onNavigate: (path: RoutePath) => void;
}

export function HomePage({
  theme,
  blend,
  onSelectBlend,
  onNavigate,
}: HomePageProps) {
  const [activeStage, setActiveStage] = useState<number>(0);
  const [captionBlur, setCaptionBlur] = useState<boolean>(false);
  const [splitPct, setSplitPct] = useState<number>(50);
  const [splitAnimate, setSplitAnimate] = useState<boolean>(false);

  const heroCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const heroStageRef = useRef<HTMLDivElement | null>(null);
  const tiltWrapRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const showcaseHostRef = useRef<HTMLDivElement | null>(null);
  const showcaseRef = useRef<HTMLElement | null>(null);
  const frameRefs = useRef<(HTMLElement | null)[]>([]);
  const compWrapRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const stageIdxRef = useRef<number>(0);
  const stageTimerRef = useRef<number | null>(null);

  const activeBlend = BLEND_META[blend];
  const jarFilter =
    theme === 'dark' ? activeBlend.imageFilterDark : activeBlend.imageFilterLight;

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const cleanupHeroGl = initHeroCanvas(heroCanvasRef.current);

    let targetRotX = 0;
    let targetRotY = 0;
    let curRotX = 0;
    let curRotY = 0;
    let velX = 0;
    let velY = 0;
    let tiltTicker: (() => void) | null = null;

    const heroStage = heroStageRef.current;
    const onHeroMove = (e: PointerEvent) => {
      if (!heroStage) return;
      const rect = heroStage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRotY = nx * 12;
      targetRotX = -ny * 9;
    };
    const onHeroLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
    };

    if (heroStage && tiltWrapRef.current && !prefersReduced) {
      heroStage.addEventListener('pointermove', onHeroMove);
      heroStage.addEventListener('pointerleave', onHeroLeave);
      tiltTicker = () => {
        const ax = (targetRotX - curRotX) * 0.08;
        const ay = (targetRotY - curRotY) * 0.08;
        velX = (velX + ax) * 0.82;
        velY = (velY + ay) * 0.82;
        curRotX += velX;
        curRotY += velY;
        if (tiltWrapRef.current) {
          tiltWrapRef.current.style.transform = `rotateX(${curRotX.toFixed(2)}deg) rotateY(${curRotY.toFixed(2)}deg)`;
        }
        if (shadowRef.current) {
          shadowRef.current.style.transform = `translateX(${(-curRotY * 1.4).toFixed(1)}px) scale(${1 - Math.abs(curRotX) * 0.01})`;
        }
      };
      gsap.ticker.add(tiltTicker);
    }

    return () => {
      cleanupHeroGl();
      if (tiltTicker) gsap.ticker.remove(tiltTicker);
      heroStage?.removeEventListener('pointermove', onHeroMove);
      heroStage?.removeEventListener('pointerleave', onHeroLeave);
    };
  }, []);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const gsapCtx = gsap.context(() => {
      const frames = frameRefs.current.filter(
        (el): el is HTMLElement => el !== null
      );
      if (showcaseRef.current && frames.length === SHOWCASE_STAGES.length) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: showcaseRef.current,
            start: 'top top',
            end: '+=240%',
            pin: true,
            scrub: 0.65,
            onUpdate: (self: { progress: number }) => {
              const t = self.progress * 3.5;
              let nextIdx = 0;
              if (t >= 3.07) nextIdx = 3;
              else if (t >= 2.02) nextIdx = 2;
              else if (t >= 0.97) nextIdx = 1;

              if (nextIdx !== stageIdxRef.current) {
                stageIdxRef.current = nextIdx;
                setCaptionBlur(true);
                if (stageTimerRef.current !== null) {
                  window.clearTimeout(stageTimerRef.current);
                }
                stageTimerRef.current = window.setTimeout(() => {
                  stageTimerRef.current = null;
                  setActiveStage(nextIdx);
                  setCaptionBlur(false);
                }, 100);
              }
            },
          },
        });

        const wipeStarts = [0.25, 1.3, 2.35];
        frames.forEach((frame, i) => {
          if (i === 0) return;
          tl.fromTo(
            frame,
            { clipPath: 'inset(0 0 0 100%)' },
            { clipPath: 'inset(0 0 0 0%)', ease: 'none', duration: 0.8 },
            wipeStarts[i - 1]
          );
        });
        tl.set({}, {}, 3.5);
      }
    }, showcaseHostRef);

    ScrollTrigger.refresh();

    return () => {
      if (stageTimerRef.current !== null) {
        window.clearTimeout(stageTimerRef.current);
        stageTimerRef.current = null;
      }
      gsapCtx.revert();
    };
  }, []);

  const selectStage = (idx: number) => {
    stageIdxRef.current = idx;
    setCaptionBlur(true);
    if (stageTimerRef.current !== null) {
      window.clearTimeout(stageTimerRef.current);
    }
    stageTimerRef.current = window.setTimeout(() => {
      stageTimerRef.current = null;
      setActiveStage(idx);
      setCaptionBlur(false);
    }, 110);
    frameRefs.current.forEach((frame, i) => {
      if (!frame) return;
      frame.style.clipPath =
        i <= idx ? 'inset(0 0 0 0%)' : 'inset(0 0 0 100%)';
    });
  };

  const updateSplit = (pct: number, animate: boolean) => {
    const clamped = Math.max(0, Math.min(100, pct));
    setSplitAnimate(animate);
    setSplitPct(clamped);
  };

  const handleCompPointerDown = (e: {
    currentTarget: HTMLDivElement;
    pointerId: number;
    clientX: number;
  }) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = e.currentTarget.getBoundingClientRect();
    updateSplit(((e.clientX - rect.left) / rect.width) * 100, false);
  };

  const handleCompPointerMove = (e: {
    currentTarget: HTMLDivElement;
    clientX: number;
  }) => {
    if (!isDraggingRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    updateSplit(((e.clientX - rect.left) / rect.width) * 100, false);
  };

  const handleCompPointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <>
      <section id="hero" className="hero">
        <canvas
          ref={heroCanvasRef}
          id="hero-gl-canvas"
          className="hero-canvas"
          data-testid="hero-webgl-canvas"
          aria-hidden="true"
        />

        <div className="container hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title">Slow-cooked for heat.</h1>
            <p className="hero-sub">
              A rich Ghanaian shito made for rice, plantains, and everyday
              meals, cooked slowly with pepper, ginger, garlic, and toasted
              spices.
            </p>

            <div className="hero-actions">
              <a
                href="#/shop"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/shop');
                }}
              >
                Shop Shito
              </a>
              <a
                href="#/story"
                className="btn btn-ghost"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/story');
                }}
              >
                Our Story
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 256 256"
                  fill="none"
                  aria-hidden="true"
                >
                  <line
                    x1="64"
                    y1="64"
                    x2="192"
                    y2="192"
                    stroke="currentColor"
                    strokeWidth="20"
                    strokeLinecap="round"
                  />
                  <polyline
                    points="88 192 192 192 192 88"
                    stroke="currentColor"
                    strokeWidth="20"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>

          <div className="hero-stage" ref={heroStageRef} id="hero-stage">
            <div className="jar-tilt-wrap" ref={tiltWrapRef} id="jar-tilt-wrap">
              <img
                src={PRODUCT_IMAGES.heroJar}
                alt={`Alex Shito ${activeBlend.name} 225 g glass jar`}
                className="jar-hero-img"
                id="hero-jar-img"
                data-blend={blend}
                referrerPolicy="no-referrer"
                style={{ filter: jarFilter }}
              />
              <div
                className="jar-tint-overlay"
                aria-hidden="true"
                style={{ backgroundColor: activeBlend.accentTint }}
              />
            </div>
            <div className="jar-shadow" ref={shadowRef} aria-hidden="true" />

            <div
              className="hero-swatches"
              role="radiogroup"
              aria-label="Select shito blend"
            >
              {BLEND_ORDER.map((key) => {
                const meta = BLEND_META[key];
                const isActive = blend === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="radio"
                    className={`swatch-btn${isActive ? ' is-active' : ''}`}
                    data-blend={key}
                    aria-checked={isActive}
                    aria-label={`${meta.name} blend`}
                    onClick={() => onSelectBlend(key)}
                  >
                    <span
                      className="swatch-dot"
                      style={{ background: meta.dot }}
                    />
                    <span>{meta.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div ref={showcaseHostRef} className="showcase-pin-host">
        <section id="showcase" ref={showcaseRef} className="showcase-pin">
        <div className="showcase-viewport" id="showcase-viewport">
          <div className="showcase-frames" id="showcase-frames">
            {SHOWCASE_STAGES.map((stage, i) => (
              <figure
                key={stage.title}
                ref={(el: HTMLElement | null) => {
                  frameRefs.current[i] = el;
                }}
                className={`showcase-frame${i === 0 ? ' is-active' : ''}`}
                data-index={i}
              >
                <img
                  src={stage.src}
                  alt={stage.alt}
                  className="showcase-img"
                  referrerPolicy="no-referrer"
                />
              </figure>
            ))}
          </div>

          <div className="showcase-hud">
            <div
              className={`showcase-caption${captionBlur ? ' is-blurring' : ''}`}
              id="showcase-caption"
            >
              <h2 className="caption-title" id="caption-title">
                {SHOWCASE_STAGES[activeStage].title}
              </h2>
              <p className="caption-sub" id="caption-sub">
                {SHOWCASE_STAGES[activeStage].sub}
              </p>
            </div>

            <div
              className="showcase-dots"
              role="tablist"
              aria-label="Showcase chapters"
            >
              {SHOWCASE_STAGES.map((stage, i) => (
                <button
                  key={stage.title}
                  type="button"
                  role="tab"
                  aria-selected={activeStage === i}
                  className={`stage-dot${activeStage === i ? ' is-active' : ''}`}
                  aria-label={`Chapter ${i + 1}: ${stage.title}`}
                  onClick={() => selectStage(i)}
                />
              ))}
            </div>
          </div>
        </div>
        </section>
      </div>

      <section id="heat" className="thermal-section">
        <div className="container thermal-grid">
          <div
            className="comparison-wrap"
            ref={compWrapRef}
            id="comparison-wrap"
            onPointerDown={handleCompPointerDown}
            onPointerMove={handleCompPointerMove}
            onPointerUp={handleCompPointerUp}
            onPointerCancel={handleCompPointerUp}
          >
            <div className="comparison-layer comparison-hot">
              <img
                src={PRODUCT_IMAGES.compareHot}
                alt="Extra hot shito on a black spoon beside red scotch bonnet peppers"
                className="comparison-img"
                referrerPolicy="no-referrer"
              />
            </div>

            <div
              className="comparison-layer comparison-mild"
              id="comparison-mild"
              style={{
                clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
                transition: splitAnimate
                  ? 'clip-path 380ms var(--ease-out)'
                  : 'none',
              }}
            >
              <img
                src={PRODUCT_IMAGES.showcaseTable}
                alt="Original shito in a bowl alongside waakye and sweet fried plantain"
                className="comparison-img"
                referrerPolicy="no-referrer"
              />
            </div>

            <div
              className={`comparison-handle${
                splitPct <= 2 || splitPct >= 98 ? ' is-edge' : ''
              }`}
              id="comparison-handle"
              role="slider"
              tabIndex={0}
              aria-label="Compare Original and Extra Hot shito"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(splitPct)}
              style={{
                left: `clamp(22px, ${splitPct}%, calc(100% - 22px))`,
                transition: splitAnimate
                  ? 'left 380ms var(--ease-out)'
                  : 'none',
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') updateSplit(splitPct - 8, true);
                if (e.key === 'ArrowRight') updateSplit(splitPct + 8, true);
              }}
            >
              <div className="handle-line" />
              <div className="handle-knob">
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 256 256"
                  fill="none"
                  aria-hidden="true"
                >
                  <polyline
                    points="176 144 208 176 176 208"
                    stroke="currentColor"
                    strokeWidth="20"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="48"
                    y1="176"
                    x2="208"
                    y2="176"
                    stroke="currentColor"
                    strokeWidth="20"
                    strokeLinecap="round"
                  />
                  <polyline
                    points="80 112 48 80 80 48"
                    stroke="currentColor"
                    strokeWidth="20"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="208"
                    y1="80"
                    x2="48"
                    y2="80"
                    stroke="currentColor"
                    strokeWidth="20"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="thermal-copy">
            <h2 className="section-title">Warm savory or blazing fire.</h2>
            <p className="section-sub">
              Pick the classic balance for waakye and fried plantain, or go
              with Extra Hot for double pepper heat.
            </p>

            <div
              className="segmented-control"
              role="tablist"
              aria-label="Heat comparison"
            >
              <button
                type="button"
                role="tab"
                className={`seg-btn${splitPct >= 98 ? ' is-active' : ''}`}
                aria-selected={splitPct >= 98}
                onClick={() => updateSplit(100, true)}
              >
                Original
              </button>
              <button
                type="button"
                role="tab"
                className={`seg-btn${splitPct <= 2 ? ' is-active' : ''}`}
                aria-selected={splitPct <= 2}
                onClick={() => updateSplit(0, true)}
              >
                Extra Hot
              </button>
            </div>

            <div className="thermal-metrics">
              <div className="metric-item">
                <span className="metric-value">4 hrs</span>
                <span className="metric-label">Slow simmer</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">18 mo</span>
                <span className="metric-label">Shelf life</span>
              </div>
            </div>

            <a
              href="#/shop"
              className="btn btn-primary thermal-cta"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/shop');
              }}
            >
              Choose Your Jar
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
