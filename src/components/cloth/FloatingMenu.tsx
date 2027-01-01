import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, Heart, LogOut, Menu, ShoppingBag, X } from "lucide-react";
import type { ClothSectionData } from "../../data/house";
import { navigationData } from "../../data/sections/navigation";
import { getCurrentUser, signOutAccount, subscribeAuth, type AuthUser } from "../../lib/auth";
import ClothButton from "./ClothButton";

interface FloatingMenuProps {
  navItems: ClothSectionData[];
  activeId: string;
  wishlistCount?: number;
  bagCount?: number;
  onOpenDrawer: (mode: "wishlist" | "bag") => void;
}

export default function FloatingMenu({
  navItems,
  activeId,
  wishlistCount = 0,
  bagCount = 0,
  onOpenDrawer,
}: FloatingMenuProps) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCollectionsOpen, setMobileCollectionsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [authUser, setAuthUser] = useState<AuthUser | null>(() => getCurrentUser());
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });
  const [barSize, setBarSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });

  const navRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const dropdownWrapRef = useRef<HTMLLIElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const hoverCloseTimer = useRef<number | null>(null);
  const lastScrollY = useRef(0);

  const openCollectionsMenu = () => {
    if (hoverCloseTimer.current !== null) {
      window.clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
    setHoveredKey("collections");
    setCollectionsOpen(true);
  };

  const scheduleCloseCollectionsMenu = () => {
    if (hoverCloseTimer.current !== null) {
      window.clearTimeout(hoverCloseTimer.current);
    }
    hoverCloseTimer.current = window.setTimeout(() => {
      setHoveredKey(null);
      setCollectionsOpen(false);
    }, 160);
  };

  const homeItem = navItems.find((s) => s.id === "hanging-silk") ?? navItems[0];
  const collectionItems = navItems.filter((s) => s.id !== "hanging-silk");
  const isCollectionActive = collectionItems.some((c) => c.id === activeId);
  const activeKey = isCollectionActive ? "collections" : "home";
  const targetKey = hoveredKey ?? activeKey;

  const updatePill = () => {
    const listEl = listRef.current;
    const itemEl = itemRefs.current[targetKey];
    if (!listEl || !itemEl) return;
    const listRect = listEl.getBoundingClientRect();
    const itemRect = itemEl.getBoundingClientRect();
    if (itemRect.width === 0) return;
    setPillStyle({
      left: itemRect.left - listRect.left,
      width: itemRect.width,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    updatePill();
  }, [targetKey]);

  useEffect(() => subscribeAuth(setAuthUser), []);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;
    const ro = new ResizeObserver(() => {
      const rect = navEl.getBoundingClientRect();
      setBarSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
      updatePill();
    });
    ro.observe(navEl);
    return () => ro.disconnect();
  }, [targetKey]);

  useEffect(() => {
    lastScrollY.current = window.scrollY || 0;
    const onScroll = () => {
      const y = window.scrollY || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.max(0, Math.min(1, y / docHeight)) : 0);
      if (mobileOpen || collectionsOpen) {
        setHidden(false);
        lastScrollY.current = y;
        return;
      }
      const delta = y - lastScrollY.current;
      if (y <= 80) setHidden(false);
      else if (delta > 8) setHidden(true);
      else if (delta < -4) setHidden(false);
      lastScrollY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen, collectionsOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setCollectionsOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (
        collectionsOpen &&
        dropdownWrapRef.current &&
        !dropdownWrapRef.current.contains(e.target as Node)
      ) {
        setCollectionsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [collectionsOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
    setCollectionsOpen(false);
  };

  const rx = barSize.h > 0 ? barSize.h / 2 : 26;
  const straightW = Math.max(0, barSize.w - rx * 2);
  const perimeter = barSize.w > 0 ? 2 * straightW + 2 * Math.PI * rx : 1;
  const dashOffset = perimeter * (1 - scrollProgress);

  return (
    <>
      <div className={`cloth-nav-wrap ${hidden ? "is-hidden" : ""}`}>
        <nav ref={navRef} className="cloth-nav" aria-label={navigationData.ariaLabel}>
          {barSize.w > 0 && barSize.h > 0 && (
            <svg
              className="cloth-nav-progress-ring"
              viewBox={`0 0 ${barSize.w} ${barSize.h}`}
              aria-hidden="true"
            >
              <rect
                x="1"
                y="1"
                width={Math.max(0, barSize.w - 2)}
                height={Math.max(0, barSize.h - 2)}
                rx={Math.max(0, rx - 1)}
                ry={Math.max(0, rx - 1)}
                className="cloth-nav-progress-track"
              />
              <rect
                x="1"
                y="1"
                width={Math.max(0, barSize.w - 2)}
                height={Math.max(0, barSize.h - 2)}
                rx={Math.max(0, rx - 1)}
                ry={Math.max(0, rx - 1)}
                className="cloth-nav-progress-thread"
                style={{ strokeDasharray: perimeter, strokeDashoffset: dashOffset }}
              />
            </svg>
          )}

          <a href={navigationData.brandHref} className="cloth-brand" onClick={handleLinkClick}>
            {navigationData.brand}
          </a>

          {/* Simplified Main Navigation: Home, Collections (dropdown), About, Contact */}
          <ul
            ref={listRef}
            className="cloth-nav-links cloth-nav-links--simple"
            onMouseLeave={() => setHoveredKey(null)}
          >
            <span
              aria-hidden="true"
              className={`cloth-nav-gold-pill ${pillStyle.ready ? "is-ready" : ""}`}
              style={{
                width: `${pillStyle.width}px`,
                transform: `translateX(${pillStyle.left}px)`,
              }}
            />

            {homeItem && (
              <li>
                <a
                  ref={(el) => {
                    itemRefs.current.home = el;
                  }}
                  href={`#${homeItem.id}`}
                  className={`cloth-nav-link ${targetKey === "home" ? "is-active" : ""}`}
                  onMouseEnter={() => setHoveredKey("home")}
                  onFocus={() => setHoveredKey("home")}
                  onBlur={() => setHoveredKey(null)}
                  onClick={handleLinkClick}
                >
                  {homeItem.navLabel}
                </a>
              </li>
            )}

            <li
              ref={dropdownWrapRef}
              className="cloth-dropdown-wrap"
              onMouseEnter={openCollectionsMenu}
              onMouseLeave={scheduleCloseCollectionsMenu}
            >
              <button
                ref={(el) => {
                  itemRefs.current.collections = el;
                }}
                type="button"
                aria-expanded={collectionsOpen}
                aria-haspopup="menu"
                className={`cloth-nav-link cloth-dropdown-trigger ${
                  targetKey === "collections" ? "is-active" : ""
                }`}
                onClick={() => setCollectionsOpen((prev) => !prev)}
                onFocus={() => setHoveredKey("collections")}
              >
                <span>Collections</span>
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className={`cloth-dropdown-chevron ${collectionsOpen ? "is-open" : ""}`}
                />
              </button>

              {collectionsOpen && (
                <div className="cloth-dropdown-panel" role="menu" aria-label="Collections">
                  {collectionItems.map((colItem) => (
                    <a
                      key={colItem.id}
                      href={`#${colItem.id}`}
                      role="menuitem"
                      className={`cloth-dropdown-item ${
                        activeId === colItem.id ? "is-active" : ""
                      }`}
                      onClick={handleLinkClick}
                    >
                      <span>{colItem.navLabel}</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </li>

            {navigationData.extraLinks.map((extra) => (
              <li key={extra.to}>
                <Link
                  ref={(el) => {
                    itemRefs.current[extra.to] = el;
                  }}
                  to={extra.to}
                  className={`cloth-nav-link ${targetKey === extra.to ? "is-active" : ""}`}
                  onMouseEnter={() => setHoveredKey(extra.to)}
                  onFocus={() => setHoveredKey(extra.to)}
                  onBlur={() => setHoveredKey(null)}
                  onClick={handleLinkClick}
                >
                  {extra.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right Actions: Wishlist, Bag, Visit Store, Sign Up */}
          <div className="cloth-nav-actions">
            <span className="cloth-nav-divider" aria-hidden="true" />

            <button
              type="button"
              className="cloth-icon-btn"
              aria-label={navigationData.wishlistLabel}
              title={navigationData.wishlistLabel}
              onClick={() => {
                setMobileOpen(false);
                onOpenDrawer("wishlist");
              }}
            >
              <Heart size={15} />
              {wishlistCount > 0 && <span className="cloth-icon-badge">{wishlistCount}</span>}
            </button>

            <button
              type="button"
              className="cloth-bag-btn"
              aria-label={`${navigationData.bagLabel} (${bagCount})`}
              title={navigationData.bagLabel}
              onClick={() => {
                setMobileOpen(false);
                onOpenDrawer("bag");
              }}
            >
              <ShoppingBag size={15} aria-hidden="true" />
              <span className="cloth-bag-label">{navigationData.bagLabel}</span>
              {bagCount > 0 && <span className="cloth-bag-badge">{bagCount}</span>}
            </button>

            <ClothButton
              label={navigationData.ctaLabel}
              href={navigationData.ctaHref}
              icon="arrow"
              onClick={handleLinkClick}
              className="cloth-pill-btn--compact cloth-nav-desktop-cta"
            />

            {authUser ? (
              <div className="cloth-user-pill">
                <span className="cloth-user-name">{authUser.fullName.split(" ")[0]}</span>
                <button
                  type="button"
                  className="cloth-signout-btn"
                  aria-label="Sign out"
                  title="Sign out"
                  onClick={signOutAccount}
                >
                  <LogOut size={13} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <Link to="/signup" className="cloth-signup-btn" onClick={handleLinkClick}>
                Sign Up
              </Link>
            )}

            <button
              type="button"
              className="cloth-menu-toggle"
              aria-label={
                mobileOpen ? navigationData.closeMenuLabel : navigationData.openMenuLabel
              }
              aria-expanded={mobileOpen}
              aria-controls="cloth-mobile-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile & Tablet Hamburger Drawer with Expandable Collections */}
      <div
        id="cloth-mobile-drawer"
        className={`cloth-mobile-drawer ${mobileOpen ? "is-open" : ""}`}
        aria-hidden={!mobileOpen}
      >
        <ul className="cloth-mobile-list">
          {homeItem && (
            <li>
              <a
                href={`#${homeItem.id}`}
                className={`cloth-mobile-link ${activeId === homeItem.id ? "is-active" : ""}`}
                onClick={handleLinkClick}
              >
                <span>{homeItem.navLabel}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </li>
          )}

          <li>
            <button
              type="button"
              aria-expanded={mobileCollectionsOpen}
              className={`cloth-mobile-link cloth-mobile-accordion-btn ${
                isCollectionActive ? "is-active" : ""
              }`}
              onClick={() => setMobileCollectionsOpen((prev) => !prev)}
            >
              <span>Collections</span>
              <ChevronDown
                size={18}
                aria-hidden="true"
                className={`cloth-dropdown-chevron ${mobileCollectionsOpen ? "is-open" : ""}`}
              />
            </button>

            {mobileCollectionsOpen && (
              <ul className="cloth-mobile-sublist">
                {collectionItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`cloth-mobile-sublink ${
                        activeId === item.id ? "is-active" : ""
                      }`}
                      onClick={handleLinkClick}
                    >
                      <span>{item.navLabel}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>

          {navigationData.extraLinks.map((extra) => (
            <li key={extra.to}>
              <Link to={extra.to} className="cloth-mobile-link" onClick={handleLinkClick}>
                <span>{extra.label}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}

          <li>
            <a
              href={navigationData.ctaHref}
              className={`cloth-mobile-link ${activeId === "footer" ? "is-active" : ""}`}
              onClick={handleLinkClick}
            >
              <span>{navigationData.ctaLabel}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </li>

          {!authUser && (
            <li>
              <Link to="/signup" className="cloth-mobile-link" onClick={handleLinkClick}>
                <span>Sign Up</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
          )}
        </ul>
      </div>
    </>
  );
}
