"use client";

import { useMemo, useState } from "react";
import AppShell from "@/components/AppShell";
import {
  Heart,
  Eye,
  ShoppingBag,
  TrendingUp,
  ArrowRight,
  ScanLine,
  Gem,
  Minus,
  Orbit,
  PenTool,
  PanelsTopLeft,
  Leaf,
  Moon,
  Radio,
  CalendarDays,
  ChevronDown,
  Search,
  X,
  Feather,
  Cpu,
  Layers,
} from "lucide-react";
import Link from "next/link";
import { ALL_ITEMS, FEATURED_ITEMS, type MarketplaceItem } from "@/lib/marketplace";
import {
  filterCatalog,
  sortCatalog,
  STYLES,
  PALETTES,
  SHAPES,
  type CatalogStyle,
  type PaletteName,
  type Shape,
} from "@/lib/catalog-generator";
import Pagination from "@/components/Pagination";
import { visualAssets } from "@/components/PageHero";

const ITEMS_PER_PAGE = 36;

/* ─── Collections : styles exacts du catalogue ───────────────────── */
const COLLECTION_STYLES: Record<string, CatalogStyle[]> = {
  Tendances:       [],
  Mariage:         ["wedding", "lace", "vintage"],
  Minimal:         ["minimal", "monochrome", "film-noir", "matte"],
  Chrome:          ["chrome", "iridescent", "glassmorphism", "futuristic"],
  Art:             ["art", "abstract", "impressionist", "watercolor", "surrealist", "ink-wash"],
  Festival:        ["glitter", "y2k", "acid", "aura", "nineties", "vaporwave"],
  Nature:          ["nature", "botanical", "micro-floral", "bioluminescent", "rustic"],
  Gothic:          ["gothic", "neo-gothic", "tarot", "grunge", "film-noir"],
  "Y2K & Cyber":   ["y2k", "cyberpunk", "glitch-art", "futuristic", "vaporwave"],
  Saisons:         ["tropical", "celestial", "galaxy", "floral"],
  "Ink & Encre":   ["ink-wash", "kintsugi", "asiatique"],
  "Glitch & Tech": ["glitch-art", "brutalist", "futuristic", "cyberpunk"],
  Textures:        ["textile", "terrazzo", "origami", "mosaic", "sculptural"],
};

const COLLECTIONS: { name: string; icon: typeof TrendingUp; image: string }[] = [
  { name: "Tendances",       icon: TrendingUp,   image: visualAssets.editorialHands },
  { name: "Mariage",         icon: Gem,          image: visualAssets.weddingHands },
  { name: "Minimal",         icon: Minus,        image: visualAssets.blackNails },
  { name: "Chrome",          icon: Orbit,        image: visualAssets.blueNails },
  { name: "Art",             icon: PenTool,      image: visualAssets.artHands },
  { name: "Festival",        icon: Radio,        image: visualAssets.festiveHands },
  { name: "Nature",          icon: Leaf,         image: visualAssets.yellowHand },
  { name: "Gothic",          icon: Moon,         image: visualAssets.blackNails },
  { name: "Y2K & Cyber",     icon: PanelsTopLeft,image: visualAssets.blueNails },
  { name: "Saisons",         icon: CalendarDays, image: visualAssets.artHands },
  { name: "Ink & Encre",     icon: Feather,      image: visualAssets.blackNails },
  { name: "Glitch & Tech",   icon: Cpu,          image: visualAssets.blueNails },
  { name: "Textures",        icon: Layers,       image: visualAssets.editorialHands },
];

const FINISHES = ["glossy", "matte", "satin", "chrome", "glitter"] as const;

