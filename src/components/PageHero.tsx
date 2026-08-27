import type { ReactNode } from "react";

export const visualAssets = {
  editorialHands: "/images/hands-editorial.jpg",
  blackNails:     "/images/nails-black.jpg",
  artHands:       "/images/hands-art.jpg",
  weddingHands:   "/images/hands-wedding.jpg",
  yellowHand:     "/images/hand-yellow.jpg",
  blueNails:      "/images/nails-blue.jpg",
  jewelryHands:   "/images/hands-jewelry.jpg",
  festiveHands:   "/images/hands-festive.jpg",
  handVideo:      "/hand-video.mp4",
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
  label?: string;
  meta?: string;
  children?: ReactNode;
  compact?: boolean;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  label,
  meta,
  children,
  compact = false,
}: PageHeroProps) {
  return (
    <section className={`relative overflow-hidden ${compact ? "h-[38vh] min-h-[260px] max-h-[340px]" : "h-[52vh] min-h-[340px] max-h-[500px]"}`}>
      {/* Image pleine largeur */}
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading={compact ? "lazy" : "eager"}
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-ink/10" />

      {/* Contenu ancré en bas à gauche */}
      <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-9 sm:px-10 lg:px-14">
        {/* Eyebrow */}
        <div className="mb-3 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-rose flex-shrink-0" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50">
            {eyebrow}
          </p>
        </div>

        {/* Titre principal */}
        <h1 className={`font-semibold leading-[1.03] tracking-[-0.045em] text-white ${compact ? "text-3xl sm:text-4xl lg:text-5xl max-w-2xl" : "text-4xl sm:text-5xl lg:text-[3.8rem] max-w-3xl"}`}>
          {title}
        </h1>

        {/* Description */}
        {description && (
          <p className="mt-3 max-w-xl text-base leading-7 text-white/60 sm:text-lg">
            {description}
          </p>
        )}

        {/* Slot enfants + meta */}
        {(children || meta || label) && (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {children}
            {label && (
              <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80 backdrop-blur-sm">
                {label}
              </span>
            )}
            {meta && (
              <span className="text-xs font-medium text-white/40">{meta}</span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
