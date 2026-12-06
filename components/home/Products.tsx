"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type ProductCategoryId,
  type ProductItem,
} from "../../lib/products";

const WHATSAPP_NUMBER = "918928945887";
const PHONE_TEL = "tel:+918928945887";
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

function buildBulkQuoteLink(
  items: ProductItem[],
  buyerStore: string,
  buyerCity: string
) {
  const lines = [
    "Hello VEDORA LIFESCIENCES,",
    "",
    `I would like to request a B2B wholesale quote for the following ${items.length} product${items.length === 1 ? "" : "s"}:`,
    "",
    ...items.map((p, idx) => `${idx + 1}. *${p.name}* (${p.brand})`),
  ];

  if (buyerStore.trim() || buyerCity.trim()) {
    lines.push("");
    if (buyerStore.trim()) lines.push(`*Store / Business:* ${buyerStore.trim()}`);
    if (buyerCity.trim()) lines.push(`*City / Area:* ${buyerCity.trim()}`);
  }

  lines.push(
    "",
    "Please share wholesale rates, MOQ, and dispatch availability.",
    "Thank you."
  );

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

const WHOLESALE_PRICELIST_WA = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello VEDORA LIFESCIENCES, I would like to request your B2B wholesale price list and product catalogue for our business."
)}`;

const QUICK_CONTACT_WA = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello VEDORA LIFESCIENCES, I would like to enquire about B2B nutraceutical and healthcare product supply."
)}`;

