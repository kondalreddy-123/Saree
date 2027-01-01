import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, LogOut, Menu, X } from "lucide-react";
import { HOUSE_NAME } from "../../data/house";
import { HOUSE_SECTIONS } from "../../data/sections";
import { getCurrentUser, signOutAccount, subscribeAuth, type AuthUser } from "../../lib/auth";

const COLLECTION_LINKS = HOUSE_SECTIONS.filter(
  (s) => Boolean(s.navLabel) && s.id !== "hanging-silk"
);

export default function AruviSubpageHeader() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [mobileCollectionsOpen, setMobileCollectionsOpen] = useState(false);
  const [authUser, setAuthUser] = useState<AuthUser | null>(() => getCurrentUser());
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const openDropdown = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setCollectionsOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setCollectionsOpen(false);
    }, 160);
  };

  useEffect(() => subscribeAuth(setAuthUser), []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCollectionsOpen(false);
        setOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (
        collectionsOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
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

  return (
    <header className="aruvi-sub-header">
      <div className="aruvi-sub-header-inner">
        <Link to="/" className="cloth-brand" onClick={() => setOpen(false)}>
          {HOUSE_NAME}
        </Link>

        <nav className="aruvi-sub-nav" aria-label="Site navigation">
          <Link
            to="/"
            className={`aruvi-sub-nav-link ${pathname === "/" ? "is-active" : ""}`}
          >
            Home
          </Link>

          <div
            ref={dropdownRef}
            className="cloth-dropdown-wrap"
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleCloseDropdown}
          >
            <button
              type="button"
              aria-expanded={collectionsOpen}
              aria-haspopup="menu"
              className={`aruvi-sub-nav-link aruvi-sub-dropdown-btn ${
                pathname === "/catalogue" ? "is-active" : ""
              }`}
              onClick={() => setCollectionsOpen((prev) => !prev)}
            >
              <span>Collections</span>
              <ChevronDown
                size={14}
                aria-hidden="true"
                className={`cloth-dropdown-chevron ${collectionsOpen ? "is-open" : ""}`}
              />
            </button>

            {collectionsOpen && (
              <div className="aruvi-sub-dropdown-panel" role="menu" aria-label="Collections">
                {COLLECTION_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={`/#${item.id}`}
                    role="menuitem"
                    className="aruvi-sub-dropdown-item"
                    onClick={() => setCollectionsOpen(false)}
                  >
                    {item.navLabel}
                  </a>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/about"
            className={`aruvi-sub-nav-link ${pathname === "/about" ? "is-active" : ""}`}
          >
            About
          </Link>

          <Link
            to="/contact"
            className={`aruvi-sub-nav-link ${pathname === "/contact" ? "is-active" : ""}`}
          >
            Contact
          </Link>
        </nav>

        <div className="aruvi-sub-right">
          {authUser ? (
            <div className="cloth-user-pill cloth-user-pill--light">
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
            <Link to="/signup" className="cloth-signup-btn" onClick={() => setOpen(false)}>
              Sign Up
            </Link>
          )}

          <button
            type="button"
            className="aruvi-sub-menu-btn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="aruvi-sub-mobile-nav" aria-label="Mobile site navigation">
          <Link
            to="/"
            className={`aruvi-sub-mobile-link ${pathname === "/" ? "is-active" : ""}`}
            onClick={() => setOpen(false)}
          >
            Home
          </Link>

          <button
            type="button"
            aria-expanded={mobileCollectionsOpen}
            className="aruvi-sub-mobile-link aruvi-sub-mobile-accordion"
            onClick={() => setMobileCollectionsOpen((prev) => !prev)}
          >
            <span>Collections</span>
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`cloth-dropdown-chevron ${mobileCollectionsOpen ? "is-open" : ""}`}
            />
          </button>

          {mobileCollectionsOpen && (
            <div className="aruvi-sub-mobile-sublist">
              {COLLECTION_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  className="aruvi-sub-mobile-sublink"
                  onClick={() => setOpen(false)}
                >
                  {item.navLabel}
                </a>
              ))}
            </div>
          )}

          <Link
            to="/about"
            className={`aruvi-sub-mobile-link ${pathname === "/about" ? "is-active" : ""}`}
            onClick={() => setOpen(false)}
          >
            About
          </Link>

          <Link
            to="/contact"
            className={`aruvi-sub-mobile-link ${pathname === "/contact" ? "is-active" : ""}`}
            onClick={() => setOpen(false)}
          >
            Contact
          </Link>
        </nav>
      )}
    </header>
  );
}