/* hero image per collection */
const HERO_IMAGES: Record<string, { image: string; title: string; sub: string }> = {
  Tendances:       { image: visualAssets.editorialHands, title: "Les créations du moment.", sub: "Designs les plus regardés cette semaine." },
  Mariage:         { image: visualAssets.weddingHands,   title: "Pour le plus beau des jours.", sub: "Bridal, dentelle, perle — la manucure qui dure." },
  Minimal:         { image: visualAssets.blackNails,     title: "Moins, mais mieux.", sub: "Negative space, nude, trait unique. L'essentiel." },
  Chrome:          { image: visualAssets.blueNails,      title: "Reflets liquides.", sub: "Chrome, miroir, iridescent — la lumière captive." },
  Art:             { image: visualAssets.artHands,       title: "L'ongle comme toile.", sub: "Impressionnisme, aquarelle, surréalisme." },
  Festival:        { image: visualAssets.festiveHands,   title: "Sparkle, toujours.", sub: "Glitter, acid, Y2K — pour les nuits sans curfew." },
  Nature:          { image: visualAssets.yellowHand,     title: "La nature sous vernis.", sub: "Botanique, bioluminescent, forêt et mer." },
  Gothic:          { image: visualAssets.blackNails,     title: "Dans les ombres.", sub: "Velours mat, tarot, dentelle noire, grunge." },
  "Y2K & Cyber":   { image: visualAssets.blueNails,     title: "Retour vers demain.", sub: "Holo, glitch, cyberpunk — le futur était là." },
  Saisons:         { image: visualAssets.artHands,       title: "Toutes les saisons.", sub: "Tropical, céleste, floral — au fil de l'année." },
  "Ink & Encre":   { image: visualAssets.blackNails,     title: "Un trait, une intention.", sub: "Sumi-e, kintsugi, calligraphie sur kératine." },
  "Glitch & Tech": { image: visualAssets.blueNails,     title: "Le bug comme art.", sub: "Glitch, brutalist, futuriste — l'erreur assumée." },
  Textures:        { image: visualAssets.editorialHands, title: "Toucher interdit.", sub: "Tricot, terrazzo, origami, mosaïque." },
};

