import {
  BLEND_META,
  BLEND_ORDER,
  BlendId,
  JarSizeLabel,
  SIZE_OPTIONS,
  formatCurrency,
  getSizeScale,
  getUnitPrice,
} from '../data/catalog';
import { PRODUCT_IMAGES } from '../data/media';

interface ShopPageProps {
  theme: 'light' | 'dark';
  blend: BlendId;
  size: JarSizeLabel;
  onSelectBlend: (blend: BlendId) => void;
  onSelectSize: (size: JarSizeLabel) => void;
  onAddToBag: () => void;
}

export function ShopPage({
  theme,
  blend,
  size,
  onSelectBlend,
  onSelectSize,
  onAddToBag,
}: ShopPageProps) {
  const unitPrice = getUnitPrice(blend, size);
  const activeBlend = BLEND_META[blend];
  const activeScale = getSizeScale(size);
  const jarFilter =
    theme === 'dark' ? activeBlend.imageFilterDark : activeBlend.imageFilterLight;

  return (
    <div className="page-shell">
      <section className="page-intro">
        <div className="container">
          <h1 className="page-title">Shop Alex Shito</h1>
          <p className="page-sub">
            Choose your blend and jar size. Delivered fresh in Accra and nationwide.
          </p>
        </div>
      </section>

      <section className="shop-collection">
        <div className="container">
          <div className="collection-grid">
            {BLEND_ORDER.map((key) => {
              const meta = BLEND_META[key];
              const isSelected = blend === key;
              const startPrice = getUnitPrice(key, '225 g');
              const cardFilter =
                theme === 'dark' ? meta.imageFilterDark : meta.imageFilterLight;

              return (
                <button
                  key={key}
                  type="button"
                  className={`collection-card${isSelected ? ' is-selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => {
                    onSelectBlend(key);
                    document
                      .getElementById('configurator')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <div className="collection-img-wrap">
                    <img
                      src={PRODUCT_IMAGES.heroJar}
                      alt={`Alex Shito ${meta.name} jar`}
                      className="collection-img"
                      referrerPolicy="no-referrer"
                      style={{ filter: cardFilter }}
                    />
                    <div
                      className="jar-tint-overlay"
                      aria-hidden="true"
                      style={{ backgroundColor: meta.accentTint }}
                    />
                  </div>
                  <div className="collection-meta">
                    <div className="collection-meta-top">
                      <span className="collection-name">{meta.name}</span>
                      <span className="collection-price tabular">
                        {formatCurrency(startPrice)}
                      </span>
                    </div>
                    <p className="collection-desc">{meta.shortDesc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="configurator" className="order-section shop-configurator">
        <div className="container order-grid">
          <div className="order-preview" id="order-preview">
            <div
              className="order-jar-frame"
              style={{ transform: `scale(${activeScale})` }}
            >
              <img
                src={PRODUCT_IMAGES.heroJar}
                alt={`Alex Shito ${activeBlend.name} ${size} glass jar`}
                className="order-jar-img"
                id="order-jar-img"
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
          </div>

          <div className="order-panel">
            <h2 className="section-title">Alex Shito</h2>
            <p className="order-price tabular" id="order-price">
              {formatCurrency(unitPrice)}
            </p>

            <div className="config-group">
              <span className="config-label">Blend</span>
              <div className="option-row" id="order-blend-row">
                {BLEND_ORDER.map((key) => {
                  const meta = BLEND_META[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      className={`pill-option${blend === key ? ' is-active' : ''}`}
                      aria-pressed={blend === key}
                      onClick={() => onSelectBlend(key)}
                    >
                      <span
                        className="dot"
                        style={{ background: meta.dot }}
                      />
                      {meta.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="config-group">
              <span className="config-label">Size</span>
              <div className="option-row" id="order-size-row">
                {SIZE_OPTIONS.map((opt) => (
                  <button
                    key={opt.size}
                    type="button"
                    className={`pill-option${size === opt.size ? ' is-active' : ''}`}
                    aria-pressed={size === opt.size}
                    onClick={() => onSelectSize(opt.size)}
                  >
                    {opt.size}
                  </button>
                ))}
              </div>
            </div>

            <div className="spec-list">
              <div className="spec-row">
                <span className="spec-key">Heat</span>
                <span className="spec-val">{activeBlend.heatLabel}</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Base</span>
                <span className="spec-val">{activeBlend.base}</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Shelf life</span>
                <span className="spec-val">{activeBlend.shelfLife}</span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-full"
              id="add-to-bag-btn"
              onClick={onAddToBag}
            >
              Add to Bag - {formatCurrency(unitPrice)}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
