import { useEffect, useRef } from 'react';
import { initSpecsCanvas } from '../webgl/specsCanvas';
import { PRODUCT_IMAGES } from '../data/media';
import { RoutePath } from '../utils/router';

interface StoryPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function StoryPage({ onNavigate }: StoryPageProps) {
  const specsCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cleanup = initSpecsCanvas(specsCanvasRef.current);
    return () => cleanup();
  }, []);

  return (
    <div className="page-shell">
      <section className="page-intro">
        <div className="container">
          <h1 className="page-title">Cooked the slow way.</h1>
          <p className="page-sub">
            Alex Shito began in a home kitchen in Accra with one goal: keep
            traditional Ghanaian black pepper sauce deep, honest, and ready in
            every pantry.
          </p>
        </div>
      </section>

      <section className="story-banner-section">
        <div className="container">
          <div className="story-banner-frame">
            <img
              src={PRODUCT_IMAGES.showcaseSpices}
              alt="Scotch bonnet peppers, ginger, garlic, star anise, cloves, and dried shrimp on dark slate"
              className="story-banner-img"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      <section className="bento-section story-bento">
        <div className="container">
          <div className="section-header-stack">
            <h2 className="section-title">How every batch is made.</h2>
          </div>

          <div className="bento-grid">
            <article className="bento-tile bento-tall">
              <img
                src={PRODUCT_IMAGES.bentoPour}
                alt="Dark shito sauce pouring from a spoon into a dark bowl"
                className="bento-img"
                referrerPolicy="no-referrer"
              />
              <div className="bento-footer">
                <h3 className="bento-title">Four-Hour Simmer</h3>
                <p className="bento-sub">
                  Onions, ginger, and garlic cooked dark and rich
                </p>
              </div>
            </article>

            <article className="bento-tile bento-top">
              <img
                src={PRODUCT_IMAGES.showcaseTable}
                alt="Bowl of dark shito beside rice and beans waakye and fried plantain"
                className="bento-img"
                referrerPolicy="no-referrer"
              />
              <div className="bento-footer">
                <h3 className="bento-title">Whole Spices</h3>
                <p className="bento-sub">
                  No artificial colors or preservatives
                </p>
              </div>
            </article>

            <article className="bento-tile bento-bottom">
              <canvas
                ref={specsCanvasRef}
                id="specs-gl-canvas"
                className="specs-canvas"
                data-testid="specs-jar-canvas"
                aria-hidden="true"
              />
              <div className="bento-footer bento-footer-specs">
                <div>
                  <h3 className="bento-title">225 g</h3>
                  <p className="bento-sub">Sealed glass jar</p>
                </div>
                <span className="specs-caption">8 oz</span>
              </div>
            </article>
          </div>

          <div className="story-actions">
            <a
              href="#/shop"
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/shop');
              }}
            >
              Shop Alex Shito
            </a>
            <a
              href="#/contact"
              className="btn btn-ghost"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
            >
              Wholesale &amp; Contact
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
