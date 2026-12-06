"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ChevronLeft, ChevronRight, MessageCircle, Pause, Play, X } from "lucide-react";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type ProductCategoryId,
  type ProductItem,
} from "../../lib/products";

const WHATSAPP_NUMBER = "918928945887";
const AUTO_SLIDE_MS = 4000;

function categoryLabel(id: ProductCategoryId) {
  return PRODUCT_CATEGORIES.find((c) => c.id === id)?.label ?? "";
}

function buildEnquiryLink(product: ProductItem) {
  const packs = product.packs.map((p) => `• ${p.label}`).join("\n");
  const message = [
    "Hello VEDORA LIFESCIENCES,",
    "",
    "I would like to enquire about B2B supply for the following product:",
    "",
    `*Product:* ${product.name}`,
    `*Brand:* ${product.brand}`,
    `*Category:* ${categoryLabel(product.category)}`,
    `*Details:* ${product.subtitle}`,
    "",
    "*Available packs:*",
    packs,
    "",
    "Please share pricing, minimum order quantity and availability.",
    "Thank you.",
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function Product() {
  const [activeCategory, setActiveCategory] =
    useState<ProductCategoryId>("minerals-wellness");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [touching, setTouching] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  const trackRef = useRef<HTMLDivElement>(null);
  const catsRef = useRef<HTMLDivElement>(null);
  const touchTimer = useRef<number | undefined>(undefined);

  const categoryCounts = useMemo(() => {
    const counts = {} as Record<ProductCategoryId, number>;
    for (const c of PRODUCT_CATEGORIES) counts[c.id] = 0;
    for (const p of PRODUCTS) counts[p.category] += 1;
    return counts;
  }, []);

  const currentCategoryMeta =
    PRODUCT_CATEGORIES.find((c) => c.id === activeCategory) ?? PRODUCT_CATEGORIES[0];

  const filteredProducts = useMemo(
    () => PRODUCTS.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  /* ---------- Measurements ---------- */
  const getStep = useCallback(() => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>(".vd-pcard");
    if (!track || !card) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.offsetWidth + gap;
  }, []);

  const getMaxScroll = () => {
    const track = trackRef.current;
    return track ? Math.max(0, track.scrollWidth - track.clientWidth) : 0;
  };

  const updateIndex = useCallback(() => {
    const track = trackRef.current;
    const step = getStep();
    if (!track || !step) return;
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    const pages = max <= 4 ? 1 : Math.ceil(max / step - 0.05) + 1;
    setPageCount(pages);
    const idx =
      track.scrollLeft >= max - 4 ? pages - 1 : Math.round(track.scrollLeft / step);
    setActiveIndex(Math.min(Math.max(idx, 0), pages - 1));
  }, [getStep]);

  /* ---------- Navigation ---------- */
  const changeCategory = useCallback((id: ProductCategoryId) => {
    setActiveCategory(id);
    setActiveIndex(0);
  }, []);

  const shiftCategory = useCallback(
    (dir: 1 | -1) => {
      const i = PRODUCT_CATEGORIES.findIndex((c) => c.id === activeCategory);
      const n = PRODUCT_CATEGORIES.length;
      changeCategory(PRODUCT_CATEGORIES[(i + dir + n) % n].id);
    },
    [activeCategory, changeCategory]
  );

  const goNext = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    if (track.scrollLeft >= getMaxScroll() - 4) {
      shiftCategory(1);
    } else {
      track.scrollBy({ left: getStep(), behavior: "smooth" });
    }
  }, [getStep, shiftCategory]);

  const goPrev = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    if (track.scrollLeft <= 4) {
      shiftCategory(-1);
    } else {
      track.scrollBy({ left: -getStep(), behavior: "smooth" });
    }
  }, [getStep, shiftCategory]);

  const goToPage = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({
      left: Math.min(idx * getStep(), getMaxScroll()),
      behavior: "smooth",
    });
  };

  /* Reset track + centre the active tab whenever the category changes */
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (track) {
      track.scrollTo({ left: 0, behavior: "instant" as ScrollBehavior });
    }
    updateIndex();

    const cats = catsRef.current;
    const tab = cats?.querySelector<HTMLElement>(`[data-cat="${activeCategory}"]`);
    if (cats && tab) {
      const left = tab.offsetLeft - (cats.clientWidth - tab.offsetWidth) / 2;
      cats.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
    }
  }, [activeCategory, updateIndex]);

  /* Track scroll position + resize */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", updateIndex, { passive: true });
    const ro = new ResizeObserver(updateIndex);
    ro.observe(track);
    return () => {
      track.removeEventListener("scroll", updateIndex);
      ro.disconnect();
    };
  }, [updateIndex]);

  /* Auto-slide: advances cards, then moves on to the next category */
  const paused = userPaused || hovered || touching || !!selectedProduct;

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(goNext, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [paused, goNext, activeCategory]);

  /* Modal: Escape + body scroll lock */
  useEffect(() => {
    if (!selectedProduct) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelectedProduct(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedProduct]);

  const onTouchStart = () => {
    window.clearTimeout(touchTimer.current);
    setTouching(true);
  };
  const onTouchEnd = () => {
    window.clearTimeout(touchTimer.current);
    touchTimer.current = window.setTimeout(() => setTouching(false), 5000);
  };

  return (
    <section className="vd-products" id="products">
      <div className="vd-products__banner">
        <div className="vd-products__copy">
          <div className="vd-products__eyebrow">Our Products</div>
          <h2 className="vd-products__heading">
            Nutraceutical &amp; <br />
            <span>Healthcare</span> Products
          </h2>
          <p className="vd-products__description">
            A focused range of nutraceutical, and healthcare products from
            authorised suppliers for pharmacies, healthcare retailers, wellness
            stores, and institutions.
          </p>
        </div>
        <div className="vd-products__visual" aria-hidden="true" />
      </div>

      <div className="vd-catalog">
        {/* Category Tabs */}
        <div className="vd-cats-wrap">
          <div
            ref={catsRef}
            className="vd-cats"
            role="tablist"
            aria-label="Product categories"
          >
            {PRODUCT_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  data-cat={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`vd-cat-tab${isActive ? " is-active" : ""}`}
                  onClick={() => changeCategory(cat.id)}
                >
                  <span>{cat.label}</span>
                  <span className="vd-cat-tab__count">{categoryCounts[cat.id]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Header & Controls */}
        <div className="vd-catalog__head">
          <div className="vd-catalog__meta">
            <h3 className="vd-catalog__title">{currentCategoryMeta.label}</h3>
            <p className="vd-catalog__tagline">{currentCategoryMeta.tagline}</p>
          </div>

          <div className="vd-slider__controls">
            <span className="vd-catalog__count">
              {filteredProducts.length} products
            </span>
            <div className="vd-slider__btns">
              <button
                type="button"
                className="vd-slider__btn vd-slider__btn--pause"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? "Resume auto-slide" : "Pause auto-slide"}
                title={userPaused ? "Resume auto-slide" : "Pause auto-slide"}
              >
                {userPaused ? <Play size={16} /> : <Pause size={16} />}
              </button>
              <button
                type="button"
                className="vd-slider__btn"
                onClick={goPrev}
                aria-label="Previous"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="vd-slider__btn"
                onClick={goNext}
                aria-label="Next"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Slider */}
        <div
          className="vd-slider"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            ref={trackRef}
            className="vd-slider__track"
            role="region"
            aria-label={`${currentCategoryMeta.label} products`}
          >
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="vd-pcard"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="vd-pcard__media">
                  <span className="vd-pcard__brand">{product.brand}</span>
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="vd-pcard__body">
                  <h4 className="vd-pcard__title">{product.name}</h4>
                  <div className="vd-pcard__subtitle">{product.subtitle}</div>
                  <p className="vd-pcard__desc">{product.description}</p>
                </div>

                <div className="vd-pcard__footer">
                  <button
                    type="button"
                    className="vd-pcard__cta"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProduct(product);
                    }}
                  >
                    View Details
                  </button>
                  <a
                    className="vd-pcard__wa"
                    href={buildEnquiryLink(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Enquire about ${product.name} on WhatsApp`}
                  >
                    <MessageCircle size={16} />
                    <span>Enquire</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="vd-slider__dots">
            {Array.from({ length: pageCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`vd-slider__dot${idx === activeIndex ? " is-active" : ""}`}
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={idx === activeIndex}
                onClick={() => goToPage(idx)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          className="vd-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vd-modal-title"
          onClick={() => setSelectedProduct(null)}
        >
          <div className="vd-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="vd-modal__close"
              aria-label="Close product details"
              onClick={() => setSelectedProduct(null)}
            >
              <X size={20} />
            </button>

            <div className="vd-modal__grid">
              <div className="vd-modal__media">
                <img src={selectedProduct.image} alt={selectedProduct.name} />
              </div>

              <div className="vd-modal__content">
                <div className="vd-modal__badges">
                  <span className="vd-modal__brand">{selectedProduct.brand}</span>
                  <span className="vd-modal__cat">
                    {categoryLabel(selectedProduct.category)}
                  </span>
                </div>

                <h3 id="vd-modal-title" className="vd-modal__title">
                  {selectedProduct.name}
                </h3>
                <p className="vd-modal__subtitle">{selectedProduct.subtitle}</p>
                <p className="vd-modal__desc">{selectedProduct.description}</p>

                <div className="vd-modal__section">
                  <h5>Key Highlights</h5>
                  <ul className="vd-modal__highlights">
                    {selectedProduct.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="vd-modal__cards">
                  <div className="vd-modal__info-box">
                    <h5>Composition</h5>
                    <p>{selectedProduct.composition}</p>
                  </div>
                  <div className="vd-modal__info-box">
                    <h5>Use / Benefits</h5>
                    <p>{selectedProduct.benefits}</p>
                  </div>
                  <div className="vd-modal__info-box">
                    <h5>How to Use</h5>
                    <p>{selectedProduct.howToUse}</p>
                  </div>
                </div>

                <div className="vd-modal__section">
                  <h5>Available Pack Sizes</h5>
                  <div className="vd-modal__packs">
                    {selectedProduct.packs.map((pack) => (
                      <span key={pack.label} className="vd-modal__pack">
                        {pack.label}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="vd-modal__actions">
                  <a
                    href={buildEnquiryLink(selectedProduct)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-coral"
                  >
                    <MessageCircle size={18} />
                    Enquire for B2B Supply
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline-teal"
                    onClick={() => setSelectedProduct(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
