import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, X } from "lucide-react";
import type { ClothItem } from "../../data/house";
import { bagDrawerCopy } from "../../data/sections/bagDrawer";
import ClothButton from "./ClothButton";

export interface BagEntry {
  item: ClothItem;
  qty: number;
}

interface HouseSideDrawerProps {
  mode: "bag" | "wishlist" | null;
  bagEntries: BagEntry[];
  wishlistItems: ClothItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveFromBag: (id: string) => void;
  onRemoveFromWishlist: (id: string) => void;
  onMoveWishlistToBag: (item: ClothItem) => void;
}

export default function HouseSideDrawer({
  mode,
  bagEntries,
  wishlistItems,
  onClose,
  onUpdateQty,
  onRemoveFromBag,
  onRemoveFromWishlist,
  onMoveWishlistToBag,
}: HouseSideDrawerProps) {
  useEffect(() => {
    if (!mode) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mode, onClose]);

  if (!mode) return null;

  const isBag = mode === "bag";
  const totalAmount = bagEntries.reduce(
    (sum, entry) => sum + entry.item.price * entry.qty,
    0
  );
  const formatPrice = (amount: number) =>
    `${bagDrawerCopy.currencySymbol}${amount.toLocaleString("en-IN")}`;

  return (
    <div
      className="house-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={isBag ? bagDrawerCopy.bagTitle : bagDrawerCopy.wishlistTitle}
      onClick={onClose}
    >
      <aside className="house-drawer-panel" onClick={(e) => e.stopPropagation()}>
        <header className="house-drawer-header">
          <h2 className="house-drawer-title">
            {isBag ? bagDrawerCopy.bagTitle : bagDrawerCopy.wishlistTitle}
          </h2>
          <button
            type="button"
            className="house-drawer-close"
            aria-label={bagDrawerCopy.closeLabel}
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </header>

        <div className="house-drawer-body">
          {isBag ? (
            bagEntries.length === 0 ? (
              <p className="house-drawer-empty">{bagDrawerCopy.emptyBag}</p>
            ) : (
              <ul className="house-drawer-list">
                {bagEntries.map(({ item, qty }) => (
                  <li key={item.id} className="house-drawer-item">
                    <img
                      src={item.picture}
                      alt={item.name}
                      className="house-drawer-thumb"
                    />
                    <div className="house-drawer-info">
                      <Link
                        to={`/product/${item.id}`}
                        className="house-drawer-name"
                        onClick={onClose}
                      >
                        {item.name}
                      </Link>
                      <span className="house-drawer-sub">
                        {item.kind} · {item.colour}
                      </span>
                      <span className="house-drawer-price">
                        {formatPrice(item.price * qty)}
                      </span>
                      <div className="house-drawer-qty-row">
                        <button
                          type="button"
                          aria-label={`${bagDrawerCopy.decreaseQtyLabel}: ${item.name}`}
                          className="house-drawer-qty-btn"
                          onClick={() => onUpdateQty(item.id, -1)}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="house-drawer-qty-val">{qty}</span>
                        <button
                          type="button"
                          aria-label={`${bagDrawerCopy.increaseQtyLabel}: ${item.name}`}
                          className="house-drawer-qty-btn"
                          onClick={() => onUpdateQty(item.id, 1)}
                        >
                          <Plus size={12} />
                        </button>
                        <button
                          type="button"
                          aria-label={`${bagDrawerCopy.removeLabel}: ${item.name}`}
                          className="house-drawer-remove"
                          onClick={() => onRemoveFromBag(item.id)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )
          ) : wishlistItems.length === 0 ? (
            <p className="house-drawer-empty">{bagDrawerCopy.emptyWishlist}</p>
          ) : (
            <ul className="house-drawer-list">
              {wishlistItems.map((item) => (
                <li key={item.id} className="house-drawer-item">
                  <img
                    src={item.picture}
                    alt={item.name}
                    className="house-drawer-thumb"
                  />
                  <div className="house-drawer-info">
                    <strong className="house-drawer-name">{item.name}</strong>
                    <span className="house-drawer-sub">
                      {item.kind} · {item.colour}
                    </span>
                    <span className="house-drawer-price">
                      {formatPrice(item.price)}
                    </span>
                    <div className="house-drawer-qty-row">
                      <ClothButton
                        label={bagDrawerCopy.moveToBagLabel}
                        icon="plus"
                        className="cloth-pill-btn--compact"
                        onClick={() => onMoveWishlistToBag(item)}
                      />
                      <button
                        type="button"
                        aria-label={`${bagDrawerCopy.removeLabel}: ${item.name}`}
                        className="house-drawer-remove"
                        onClick={() => onRemoveFromWishlist(item.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="house-drawer-footer">
          {isBag && bagEntries.length > 0 && (
            <div className="house-drawer-total-row">
              <span>{bagDrawerCopy.totalLabel}</span>
              <strong>{formatPrice(totalAmount)}</strong>
            </div>
          )}
          <p className="house-drawer-demo">{bagDrawerCopy.demoNotice}</p>
        </footer>
      </aside>
    </div>
  );
}