export default function ExplorePage() {
  const [activeCollection, setActiveCollection] = useState("Tendances");
  const [sortBy, setSortBy] = useState<"populaire" | "recent" | "prix-asc" | "prix-desc" | "alpha">("populaire");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [styleFilter, setStyleFilter] = useState<CatalogStyle | null>(null);
  const [paletteFilter, setPaletteFilter] = useState<PaletteName | null>(null);
  const [shapeFilter, setShapeFilter] = useState<Shape | null>(null);
  const [finishFilter, setFinishFilter] = useState<typeof FINISHES[number] | null>(null);

  const filtered = useMemo(() => {
    let items: MarketplaceItem[] = ALL_ITEMS;

    // Filtre par collection (styles exacts)
    if (activeCollection !== "Tendances") {
      const allowedStyles = COLLECTION_STYLES[activeCollection] ?? [];
      if (allowedStyles.length > 0) {
        items = items.filter((i) => allowedStyles.includes(i.style as CatalogStyle));
      }
    }

    // Filtres avancés
    items = filterCatalog(items, {
      styles: styleFilter ? [styleFilter] : undefined,
      palettes: paletteFilter ? [paletteFilter] : undefined,
      shapes: shapeFilter ? [shapeFilter] : undefined,
      finishes: finishFilter ? [finishFilter] : undefined,
      search: search.trim() || undefined,
    });

    return sortCatalog(items, sortBy);
  }, [activeCollection, sortBy, search, styleFilter, paletteFilter, shapeFilter, finishFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE);

  const clearFilters = () => {
    setStyleFilter(null);
    setPaletteFilter(null);
    setShapeFilter(null);
    setFinishFilter(null);
    setSearch("");
    setPage(1);
  };

  const hasActiveFilters = !!(styleFilter || paletteFilter || shapeFilter || finishFilter || search);

  const hero = HERO_IMAGES[activeCollection] ?? HERO_IMAGES["Tendances"]!;

  return (
    <AppShell>
      {/* ── HERO PLEINE LARGEUR ──────────────────────────────────── */}
      <div className="relative h-[52vh] min-h-[340px] max-h-[480px] overflow-hidden">
        <img
          key={hero.image}
          src={hero.image}
          alt={hero.title}
          className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-ink/10" />
        <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-10 sm:px-10 lg:px-16">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50">
            Marketplace · {ALL_ITEMS.length.toLocaleString("fr-FR")} designs
          </p>
          <h1 className="text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-3 text-base text-white/60 sm:text-lg">{hero.sub}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* ── ONGLETS COLLECTIONS ──────────────────────────────────── */}
        <div className="mb-6">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide -mx-1 px-1">
            {COLLECTIONS.map((col) => {
              const Icon = col.icon;
              const active = activeCollection === col.name;
              return (
                <button
                  key={col.name}
                  type="button"
                  onClick={() => {
                    setActiveCollection(col.name);
                    setPage(1);
                    clearFilters();
                  }}
                  className={`flex-shrink-0 flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    active
                      ? "bg-ink text-white shadow-md"
                      : "bg-white border border-line text-ink-light/60 hover:border-ink/30 hover:text-ink"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {col.name}
                  {active && (
                    <span className="ml-1 rounded-full bg-white/20 px-1.5 py-0.5 text-[10px] font-semibold">
                      {filtered.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── BARRE DE RECHERCHE + FILTRES ─────────────────────────── */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          {/* Recherche */}
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-light/30 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Rechercher…"
              className="w-full pl-9 pr-3 py-2 rounded-full border border-line bg-white text-sm placeholder:text-ink-light/30 focus:outline-none focus:border-rose/40 focus:ring-2 focus:ring-rose/10"
            />
          </div>

          {/* Filtres */}
          <FilterPill
            label="Style"
            value={styleFilter}
            options={STYLES.map((s) => ({ value: s, label: s }))}
            onChange={(v) => { setStyleFilter(v as CatalogStyle | null); setPage(1); }}
          />
          <FilterPill
            label="Couleur"
            value={paletteFilter}
            options={PALETTES.map((p) => ({ value: p.name, label: p.name }))}
            onChange={(v) => { setPaletteFilter(v as PaletteName | null); setPage(1); }}
          />
          <FilterPill
            label="Forme"
            value={shapeFilter}
            options={SHAPES.map((s) => ({ value: s, label: s }))}
            onChange={(v) => { setShapeFilter(v as Shape | null); setPage(1); }}
          />
          <FilterPill
            label="Finition"
            value={finishFilter}
            options={FINISHES.map((f) => ({ value: f, label: f }))}
            onChange={(v) => { setFinishFilter(v as typeof FINISHES[number] | null); setPage(1); }}
          />

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 text-xs text-rose hover:underline"
            >
              <X className="w-3 h-3" /> Effacer
            </button>
          )}

          {/* Sort */}
          <div className="ml-auto relative">
            <select
              value={sortBy}
              onChange={(e) => { setSortBy(e.target.value as typeof sortBy); setPage(1); }}
              className="appearance-none rounded-full border border-line bg-white py-2 pl-4 pr-8 text-sm font-medium text-ink focus:border-rose focus:outline-none cursor-pointer"
            >
              <option value="populaire">Populaires</option>
              <option value="recent">Récents</option>
              <option value="prix-asc">Prix ↑</option>
              <option value="prix-desc">Prix ↓</option>
              <option value="alpha">A→Z</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-light/40" />
          </div>
        </div>

        {/* ── NOMBRE DE RÉSULTATS ──────────────────────────────────── */}
        <div className="mb-5 text-sm text-ink-light/50">
          <span className="font-semibold text-ink">{filtered.length.toLocaleString("fr-FR")}</span> designs
          {activeCollection !== "Tendances" && (
            <span className="ml-1">dans <span className="text-rose font-medium">{activeCollection}</span></span>
          )}
        </div>

        {/* ── FEATURED (page 1, Tendances, sans filtres) ───────────── */}
        {safePage === 1 && !hasActiveFilters && activeCollection === "Tendances" && (
          <section className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-light/40 mb-4">En vedette</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {FEATURED_ITEMS.map((item) => (
                <ItemCard key={item.id} item={item} featured />
              ))}
            </div>
            <div className="my-10 flex items-center gap-4 text-xs text-ink-light/25 uppercase tracking-widest">
              <div className="flex-1 h-px bg-line" />
              <span>Catalogue · {(ALL_ITEMS.length - FEATURED_ITEMS.length).toLocaleString("fr-FR")} designs</span>
              <div className="flex-1 h-px bg-line" />
            </div>
          </section>
        )}

        {/* ── GRILLE ───────────────────────────────────────────────── */}
        {pageItems.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
            {pageItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-line bg-white px-6 py-16 text-center mb-8">
            <PanelsTopLeft className="w-8 h-8 text-rose mx-auto mb-3" />
            <p className="font-semibold text-ink">Aucun design pour ces critères.</p>
            <p className="text-sm text-ink-light/40 mt-1">Élargis les filtres ou change de collection.</p>
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 bg-ink text-white rounded-xl text-sm font-medium"
            >
              Réinitialiser
            </button>
          </div>
        )}

        <Pagination
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={(p) => {
            setPage(p);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />

        {/* ── CTA ──────────────────────────────────────────────────── */}
        <Link
          href="/create"
          className="mt-6 flex items-center justify-between rounded-3xl bg-ink px-8 py-7 text-white hover:bg-ink-light transition-colors"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-1">Design Studio</p>
            <h3 className="text-xl font-semibold">Ton design existe déjà — dans ta tête.</h3>
            <p className="text-sm text-white/50 mt-1">Décris-le. L'IA le compose sur tes vrais ongles.</p>
          </div>
          <ArrowRight className="w-6 h-6 text-rose flex-shrink-0 ml-6" />
        </Link>
      </div>
    </AppShell>
  );
}

/* ─── FilterPill ─────────────────────────────────────────────────── */
function FilterPill<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T | null;
  options: { value: T; label: string }[];
  onChange: (v: T | null) => void;
}) {
  return (
    <div className="relative">
      <select
        value={value ?? ""}
        onChange={(e) => onChange((e.target.value || null) as T | null)}
        className={`appearance-none rounded-full border py-2 pl-3.5 pr-7 text-xs font-medium transition-all cursor-pointer ${
          value
            ? "border-rose bg-rose/5 text-rose"
            : "border-line bg-white text-ink-light/60 hover:border-ink/25 hover:text-ink"
        }`}
      >
        <option value="">{label}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-ink-light/40" />
    </div>
  );
}

/* ─── ItemCard ───────────────────────────────────────────────────── */
function ItemCard({ item, featured = false }: { item: MarketplaceItem; featured?: boolean }) {
  return (
    <Link
      href={`/explore/${item.id}`}
      className="group rounded-2xl bg-white border border-line overflow-hidden hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
    >
      <div className={`relative overflow-hidden ${featured ? "aspect-[4/3]" : "aspect-square"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.imagePath ?? visualAssets.editorialHands}
          alt={item.name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Style badge */}
        <div className="absolute top-2.5 left-2.5">
          <span className="px-2 py-0.5 rounded-full bg-white/90 backdrop-blur text-[10px] font-semibold uppercase tracking-wide text-ink">
            {item.style}
          </span>
        </div>

        {/* Favori */}
        <button
          className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/80 backdrop-blur flex items-center justify-center hover:bg-white transition-colors"
          aria-label="Favoris"
          onClick={(e) => e.preventDefault()}
        >
          <Heart className="w-3 h-3 text-ink-light" />
        </button>

        {/* Prix + stats */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between">
          <span className="px-2 py-0.5 rounded-full bg-white/90 backdrop-blur text-xs font-semibold text-ink">
            {item.price}
          </span>
          <div className="flex items-center gap-2 text-white/90 text-[11px]">
            <span className="flex items-center gap-0.5">
              <Eye className="w-3 h-3" />
              {item.views > 1000 ? `${(item.views / 1000).toFixed(1)}k` : item.views}
            </span>
            <span className="flex items-center gap-0.5">
              <ShoppingBag className="w-3 h-3" /> {item.orders}
            </span>
          </div>
        </div>
      </div>

      {/* Infos */}
      <div className="px-3 py-2.5">
        <h3 className="text-sm font-semibold text-ink group-hover:text-rose transition-colors line-clamp-1">
          {item.name}
        </h3>
        <p className="text-[11px] text-ink-light/40 mt-0.5">{item.finish} · {item.shape}</p>
      </div>
    </Link>
  );
}
