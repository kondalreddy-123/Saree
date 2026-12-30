import { useEffect, useState } from "react";
import { HOUSE_TAGLINE, type ClothItem } from "../data/house";
import { HOUSE_SECTIONS } from "../data/sections";
import { openingConfig } from "../data/sections/opening";
import ClothButton from "../components/cloth/ClothButton";
import ShineHeading from "../components/cloth/ShineHeading";
import AruviLogoMark from "../components/cloth/AruviLogoMark";
import LogoOpeningOverlay from "../components/cloth/LogoOpeningOverlay";
import FloatingMenu from "../components/cloth/FloatingMenu";
import HangingSilkHero from "../components/cloth/HangingSilkHero";
import SixArchesSection from "../components/cloth/SixArchesSection";
import TryALookSection from "../components/cloth/TryALookSection";
import EndlessSareeSection from "../components/cloth/EndlessSareeSection";
import AllSareesWheelSection from "../components/cloth/AllSareesWheelSection";
import ClothesRailSection from "../components/cloth/ClothesRailSection";
import FilmsSection from "../components/cloth/FilmsSection";
import BridalLampsSection from "../components/cloth/BridalLampsSection";
import LoomSection from "../components/cloth/LoomSection";
import ClothFooterSection from "../components/cloth/ClothFooterSection";
import BottomHouseRibbon from "../components/cloth/BottomHouseRibbon";
import HouseSideDrawer, { type BagEntry } from "../components/cloth/HouseSideDrawer";

const NAV_ITEMS = HOUSE_SECTIONS.filter((s) => Boolean(s.navLabel));