export default function Product() {
  const [activeCategory, setActiveCategory] =
    useState<ProductCategoryId>("minerals-wellness");
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );

  const [quoteIds, setQuoteIds] = useState<string[]>([]);
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);
  const [buyerStore, setBuyerStore] = useState("");
  const [buyerCity, setBuyerCity] = useState("");

  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [touching, setTouching] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  const trackRef = useRef<HTMLDivElement>(null);
  const catsRef = useRef<HTMLDivElement>(null);
  const touchTimer = useRef<number | undefined>(undefined);

  const brandStats = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of PRODUCTS) {
      map.set(p.brand, (map.get(p.brand) ?? 0) + 1);
    }
    return Array.from(map.entries())
      .map(([brand, count]) => ({ brand, count }))
      .sort((a, b) => b.count - a.count || a.brand.localeCompare(b.brand));
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = {} as Record<ProductCategoryId, number>;
    for (const c of PRODUCT_CATEGORIES) counts[c.id] = 0;
    for (const p of PRODUCTS) counts[p.category] += 1;
    return counts;
  }, []);

  const isFiltering = selectedBrand !== "all" || searchQuery.trim().length > 0;

  const currentCategoryMeta =
    PRODUCT_CATEGORIES.find((c) => c.id === activeCategory) ??
    PRODUCT_CATEGORIES[0];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (!isFiltering && p.category !== activeCategory) return false;
      if (selectedBrand !== "all" && p.brand !== selectedBrand) return false;
      if (q) {
        const haystack = [
          p.name,
          p.brand,
          p.subtitle,
          p.description,
          p.composition,
          categoryLabel(p.category),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [activeCategory, isFiltering, searchQuery, selectedBrand]);

  const quoteItems = useMemo(
    () =>
      quoteIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is ProductItem => Boolean(p)),
    [quoteIds]
  );

  const toggleQuote = useCallback((id: string) => {
    setQuoteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const resetFilters = useCallback(() => {
    setSelectedBrand("all");
    setSearchQuery("");
    setActiveIndex(0);
  }, []);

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
      track.scrollLeft >= max - 4
        ? pages - 1
        : Math.round(track.scrollLeft / step);
    setActiveIndex(Math.min(Math.max(idx, 0), pages - 1));
  }, [getStep]);

  /* ---------- Navigation ---------- */
  const changeCategory = useCallback((id: ProductCategoryId) => {
    setSelectedBrand("all");
    setSearchQuery("");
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
      if (isFiltering) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        shiftCategory(1);
      }
    } else {
      track.scrollBy({ left: getStep(), behavior: "smooth" });
    }
  }, [getStep, isFiltering, shiftCategory]);

  const goPrev = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    if (track.scrollLeft <= 4) {
      if (isFiltering) {
        track.scrollTo({ left: getMaxScroll(), behavior: "smooth" });
      } else {
        shiftCategory(-1);
      }
    } else {
      track.scrollBy({ left: -getStep(), behavior: "smooth" });
    }
  }, [getStep, isFiltering, shiftCategory]);

  const goToPage = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({
      left: Math.min(idx * getStep(), getMaxScroll()),
      behavior: "smooth",
    });
  };

  /* Reset track + centre the active tab whenever category or filter changes */
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (track) {
      track.scrollTo({ left: 0, behavior: "instant" as ScrollBehavior });
    }
    updateIndex();

    if (!isFiltering) {
      const cats = catsRef.current;
      const tab = cats?.querySelector<HTMLElement>(
        `[data-cat="${activeCategory}"]`
      );
      if (cats && tab) {
        const left = tab.offsetLeft - (cats.clientWidth - tab.offsetWidth) / 2;
        cats.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
      }
    }
  }, [activeCategory, isFiltering, selectedBrand, searchQuery, updateIndex]);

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

  /* Auto-slide when not filtering */
  const paused =
    userPaused ||
    hovered ||
    touching ||
    isFiltering ||
    !!selectedProduct ||
    quoteDrawerOpen;

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(goNext, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [paused, goNext, activeCategory]);

  /* Modal: Escape + body scroll lock */
  useEffect(() => {
    if (!selectedProduct && !quoteDrawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProduct(null);
        setQuoteDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedProduct, quoteDrawerOpen]);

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

      <div className="vd-catalog" id="product-catalog">
        {/* Authorised Brands Strip */}
        <div className="vd-brands-strip">
          <div className="vd-brands-strip__head">
            <span className="vd-brands-strip__label">
              Authorised Distribution Portfolio · Leading Nutraceutical Brands
            </span>
          </div>
          <div
            className="vd-brands-list"
            role="group"
            aria-label="Filter by brand"
          >
            <button
              type="button"
              className={`vd-brand-pill${
                selectedBrand === "all" ? " is-active" : ""
              }`}
              onClick={() => setSelectedBrand("all")}
            >
              All Brands{" "}
              <span className="vd-brand-pill__count">{PRODUCTS.length}</span>
            </button>
            {brandStats.map(({ brand, count }) => {
              const active = selectedBrand === brand;
              return (
                <button
                  key={brand}
                  type="button"
                  className={`vd-brand-pill${active ? " is-active" : ""}`}
                  onClick={() =>
                    setSelectedBrand((prev) => (prev === brand ? "all" : brand))
                  }
                >
                  {brand} <span className="vd-brand-pill__count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Search + Quick Filter Toolbar */}
        <div className="vd-toolbar">
          <div className="vd-search">
            <Search size={18} className="vd-search__icon" aria-hidden="true" />
            <input
              type="search"
              className="vd-search__input"
              placeholder="Search by product name, brand, or ingredient (e.g. Omega-3, Magnesium, Collagen, Centrum)..."
              aria-label="Search products"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="vd-search__clear"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
              >
                <X size={16} />
              </button>
            )}
          </div>

          {isFiltering && (
            <div className="vd-filter-summary">
              <span>
                Showing <strong>{filteredProducts.length}</strong>{" "}
                {filteredProducts.length === 1 ? "product" : "products"}
                {selectedBrand !== "all" ? ` in ${selectedBrand}` : ""}
                {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ""}
              </span>
              <button
                type="button"
                className="vd-filter-reset"
                onClick={resetFilters}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Category Tabs */}
        <div className="vd-cats-wrap">
          <div
            ref={catsRef}
            className="vd-cats"
            role="tablist"
            aria-label="Product categories"
          >
            {PRODUCT_CATEGORIES.map((cat) => {
              const isActive = !isFiltering && cat.id === activeCategory;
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
                  <span className="vd-cat-tab__count">
                    {categoryCounts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Header & Controls */}
        <div className="vd-catalog__head">
          <div className="vd-catalog__meta">
            <h3 className="vd-catalog__title">
              {isFiltering
                ? selectedBrand !== "all"
                  ? `${selectedBrand} Range`
                  : "Search Results"
                : currentCategoryMeta.label}
            </h3>
            <p className="vd-catalog__tagline">
              {isFiltering
                ? "Select products to add to your B2B quote list or enquire directly on WhatsApp."
                : currentCategoryMeta.tagline}
            </p>
          </div>

          <div className="vd-slider__controls">
            <span className="vd-catalog__count">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </span>
            <div className="vd-slider__btns">
              {!isFiltering && (
                <button
                  type="button"
                  className="vd-slider__btn vd-slider__btn--pause"
                  onClick={() => setUserPaused((p) => !p)}
                  aria-label={
                    userPaused ? "Resume auto-slide" : "Pause auto-slide"
                  }
                  title={userPaused ? "Resume auto-slide" : "Pause auto-slide"}
                >
                  {userPaused ? <Play size={16} /> : <Pause size={16} />}
                </button>
              )}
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

        {/* Slider or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="vd-empty">
            <p>
              No products matched your filter. Try another keyword or reset
              filters to browse all 5 categories.
            </p>
            <button
              type="button"
              className="btn btn-teal"
              onClick={resetFilters}
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div
            className="vd-slider"
            onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
            onPointerLeave={(e) =>
              e.pointerType === "mouse" && setHovered(false)
            }
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div
              ref={trackRef}
              className="vd-slider__track"
              role="region"
              aria-label="Filtered products"
            >
              {filteredProducts.map((product) => {
                const inQuote = quoteIds.includes(product.id);
                return (
                  <article
                    key={product.id}
                    className={`vd-pcard${inQuote ? " is-quoted" : ""}`}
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
                      <div className="vd-pcard__subtitle">
                        {product.subtitle}
                      </div>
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
                        Details
                      </button>
                      <button
                        type="button"
                        className={`vd-pcard__quote${
                          inQuote ? " is-added" : ""
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleQuote(product.id);
                        }}
                        aria-pressed={inQuote}
                      >
                        {inQuote ? <Check size={15} /> : <Plus size={15} />}
                        <span>{inQuote ? "Added" : "Quote"}</span>
                      </button>
                      <a
                        className="vd-pcard__wa vd-pcard__wa--icon"
                        href={buildEnquiryLink(product)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Enquire about ${product.name} on WhatsApp`}
                        title="Enquire on WhatsApp"
                      >
                        <MessageCircle size={16} />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Pagination */}
            {pageCount > 1 && (
              <div className="vd-slider__dots">
                {Array.from({ length: pageCount }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`vd-slider__dot${
                      idx === activeIndex ? " is-active" : ""
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                    aria-current={idx === activeIndex}
                    onClick={() => goToPage(idx)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* High-Conversion B2B Wholesale CTA Banner */}
        <div className="vd-b2b-cta">
          <div className="vd-b2b-cta__copy">
            <span className="vd-b2b-cta__eyebrow">
              B2B WHOLESALE &amp; BULK SUPPLY
            </span>
            <h3 className="vd-b2b-cta__title">
              Stock Your Pharmacy, Clinic, or Wellness Store
            </h3>
            <div className="vd-b2b-cta__trust">
              <span>
                <ShieldCheck size={16} /> 100% Authentic Authorised Stock
              </span>
              <span>
                <ShieldCheck size={16} /> Competitive B2B Margins
              </span>
              <span>
                <ShieldCheck size={16} /> GST Billing &amp; Fast Dispatch
              </span>
            </div>
          </div>

          <div className="vd-b2b-cta__actions">
            <a
              href={WHOLESALE_PRICELIST_WA}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-coral"
            >
              <MessageCircle size={18} />
              Request Wholesale Price List
            </a>
            <a href={PHONE_TEL} className="btn btn-ghost-light">
              <Phone size={18} />
              Call Sales Desk
            </a>
          </div>
        </div>
      </div>

      {/* Floating Multi-Product B2B Quote Bar */}
      {quoteItems.length > 0 && !quoteDrawerOpen && (
        <div className="vd-quote-bar" role="region" aria-label="B2B Quote list">
          <div className="vd-quote-bar__info">
            <span className="vd-quote-bar__badge">{quoteItems.length}</span>
            <div>
              <strong>
                {quoteItems.length}{" "}
                {quoteItems.length === 1 ? "product" : "products"} in B2B Quote
              </strong>
              <small>Send all selected items in one WhatsApp message</small>
            </div>
          </div>

          <div className="vd-quote-bar__actions">
            <button
              type="button"
              className="vd-quote-bar__review"
              onClick={() => setQuoteDrawerOpen(true)}
            >
              <ClipboardList size={16} />
              Review List
            </button>
            <a
              href={buildBulkQuoteLink(quoteItems, buyerStore, buyerCity)}
              target="_blank"
              rel="noopener noreferrer"
              className="vd-quote-bar__send"
            >
              <MessageCircle size={16} />
              Send Bulk Enquiry
            </a>
          </div>
        </div>
      )}

      {/* Mobile Sticky Quick-Contact Bar (when quote bar is not active) */}
      {quoteItems.length === 0 && !selectedProduct && !quoteDrawerOpen && (
        <div
          className="vd-mobile-bar"
          role="region"
          aria-label="Quick contact actions"
        >
          <a href={PHONE_TEL} className="vd-mobile-bar__call">
            <Phone size={17} />
            <span>Call Now</span>
          </a>
          <a
            href={QUICK_CONTACT_WA}
            target="_blank"
            rel="noopener noreferrer"
            className="vd-mobile-bar__wa"
          >
            <MessageCircle size={17} />
            <span>WhatsApp B2B Desk</span>
          </a>
        </div>
      )}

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
                  <span className="vd-modal__brand">
                    {selectedProduct.brand}
                  </span>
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
                    onClick={() => toggleQuote(selectedProduct.id)}
                  >
                    {quoteIds.includes(selectedProduct.id) ? (
                      <>
                        <Check size={18} /> Added to Quote List
                      </>
                    ) : (
                      <>
                        <Plus size={18} /> Add to Quote List
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* B2B Quote Review Modal */}
      {quoteDrawerOpen && (
        <div
          className="vd-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vd-quote-title"
          onClick={() => setQuoteDrawerOpen(false)}
        >
          <div
            className="vd-modal vd-quote-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="vd-modal__close"
              aria-label="Close quote list"
              onClick={() => setQuoteDrawerOpen(false)}
            >
              <X size={20} />
            </button>

            <div className="vd-quote-modal__head">
              <span className="vd-modal__brand">B2B Bulk Enquiry</span>
              <h3 id="vd-quote-title" className="vd-modal__title">
                Your Quote List ({quoteItems.length})
              </h3>
              <p className="vd-quote-modal__sub">
                Review your selected products and send them together to our
                sales desk on WhatsApp for wholesale pricing and dispatch.
              </p>
            </div>

            {quoteItems.length === 0 ? (
              <div className="vd-empty">
                <p>Your quote list is empty.</p>
                <button
                  type="button"
                  className="btn btn-teal"
                  onClick={() => setQuoteDrawerOpen(false)}
                >
                  Browse Products
                </button>
              </div>
            ) : (
              <>
                <div className="vd-quote-list">
                  {quoteItems.map((item) => (
                    <div key={item.id} className="vd-quote-item">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="vd-quote-item__img"
                      />
                      <div className="vd-quote-item__meta">
                        <strong>{item.name}</strong>
                        <span>
                          {item.brand} · {categoryLabel(item.category)}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="vd-quote-item__remove"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => toggleQuote(item.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="vd-quote-inputs">
                  <div>
                    <label htmlFor="vd-buyer-store">
                      Pharmacy / Store Name (optional)
                    </label>
                    <input
                      id="vd-buyer-store"
                      type="text"
                      placeholder="e.g. HealthCare Medicals"
                      value={buyerStore}
                      onChange={(e) => setBuyerStore(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="vd-buyer-city">
                      City / Area (optional)
                    </label>
                    <input
                      id="vd-buyer-city"
                      type="text"
                      placeholder="e.g. Navi Mumbai"
                      value={buyerCity}
                      onChange={(e) => setBuyerCity(e.target.value)}
                    />
                  </div>
                </div>

                <div className="vd-modal__actions">
                  <a
                    href={buildBulkQuoteLink(quoteItems, buyerStore, buyerCity)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-coral"
                  >
                    <MessageCircle size={18} />
                    Send Bulk Quote on WhatsApp
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline-teal"
                    onClick={() => {
                      setQuoteIds([]);
                      setQuoteDrawerOpen(false);
                    }}
                  >
                    Clear List
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
