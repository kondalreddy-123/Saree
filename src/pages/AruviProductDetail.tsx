import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ChevronRight, Info, ZoomIn } from "lucide-react";
import { HOUSE_NAME, HOUSE_TAGLINE } from "../data/house";
import { ARUVI_CATALOGUE, findAruviProduct } from "../data/aruviCatalogue";
import { formatAruviPrice } from "../lib/whatsapp";
import AruviSubpageHeader from "../components/cloth/AruviSubpageHeader";
import WhatsAppButton from "../components/cloth/WhatsAppButton";
import DesignPreviewModal from "../components/cloth/DesignPreviewModal";
import BottomHouseRibbon from "../components/cloth/BottomHouseRibbon";

export default function AruviProductDetail() {
  const { id } = useParams();
  const product = findAruviProduct(id);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImageIdx(0);
    setZoomOpen(false);
    document.title = product ? `${product.name} — ${HOUSE_NAME}` : HOUSE_TAGLINE;
  }, [product]);

  if (!product) {
    return (
      <div className="aruvi-detail-page">
        <AruviSubpageHeader />
        <main className="aruvi-detail-shell aruvi-detail-empty">
          <p className="aruvi-detail-eyebrow">{HOUSE_NAME}</p>
          <h1 className="aruvi-detail-title">Saree not found</h1>
          <p className="aruvi-detail-desc">
            The weave you requested could not be found in the {HOUSE_NAME} archive.
          </p>
          <Link to="/catalogue" className="cloth-pill-btn">
            <span className="cloth-pill-label">Browse Catalogue</span>
            <span className="cloth-pill-circle" aria-hidden="true">
              <ArrowLeft size={13} />
            </span>
          </Link>
        </main>
        <BottomHouseRibbon />
      </div>
    );
  }

  const gallery = product.images.length > 0 ? product.images : [product.picture];
  const currentImage = gallery[activeImageIdx] ?? gallery[0];
  const related = ARUVI_CATALOGUE.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="aruvi-detail-page">
      <AruviSubpageHeader />

      <main className="aruvi-detail-shell">
        {/* Breadcrumbs */}
        <nav className="aruvi-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link to="/catalogue">Catalogue</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="aruvi-detail-grid">
          {/* Image Gallery with Thumbnail Navigation & Zoom */}
          <div className="aruvi-gallery-col">
            <div className="aruvi-detail-media">
              <img
                src={currentImage}
                alt={product.name}
                className="aruvi-detail-img"
                onClick={() => setZoomOpen(true)}
              />
              <button
                type="button"
                className="aruvi-zoom-trigger"
                aria-label="Zoom image"
                onClick={() => setZoomOpen(true)}
              >
                <ZoomIn size={16} aria-hidden="true" />
                <span>Zoom</span>
              </button>
            </div>

            {gallery.length > 1 && (
              <div className="aruvi-thumb-row" role="group" aria-label="Product images">
                {gallery.map((imgSrc, idx) => (
                  <button
                    key={`${imgSrc}-${idx}`}
                    type="button"
                    aria-label={`View image ${idx + 1}`}
                    aria-pressed={idx === activeImageIdx}
                    className={`aruvi-thumb-btn ${idx === activeImageIdx ? "is-active" : ""}`}
                    onClick={() => setActiveImageIdx(idx)}
                  >
                    <img src={imgSrc} alt="" className="aruvi-thumb-img" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="aruvi-detail-info">
            <span className="aruvi-detail-eyebrow">{product.kind}</span>
            <h1 className="aruvi-detail-title">{product.name}</h1>
            <p className="aruvi-detail-code">PRODUCT CODE: {product.productCode}</p>
            <p className="aruvi-detail-price">{formatAruviPrice(product.price)}</p>
            <span className="aruvi-detail-status">{product.availabilityStatus}</span>

            {/* Complete product description */}
            <p className="aruvi-detail-desc">{product.description}</p>

            {/* Specifications */}
            <dl className="aruvi-detail-specs">
              <div className="aruvi-spec-row">
                <dt>Fabric</dt>
                <dd>{product.fabric}</dd>
              </div>
              <div className="aruvi-spec-row">
                <dt>Colour</dt>
                <dd>{product.colour}</dd>
              </div>
              <div className="aruvi-spec-row">
                <dt>Design type</dt>
                <dd>{product.designType}</dd>
              </div>
              <div className="aruvi-spec-row">
                <dt>Occasion</dt>
                <dd>{product.occasion}</dd>
              </div>
              <div className="aruvi-spec-row">
                <dt>Care</dt>
                <dd>{product.careInstructions}</dd>
              </div>
            </dl>

            {/* Green "Enquire on WhatsApp" button immediately after description and specifications */}
            <div className="aruvi-detail-cta">
              <WhatsAppButton product={product} />
              <p className="aruvi-detail-footnote">
                <Info size={13} aria-hidden="true" />
                <span>
                  Opens WhatsApp with a pre-filled enquiry containing the saree name,
                  code, price, and link. Sent only when you press <strong>Send</strong>.
                </span>
              </p>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="aruvi-detail-related" aria-label="More weaves">
            <div className="aruvi-related-top">
              <h2 className="aruvi-related-heading">More from {HOUSE_NAME}</h2>
              <Link to="/catalogue" className="aruvi-subpage-outline-link">
                Browse all sarees
              </Link>
            </div>
            <div className="aruvi-related-grid">
              {related.map((item) => (
                <article key={item.id} className="aruvi-cat-card">
                  <Link to={`/product/${item.id}`} className="aruvi-cat-media">
                    <img
                      src={item.picture}
                      alt={item.name}
                      loading="lazy"
                      className="aruvi-cat-img"
                    />
                  </Link>
                  <div className="aruvi-cat-body">
                    <span className="aruvi-cat-code">{item.productCode}</span>
                    <h3 className="aruvi-cat-name">{item.name}</h3>
                    <p className="aruvi-cat-price">{formatAruviPrice(item.price)}</p>
                    <div className="aruvi-cat-actions">
                      <Link to={`/product/${item.id}`} className="aruvi-cat-detail-btn">
                        View Details
                      </Link>
                      <WhatsAppButton
                        product={item}
                        variant="compact"
                        label="Enquire"
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Functional mobile sticky enquiry bar */}
      <div className="aruvi-mobile-sticky-cta" role="region" aria-label="Quick enquiry">
        <div className="aruvi-mobile-sticky-meta">
          <span className="aruvi-mobile-sticky-name">{product.name}</span>
          <strong>{formatAruviPrice(product.price)}</strong>
        </div>
        <WhatsAppButton product={product} variant="compact" label="Enquire" />
      </div>

      <DesignPreviewModal
        isOpen={zoomOpen}
        onClose={() => setZoomOpen(false)}
        imageSrc={currentImage}
        title={product.name}
        code={product.productCode}
        id={product.id}
        price={product.price}
      />

      <BottomHouseRibbon />
    </div>
  );
}
