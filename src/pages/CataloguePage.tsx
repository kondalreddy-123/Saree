import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Search, X } from "lucide-react";
import { HOUSE_NAME } from "../data/house";
import {
  ARUVI_CATALOGUE,
  ARUVI_CATEGORIES,
  ARUVI_DESIGNS,
  type AruviDesignOnlyItem,
} from "../data/aruviCatalogue";
import { formatAruviPrice } from "../lib/whatsapp";
import AruviSubpageHeader from "../components/cloth/AruviSubpageHeader";
import ShineHeading from "../components/cloth/ShineHeading";
import WhatsAppButton from "../components/cloth/WhatsAppButton";
import DesignPreviewModal from "../components/cloth/DesignPreviewModal";
import BottomHouseRibbon from "../components/cloth/BottomHouseRibbon";

type SortMode = "featured" | "price-asc" | "price-desc";

export default function CataloguePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<SortMode>("featured");
  const [previewDesign, setPreviewDesign] = useState<AruviDesignOnlyItem | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Catalogue — ${HOUSE_NAME}`;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ARUVI_CATALOGUE.filter((item) => {
      const matchCategory = category === "All" || item.kind === category;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.productCode.toLowerCase().includes(q) ||
        item.kind.toLowerCase().includes(q) ||
        item.colour.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });

    if (sort === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [query, category, sort]);

  const filteredDesigns = useMemo(() => {
    if (category !== "All") return [];
    const q = query.trim().toLowerCase();
    return ARUVI_DESIGNS.filter(
      (d) =>
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.productCode.toLowerCase().includes(q)
    );
  }, [query, category]);

  const totalResults = filteredProducts.length + filteredDesigns.length;

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    setSort("featured");
  };

  return (
    <div className="aruvi-subpage">
      <AruviSubpageHeader />

      <main className="aruvi-subpage-shell">
        <nav className="aruvi-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">Catalogue</span>
        </nav>

        <header className="aruvi-cat-header">
          <div>
            <p className="aruvi-detail-eyebrow">— Browse {HOUSE_NAME}</p>
            <ShineHeading lead="Saree" shine="Catalogue." as="h1" />
            <p className="aruvi-subpage-intro">
              Explore weaves, inspect details or design references, and enquire directly on WhatsApp.
            </p>
          </div>
          <p className="aruvi-cat-count" role="status">
            {totalResults} {totalResults === 1 ? "result" : "results"}
          </p>
        </header>

        {/* Search, Category Filter & Sort Toolbar */}
        <div className="aruvi-cat-toolbar">
          <label className="aruvi-cat-search">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by saree name or design reference..."
              aria-label="Search sarees"
            />
            {query && (
              <button
                type="button"
                className="aruvi-cat-clear"
                aria-label="Clear search"
                onClick={() => setQuery("")}
              >
                <X size={14} />
              </button>
            )}
          </label>

          <label className="aruvi-cat-sort">
            <span>Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as SortMode)}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </label>
        </div>

        <div className="aruvi-cat-pills" role="group" aria-label="Filter by category">
          {ARUVI_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={category === cat}
              className={`aruvi-cat-pill ${category === cat ? "is-active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results Grid */}
        {totalResults === 0 ? (
          <div className="aruvi-cat-empty">
            <h2 className="aruvi-section-h2">No matching sarees found</h2>
            <p className="aruvi-subpage-body">
              Try a different name, design reference, or reset your filters.
            </p>
            <button type="button" className="cloth-pill-btn" onClick={resetFilters}>
              <span className="cloth-pill-label">Reset filters</span>
            </button>
          </div>
        ) : (
          <div className="aruvi-cat-grid">
            {filteredProducts.map((item) => (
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
                  <div className="aruvi-cat-meta-row">
                    <span className="aruvi-cat-code">{item.productCode}</span>
                    <span className="aruvi-cat-kind">{item.kind}</span>
                  </div>
                  <h2 className="aruvi-cat-name">{item.name}</h2>
                  <p className="aruvi-cat-price">{formatAruviPrice(item.price)}</p>
                  <div className="aruvi-cat-actions">
                    <Link to={`/product/${item.id}`} className="aruvi-cat-detail-btn">
                      View Details
                    </Link>
                    <WhatsAppButton product={item} variant="compact" label="Enquire" />
                  </div>
                </div>
              </article>
            ))}

            {filteredDesigns.map((design) => (
              <article key={design.id} className="aruvi-cat-card">
                <button
                  type="button"
                  className="aruvi-cat-media aruvi-cat-media-btn"
                  onClick={() => setPreviewDesign(design)}
                  aria-label={`View design ${design.name}`}
                >
                  <img
                    src={design.picture}
                    alt={design.name}
                    loading="lazy"
                    className="aruvi-cat-img"
                  />
                </button>
                <div className="aruvi-cat-body">
                  <div className="aruvi-cat-meta-row">
                    <span className="aruvi-cat-code">{design.productCode}</span>
                    <span className="aruvi-cat-kind">Design Reference</span>
                  </div>
                  <h2 className="aruvi-cat-name">{design.name}</h2>
                  <div className="aruvi-cat-actions">
                    <button
                      type="button"
                      className="aruvi-cat-detail-btn"
                      onClick={() => setPreviewDesign(design)}
                    >
                      View Design
                    </button>
                    <WhatsAppButton
                      product={{
                        id: design.id,
                        name: design.name,
                        productCode: design.productCode,
                        imageRef: design.picture,
                        isDesignOnly: true,
                      }}
                      variant="compact"
                      label="Enquire"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <DesignPreviewModal
        isOpen={Boolean(previewDesign)}
        onClose={() => setPreviewDesign(null)}
        imageSrc={previewDesign?.picture ?? ""}
        title={previewDesign?.name ?? ""}
        code={previewDesign?.productCode ?? ""}
        id={previewDesign?.id ?? ""}
        isDesignOnly
      />

      <BottomHouseRibbon />
    </div>
  );
}