export default function HeritageOnePage() {
  const [activeId, setActiveId] = useState<string>(NAV_ITEMS[0]?.id ?? "hanging-silk");
  const [drapedIds, setDrapedIds] = useState<Record<string, boolean>>({
    [HOUSE_SECTIONS[0]?.id ?? "opening"]: true,
  });
  const [wishlistItems, setWishlistItems] = useState<ClothItem[]>([]);
  const [bagEntries, setBagEntries] = useState<BagEntry[]>([]);
  const [drawerMode, setDrawerMode] = useState<"bag" | "wishlist" | null>(null);

  const toggleWishlist = (item: ClothItem) => {
    setWishlistItems((prev) =>
      prev.some((x) => x.id === item.id)
        ? prev.filter((x) => x.id !== item.id)
        : [...prev, item]
    );
  };

  const addToBag = (item: ClothItem) => {
    setBagEntries((prev) => {
      const idx = prev.findIndex((e) => e.item.id === item.id);
      if (idx === -1) return [...prev, { item, qty: 1 }];
      const next = [...prev];
      next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
      return next;
    });
  };

  const addItemsToBag = (items: ClothItem[]) => {
    setBagEntries((prev) => {
      const next = [...prev];
      items.forEach((item) => {
        const idx = next.findIndex((e) => e.item.id === item.id);
        if (idx === -1) next.push({ item, qty: 1 });
        else next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
      });
      return next;
    });
  };

  const updateBagQty = (id: string, delta: number) => {
    setBagEntries((prev) =>
      prev
        .map((e) => (e.item.id === id ? { ...e, qty: e.qty + delta } : e))
        .filter((e) => e.qty > 0)
    );
  };

  const removeFromBag = (id: string) => {
    setBagEntries((prev) => prev.filter((e) => e.item.id !== id));
  };

  const removeFromWishlist = (id: string) => {
    setWishlistItems((prev) => prev.filter((i) => i.id !== id));
  };

  const bagIds = bagEntries.map((e) => e.item.id);
  const bagCount = bagEntries.reduce((sum, e) => sum + e.qty, 0);

  useEffect(() => {
    document.title = HOUSE_TAGLINE;
  }, []);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-cloth-section]"));
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute("id");
          if (!id) return;
          if (entry.isIntersecting) {
            setDrapedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
            if (entry.intersectionRatio >= 0.35) setActiveId(id);
          }
        });
      },
      { threshold: [0.15, 0.35, 0.6] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="cloth-house">
      <LogoOpeningOverlay heroId="hanging-silk" />

      <FloatingMenu
        navItems={NAV_ITEMS}
        activeId={activeId}
        wishlistCount={wishlistItems.length}
        bagCount={bagCount}
        onOpenDrawer={(mode) => setDrawerMode(mode)}
      />

      <main>
        {HOUSE_SECTIONS.map((section, idx) => {
          if (section.id === "hanging-silk") {
            return (
              <HangingSilkHero
                key={section.id}
                id={section.id}
                isDraped={Boolean(drapedIds[section.id])}
                wishlistIds={wishlistItems.map((i) => i.id)}
                bagIds={bagIds}
                onToggleWishlist={toggleWishlist}
                onAddToBag={addToBag}
              />
            );
          }
          if (section.id === "six-arches") {
            return (
              <SixArchesSection
                key={section.id}
                id={section.id}
                isDraped={Boolean(drapedIds[section.id])}
              />
            );
          }
          if (section.id === "try-a-look") {
            return (
              <TryALookSection
                key={section.id}
                id={section.id}
                isDraped={Boolean(drapedIds[section.id])}
                wishlistIds={wishlistItems.map((i) => i.id)}
                bagIds={bagIds}
                onToggleWishlist={toggleWishlist}
                onAddItemsToBag={addItemsToBag}
              />
            );
          }
          if (section.id === "endless-saree") {
            return (
              <EndlessSareeSection
                key={section.id}
                id={section.id}
                isDraped={Boolean(drapedIds[section.id])}
                wishlistIds={wishlistItems.map((i) => i.id)}
                bagIds={bagIds}
                onToggleWishlist={toggleWishlist}
                onAddToBag={addToBag}
              />
            );
          }
          if (section.id === "all-sarees") {
            return (
              <AllSareesWheelSection
                key={section.id}
                id={section.id}
                isDraped={Boolean(drapedIds[section.id])}
                wishlistIds={wishlistItems.map((i) => i.id)}
                bagIds={bagIds}
                onToggleWishlist={toggleWishlist}
                onAddToBag={addToBag}
              />
            );
          }
          if (section.id === "clothes-rail") {
            return (
              <ClothesRailSection
                key={section.id}
                id={section.id}
                isDraped={Boolean(drapedIds[section.id])}
                wishlistIds={wishlistItems.map((i) => i.id)}
                bagIds={bagIds}
                onToggleWishlist={toggleWishlist}
                onAddToBag={addToBag}
              />
            );
          }
          if (section.id === "films") {
            return (
              <FilmsSection
                key={section.id}
                id={section.id}
                isDraped={Boolean(drapedIds[section.id])}
                wishlistIds={wishlistItems.map((i) => i.id)}
                bagIds={bagIds}
                onToggleWishlist={toggleWishlist}
                onAddToBag={addToBag}
              />
            );
          }
          if (section.id === "bridal-lamps") {
            return (
              <BridalLampsSection
                key={section.id}
                id={section.id}
                isDraped={Boolean(drapedIds[section.id])}
                wishlistIds={wishlistItems.map((i) => i.id)}
                bagIds={bagIds}
                onToggleWishlist={toggleWishlist}
                onAddToBag={addToBag}
              />
            );
          }
          if (section.id === "loom") {
            return (
              <LoomSection
                key={section.id}
                id={section.id}
                isDraped={Boolean(drapedIds[section.id])}
                bagIds={bagIds}
                onAddItemsToBag={addItemsToBag}
              />
            );
          }
          if (section.id === "footer") {
            return (
              <ClothFooterSection
                key={section.id}
                id={section.id}
                isDraped={Boolean(drapedIds[section.id])}
              />
            );
          }

          const Tag = section.isFooter ? "footer" : "section";
          const isDraped = Boolean(drapedIds[section.id]);

          return (
            <Tag
              key={section.id}
              id={section.id}
              data-cloth-section
              aria-label={`${section.headingLead} ${section.headingShine}`}
              className={`cloth-section cloth-section--${section.surface} ${
                isDraped ? "is-draped" : ""
              }`}
            >
              <div className="cloth-stage">
                {section.id === "opening" ? (
                  <AruviLogoMark
                    houseName={openingConfig.houseName}
                    estdLabel={openingConfig.estdLabel}
                    estdYear={openingConfig.estdYear}
                    mode="still"
                  />
                ) : (
                  <>
                    <span className="cloth-index">{section.index}</span>
                    <ShineHeading
                      lead={section.headingLead}
                      shine={section.headingShine}
                      as={idx === 0 ? "h1" : "h2"}
                    />
                    <p className="cloth-subtitle">{section.subtitle}</p>
                  </>
                )}

                {section.ctaLabel && section.ctaHref && (
                  <div className="cloth-stage-cta">
                    <ClothButton
                      label={section.ctaLabel}
                      href={section.ctaHref}
                      icon={section.ctaIcon ?? "arrow"}
                    />
                  </div>
                )}
              </div>
            </Tag>
          );
        })}
      </main>

      <BottomHouseRibbon />

      <HouseSideDrawer
        mode={drawerMode}
        bagEntries={bagEntries}
        wishlistItems={wishlistItems}
        onClose={() => setDrawerMode(null)}
        onUpdateQty={updateBagQty}
        onRemoveFromBag={removeFromBag}
        onRemoveFromWishlist={removeFromWishlist}
        onMoveWishlistToBag={(item) => {
          addToBag(item);
          setDrawerMode("bag");
        }}
      />
    </div>
  );
}
