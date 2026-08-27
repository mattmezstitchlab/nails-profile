/**
 * Générateur paramétrique du catalogue AIME® — L'ongle que l'on aime.
 *
 * 58 styles × 40 palettes × 8 formes × 2 motifs = jusqu'à
 * 37 000 combinaisons uniques.
 *
 * Chaque item a un nom éditorial, une description, des tags,
 * des métriques réalistes, ET un identifiant de motif visuel pour le rendu CSS/SVG.
 *
 * Le catalogue statique final vit dans src/data/catalog.ts.
 */

export type CatalogStyle =
  // ── Classiques fondateurs ──────────────────────────────────────
  | "minimal"
  | "french"
  | "chrome"
  | "luxury"
  | "floral"
  | "gothic"
  | "kawaii"
  | "y2k"
  | "nature"
  | "wedding"
  | "art"
  | "abstract"
  | "tribal"
  | "celestial"
  | "tropical"
  | "vintage"
  | "geometric"
  | "ombre"
  | "glitter"
  | "matte"
  // ── 2e génération 2026 ─────────────────────────────────────────
  | "baroque"
  | "cyberpunk"
  | "deco"
  | "op-art"
  | "streetwear"
  | "ethno"
  | "vaporwave"
  | "nineties"
  | "neo-gothic"
  | "memphis"
  | "monochrome"
  | "mosaic"
  | "watercolor"
  | "sculptural"
  | "futuristic"
  | "asiatique"
  | "botanical"
  | "rustic"
  // ── 3e génération — Ultra créatif ──────────────────────────────
  | "glassmorphism"   // transparent, flou, bulles
  | "bioluminescent"  // organismes marins lumineux
  | "kintsugi"        // or sur brisures, wabi-sabi
  | "glitch-art"      // pixels cassés, artefacts numériques
  | "ink-wash"        // lavis d'encre sumi-e
  | "tarot"           // symbolisme ésotérique, médaillons
  | "grunge"          // texture sale, punk, déchiré
  | "aura"            // halo coloré, champ énergétique
  | "film-noir"       // photo noir & blanc contrastée
  | "impressionist"   // Monet, touches courtes, lumière
  | "terrazzo"        // granito coloré, confetti de pierre
  | "lace"            // dentelle fine, broderie
  | "galaxy"          // nebuleuse, nuage de poussière stellaire
  | "acid"            // tie-dye acide, couleurs fluorescentes
  | "origami"         // pliages géométriques japonais
  | "micro-floral"    // fleurs minuscules, macro botanique
  | "brutalist"       // design brutal, typographie massive
  | "iridescent"      // nacre, huile sur eau, shift de couleur
  | "textile"         // tricot, tissage, point de croix
  | "surrealist";     // Salvador Dalí, Magritte, onirique

export const STYLES: CatalogStyle[] = [
  // Classiques
  "minimal", "french", "chrome", "luxury", "floral", "gothic", "kawaii",
  "y2k", "nature", "wedding", "art", "abstract", "tribal", "celestial",
  "tropical", "vintage", "geometric", "ombre", "glitter", "matte",
  // 2e génération
  "baroque", "cyberpunk", "deco", "op-art", "streetwear", "ethno",
  "vaporwave", "nineties", "neo-gothic", "memphis", "monochrome",
  "mosaic", "watercolor", "sculptural", "futuristic", "asiatique",
  "botanical", "rustic",
  // 3e génération
  "glassmorphism", "bioluminescent", "kintsugi", "glitch-art", "ink-wash",
  "tarot", "grunge", "aura", "film-noir", "impressionist", "terrazzo",
  "lace", "galaxy", "acid", "origami", "micro-floral", "brutalist",
  "iridescent", "textile", "surrealist",
];

export type PatternKind =
  // Basiques
  | "solid"
  | "gradient"
  | "chevron"
  | "stripes"
  | "dots"
  | "grid"
  | "checker"
  | "wave"
  | "diamond"
  | "tribal"
  | "florals"
  | "starburst"
  | "constellation"
  | "marble"
  | "watercolor"
  | "halftone"
  | "circuit"
  | "leopard"
  | "honeycomb"
  | "herringbone"
  | "psychedelic"
  | "ascii"
  | "splatter"
  | "swirl"
  | "french-classic"
  | "french-modern"
  | "french-double"
  | "ombre-vertical"
  | "ombre-horizontal"
  | "ombre-radial"
  | "glitter-dust"
  | "glitter-chunky"
  | "chrome-mirror"
  | "chrome-holographic"
  | "matte-velvet"
  | "negative-space"
  // Nouveaux motifs ultra-créatifs
  | "kintsugi-cracks"    // fissures dorées wabi-sabi
  | "iris-bloom"         // pétales d'iris déployées
  | "glitch-bars"        // barres de glitch numérique
  | "ink-splat"          // éclaboussure d'encre sumi
  | "bubble-glass"       // bulles de verre superposées
  | "tarot-symbols"      // lune, soleil, étoile, roue
  | "lace-filigree"      // réseau de dentelle fine
  | "nebula-cloud"       // nuage stellaire diffus
  | "acid-swirl"         // tie-dye tourbillonnant
  | "origami-folds"      // triangles de pliage
  | "aura-rings"         // anneaux concentriques colorés
  | "micro-dots"         // micro-pois denses comme sérigraphie
  | "torn-edge"          // bord déchiré grunge
  | "brushstroke"        // coup de pinceau large
  | "terrazzo-chips"     // éclats de terrazzo
  | "knit-texture"       // maille tricot
  | "surreal-eye"        // œil sur un fond inattendu
  | "neon-outline"       // contour néon sur fond noir
  | "micro-floral"       // micro-fleurs densément packées
  | "geometric";         // alias formes géométriques génériques

export type PaletteName =
  // Classiques
  | "noir" | "blanc" | "rouge" | "rose" | "corail" | "orange" | "jaune"
  | "dore" | "kaki" | "vert" | "menthe" | "turquoise" | "cyan" | "bleu"
  | "marine" | "lavande" | "violet" | "magenta" | "marron" | "beige"
  | "nude" | "bordeaux" | "bronze" | "argent" | "creme"
  // Nouvelles palettes — ultra créatives
  | "neon-vert"     // vert fluo électrique
  | "neon-rose"     // rose fluo
  | "absinthe"      // vert chartreuse trouble
  | "graphite"      // gris ardoise profond
  | "biolum"        // bleu-vert bioluminescent
  | "celadon"       // vert céladon céramique
  | "ecorce"        // marron forêt sombre
  | "pivoine"       // rose pivoine saturé
  | "nacre"         // blanc nacré irisé
  | "cobalt"        // bleu cobalt intense
  | "encre"         // noir encre avec reflets
  | "safran"        // jaune safran épicé
  | "amarante"      // rouge amarante profond
  | "glacier"       // bleu glacier translucide
  | "ochre";        // ocre terre de Sienne

export const PALETTES: { name: PaletteName; colors: [string, string, string] }[] = [
  // Classiques
  { name: "noir",      colors: ["#0a0a0a", "#1f1f1f", "#3a3a3a"] },
  { name: "blanc",     colors: ["#fefefe", "#e8e8e8", "#cfcfcf"] },
  { name: "rouge",     colors: ["#c8102e", "#8b0a1a", "#e5445f"] },
  { name: "rose",      colors: ["#f7c7d7", "#e62e6b", "#ffd1dc"] },
  { name: "corail",    colors: ["#ff7f50", "#d95f3a", "#ff9d7a"] },
  { name: "orange",    colors: ["#ff8c00", "#cc6600", "#ffaa33"] },
  { name: "jaune",     colors: ["#ffd700", "#d4a017", "#fff099"] },
  { name: "dore",      colors: ["#d4af37", "#a17c1a", "#f4d77a"] },
  { name: "kaki",      colors: ["#6b7c3a", "#4a5828", "#8fa354"] },
  { name: "vert",      colors: ["#2d6a4f", "#1b4332", "#52b788"] },
  { name: "menthe",    colors: ["#b8e6c8", "#7fc8a0", "#dff3e2"] },
  { name: "turquoise", colors: ["#40e0d0", "#20b2aa", "#7fffd4"] },
  { name: "cyan",      colors: ["#00bcd4", "#0097a7", "#62d3e0"] },
  { name: "bleu",      colors: ["#1e88e5", "#0d47a1", "#64b5f6"] },
  { name: "marine",    colors: ["#0d1b2a", "#1b263b", "#415a77"] },
  { name: "lavande",   colors: ["#b39ddb", "#7e57c2", "#d1c4e9"] },
  { name: "violet",    colors: ["#6a0dad", "#4a148c", "#9c27b0"] },
  { name: "magenta",   colors: ["#e91e63", "#ad1457", "#f48fb1"] },
  { name: "marron",    colors: ["#5d4037", "#3e2723", "#8d6e63"] },
  { name: "beige",     colors: ["#d7c4a3", "#a8956a", "#e8dcc0"] },
  { name: "nude",      colors: ["#e8c4a0", "#c8a280", "#f0d5b8"] },
  { name: "bordeaux",  colors: ["#7b1e3a", "#4a0e22", "#a14458"] },
  { name: "bronze",    colors: ["#cd7f32", "#8b4513", "#e09b5a"] },
  { name: "argent",    colors: ["#c0c0c0", "#888888", "#e0e0e0"] },
  { name: "creme",     colors: ["#fffdd0", "#e8e0b0", "#fefae0"] },
  // Nouvelles palettes ultra créatives
  { name: "neon-vert",  colors: ["#39ff14", "#00b300", "#ccff00"] },
  { name: "neon-rose",  colors: ["#ff006e", "#ff4da6", "#ff99cc"] },
  { name: "absinthe",   colors: ["#b5e550", "#7ec400", "#d4f54a"] },
  { name: "graphite",   colors: ["#2e2e2e", "#4a4a4a", "#6d6d6d"] },
  { name: "biolum",     colors: ["#00f5d4", "#003f5c", "#7affee"] },
  { name: "celadon",    colors: ["#ace1af", "#6ab187", "#d0f0c0"] },
  { name: "ecorce",     colors: ["#3b1f0d", "#6b3a2a", "#9b5e40"] },
  { name: "pivoine",    colors: ["#e63a78", "#c2185b", "#ff80ab"] },
  { name: "nacre",      colors: ["#f5f0e8", "#e8dcd0", "#c8bdb0"] },
  { name: "cobalt",     colors: ["#0047ab", "#002366", "#4169e1"] },
  { name: "encre",      colors: ["#1a1a2e", "#16213e", "#533483"] },
  { name: "safran",     colors: ["#f4a60a", "#c77c02", "#ffd05b"] },
  { name: "amarante",   colors: ["#9c1c37", "#6b0f24", "#d4425a"] },
  { name: "glacier",    colors: ["#b8d8e8", "#7ab8d4", "#e0f0f8"] },
  { name: "ochre",      colors: ["#cc7722", "#a05c00", "#e09040"] },
];

export type Shape =
  | "natural" | "almond" | "oval" | "square" | "coffin"
  | "stiletto" | "round" | "ballerina";

export const SHAPES: Shape[] = [
  "natural", "almond", "oval", "square", "coffin", "stiletto", "round", "ballerina",
];

export const STUDIO = { name: "AIME® Studio", tone: "#e62e6b" } as const;

/* ═══════════════════════════════════════════════════════════════════
   MAPPING STYLE → MOTIFS
═══════════════════════════════════════════════════════════════════ */

const PATTERNS_BY_STYLE: Record<CatalogStyle, PatternKind[]> = {
  // Classiques
  minimal:      ["solid", "negative-space", "gradient", "micro-dots"],
  french:       ["french-classic", "french-modern", "french-double"],
  chrome:       ["chrome-mirror", "chrome-holographic", "solid", "neon-outline"],
  luxury:       ["solid", "stripes", "chevron", "kintsugi-cracks"],
  floral:       ["florals", "solid", "watercolor", "iris-bloom", "micro-floral"],
  gothic:       ["solid", "stripes", "diamond", "torn-edge"],
  kawaii:       ["dots", "stripes", "florals", "starburst", "micro-dots"],
  y2k:          ["chrome-holographic", "starburst", "halftone", "checker", "aura-rings"],
  nature:       ["florals", "watercolor", "marble", "brushstroke"],
  wedding:      ["solid", "florals", "gradient", "lace-filigree"],
  art:          ["swirl", "splatter", "stripes", "wave", "brushstroke"],
  abstract:     ["swirl", "wave", "halftone", "diamond"],
  tribal:       ["tribal", "chevron", "diamond", "stripes"],
  celestial:    ["constellation", "starburst", "solid", "wave", "nebula-cloud"],
  tropical:     ["florals", "wave", "stripes", "iris-bloom"],
  vintage:      ["florals", "stripes", "dots", "lace-filigree"],
  geometric:    ["grid", "diamond", "honeycomb", "checker", "chevron", "origami-folds"],
  ombre:        ["ombre-vertical", "ombre-horizontal", "ombre-radial"],
  glitter:      ["glitter-dust", "glitter-chunky", "solid"],
  matte:        ["matte-velvet", "solid"],
  // 2e génération
  baroque:      ["swirl", "florals", "diamond", "stripes", "lace-filigree"],
  cyberpunk:    ["circuit", "grid", "chrome-mirror", "ascii", "glitch-bars", "neon-outline"],
  deco:         ["chevron", "diamond", "stripes", "starburst", "origami-folds"],
  "op-art":     ["wave", "checker", "diamond", "halftone", "aura-rings"],
  streetwear:   ["halftone", "checker", "stripes", "ascii", "torn-edge"],
  ethno:        ["tribal", "diamond", "honeycomb", "herringbone"],
  vaporwave:    ["gradient", "grid", "halftone", "checker", "neon-outline"],
  nineties:     ["dots", "stripes", "halftone", "chrome-holographic"],
  "neo-gothic": ["swirl", "diamond", "stripes", "lace-filigree", "torn-edge"],
  memphis:      ["dots", "stripes", "diamond", "halftone"],
  monochrome:   ["solid", "stripes", "dots", "grid"],
  mosaic:       ["honeycomb", "diamond", "grid", "terrazzo-chips"],
  watercolor:   ["watercolor", "splatter", "wave", "brushstroke"],
  sculptural:   ["solid", "gradient", "swirl"],
  futuristic:   ["circuit", "grid", "chrome-mirror", "glitch-bars"],
  asiatique:    ["florals", "wave", "diamond", "ink-splat"],
  botanical:    ["florals", "leopard", "iris-bloom", "micro-floral"],
  rustic:       ["marble", "herringbone", "solid"],
  // 3e génération
  glassmorphism:  ["bubble-glass", "gradient", "solid", "aura-rings"],
  bioluminescent: ["nebula-cloud", "constellation", "aura-rings", "neon-outline"],
  kintsugi:       ["kintsugi-cracks", "marble", "solid"],
  "glitch-art":   ["glitch-bars", "ascii", "checker", "stripes"],
  "ink-wash":     ["ink-splat", "brushstroke", "watercolor", "splatter"],
  tarot:          ["tarot-symbols", "constellation", "diamond", "swirl"],
  grunge:         ["torn-edge", "splatter", "stripes", "marble"],
  aura:           ["aura-rings", "gradient", "nebula-cloud", "psychedelic"],
  "film-noir":    ["solid", "stripes", "negative-space", "brushstroke"],
  impressionist:  ["brushstroke", "splatter", "watercolor", "wave"],
  terrazzo:       ["terrazzo-chips", "splatter", "dots", "marble"],
  lace:           ["lace-filigree", "florals", "dots", "negative-space"],
  galaxy:         ["nebula-cloud", "constellation", "glitter-dust", "psychedelic"],
  acid:           ["acid-swirl", "psychedelic", "splatter", "aura-rings"],
  origami:        ["origami-folds", "chevron", "diamond", "geometric"],
  "micro-floral": ["micro-floral", "iris-bloom", "dots", "florals"],
  brutalist:      ["grid", "stripes", "solid", "checker"],
  iridescent:     ["chrome-holographic", "bubble-glass", "aura-rings", "gradient"],
  textile:        ["knit-texture", "herringbone", "checker", "stripes"],
  surrealist:     ["surreal-eye", "swirl", "splatter", "tarot-symbols"],
};

/* ═══════════════════════════════════════════════════════════════════
   NOMS ÉDITORIAUX
═══════════════════════════════════════════════════════════════════ */

const NAME_PARTS: Record<CatalogStyle, { prefix: string[]; suffix: string[] }> = {
  // Classiques
  minimal:      { prefix: ["Pure", "Nude", "Linen", "Clarity", "Soft", "Whisper", "Still", "Hush"], suffix: ["Lines", "Veil", "Trace", "Form", "Pause", "Edit"] },
  french:       { prefix: ["Parisian", "Riviera", "Atelier", "Café Flore", "Montmartre", "Rive Gauche"], suffix: ["Tip", "Smile", "Edge", "Classic", "Moment"] },
  chrome:       { prefix: ["Liquid", "Mirror", "Solar", "Mercury", "Polaris", "Silver", "Void"], suffix: ["Chrome", "Reflection", "Pulse", "Surface", "Shift"] },
  luxury:       { prefix: ["Maison", "Gilded", "Royal", "Heritage", "Palais", "Grand"], suffix: ["Gold", "Velvet", "Crown", "Reserve", "Carat"] },
  floral:       { prefix: ["Botanical", "Spring", "Bloom", "Meadow", "Cherry", "Wild", "Garden"], suffix: ["Petal", "Bloom", "Vine", "Stem", "Blossom"] },
  gothic:       { prefix: ["Dark", "Velvet", "Raven", "Nocturne", "Phantom", "Morticia", "Void"], suffix: ["Velvet", "Oxblood", "Crypt", "Altar", "Lament"] },
  kawaii:       { prefix: ["Sweet", "Marshmallow", "Bubble", "Cloud", "Pixie", "Boba", "Mochi"], suffix: ["Heart", "Bow", "Charm", "Pop", "Kiss"] },
  y2k:          { prefix: ["Holographic", "Cyber", "Vapor", "Galaxy", "Plasma", "Chrome Baby", "2000"], suffix: ["Dream", "Beam", "Pop", "Holo", "Crash"] },
  nature:       { prefix: ["Mossy", "Forest", "Earth", "River", "Cedar", "Lichen", "Petrichor"], suffix: ["Pebble", "Fern", "Bark", "Moss", "Stone"] },
  wedding:      { prefix: ["Bridal", "Pearl", "Ivory", "Lace", "Veil", "Magnolia", "First Dance"], suffix: ["Promise", "Pearl", "Eternal", "Grace", "Whisper"] },
  art:          { prefix: ["Gallery", "Studio", "Modern", "Canvas", "Atelier", "Exhibit"], suffix: ["Composition", "Stroke", "Sketch", "Study", "Edition"] },
  abstract:     { prefix: ["Geometric", "Cubist", "Modernist", "Bauhaus", "Mondrian", "Raster"], suffix: ["Form", "Block", "Plane", "Field", "Void"] },
  tribal:       { prefix: ["Saharan", "Tribal", "Aztec", "Maya", "Tuareg", "Andean"], suffix: ["Mark", "Glyph", "Pattern", "Totem", "Sign"] },
  celestial:    { prefix: ["Lunar", "Solar", "Stellar", "Cosmic", "Aurora", "Solstice", "Equinox"], suffix: ["Constellation", "Glow", "Halo", "Phase", "Transit"] },
  tropical:     { prefix: ["Tropical", "Island", "Bali", "Mango", "Hibiscus", "Zanzibar", "Lagoon"], suffix: ["Paradise", "Bloom", "Reef", "Shore", "Grove"] },
  vintage:      { prefix: ["Vintage", "Retro", "Heritage", "Belle", "Nostalgia", "Grandma's"], suffix: ["Lace", "Rose", "Ink", "Letter", "Brooch"] },
  geometric:    { prefix: ["Angular", "Polygon", "Prism", "Lattice", "Tessellated", "Euclidean"], suffix: ["Grid", "Triangle", "Frame", "Ratio", "Point"] },
  ombre:        { prefix: ["Soft", "Dawn", "Dusk", "Misty", "Flowing", "Gradient", "Horizon"], suffix: ["Fade", "Drift", "Wash", "Blend", "Melt"] },
  glitter:      { prefix: ["Glittering", "Sparkle", "Shimmer", "Twinkling", "Disco", "Firework"], suffix: ["Dazzle", "Glow", "Beam", "Flash", "Burst"] },
  matte:        { prefix: ["Matte", "Velvet", "Suede", "Cashmere", "Powdery", "Flat"], suffix: ["Finish", "Surface", "Plane", "Touch", "Layer"] },
  // 2e génération
  baroque:      { prefix: ["Ornate", "Gilded", "Opulent", "Versailles", "Palatial", "Brocade"], suffix: ["Ornament", "Scroll", "Filigree", "Curlicue", "Flourish"] },
  cyberpunk:    { prefix: ["Neon", "Glitch", "Synth", "Rogue", "Hacker", "Dystopia"], suffix: ["Circuit", "Pulse", "Static", "Drain", "Override"] },
  deco:         { prefix: ["Deco", "Streamline", "Chrysler", "Bauhaus", "Odeon"], suffix: ["Fan", "Sunburst", "Arc", "Frieze", "Ray"] },
  "op-art":     { prefix: ["Op", "Optical", "Hypnotic", "Vasarely", "Riley", "Kinetic"], suffix: ["Wave", "Illusion", "Drift", "Vibration", "Loop"] },
  streetwear:   { prefix: ["Street", "Urban", "Graffiti", "Drop", "Off-Grid", "B-Side"], suffix: ["Tag", "Mark", "Drop", "Run", "Series"] },
  ethno:        { prefix: ["Saharan", "Berber", "Maya", "Inca", "Dogon", "Amazigh"], suffix: ["Weave", "Knot", "Tribe", "Stitch", "Symbol"] },
  vaporwave:    { prefix: ["Vapor", "Aesthetic", "Pastel Net", "404", "A E S T H E T I C"], suffix: ["Wave", "Grid", "Glitch", "Mall", "Memory"] },
  nineties:     { prefix: ["90s", "MTV", "Grunge Lite", "Rave", "Dial-Up", "Tamagotchi"], suffix: ["Pop", "Beats", "Rewind", "Mixtape", "VHS"] },
  "neo-gothic": { prefix: ["Neo", "Twilight", "Mourning", "Séraphim", "Vesper"], suffix: ["Spire", "Shade", "Wing", "Relic", "Vigil"] },
  memphis:      { prefix: ["Memphis", "Sottsass", "Postmodern", "Zig", "Primary"], suffix: ["Squiggle", "Dot", "Pop", "Block", "Zag"] },
  monochrome:   { prefix: ["Mono", "Pure", "Single", "Total", "One"], suffix: ["Line", "Block", "Form", "Tone", "Field"] },
  mosaic:       { prefix: ["Mosaic", "Tessera", "Tiled", "Byzantine", "Ravenna"], suffix: ["Tile", "Piece", "Fragment", "Andamento", "Opus"] },
  watercolor:   { prefix: ["Water", "Aquarelle", "Wash", "Bloom", "Humid"], suffix: ["Bleed", "Stain", "Flow", "Puddle", "Pool"] },
  sculptural:   { prefix: ["Sculpted", "Carved", "Embossed", "Relief", "Cast"], suffix: ["Relief", "Form", "Volume", "Mass", "Edge"] },
  futuristic:   { prefix: ["Future", "Hyper", "Neo", "Synth", "Proxima"], suffix: ["Drive", "Tech", "Plex", "Core", "Node"] },
  asiatique:    { prefix: ["Sakura", "Zen", "Hanami", "Ukiyo-e", "Wabi", "Sabi"], suffix: ["Branch", "Petal", "Wave", "Stone", "Path"] },
  botanical:    { prefix: ["Verdant", "Botanical", "Wild", "Fern", "Pressed"], suffix: ["Garden", "Leaf", "Fern", "Root", "Frond"] },
  rustic:       { prefix: ["Rustic", "Cabin", "Earthy", "Hearth", "Harvest"], suffix: ["Wood", "Bark", "Stone", "Grain", "Knot"] },
  // 3e génération
  glassmorphism:  { prefix: ["Glass", "Blur", "Frost", "Transparent", "Crystal", "Lucid"], suffix: ["Panel", "Bubble", "Haze", "Layer", "Depth"] },
  bioluminescent: { prefix: ["Biolum", "Deep Sea", "Angler", "Abyssal", "Glow"], suffix: ["Pulse", "Orb", "Bloom", "Trace", "Signal"] },
  kintsugi:       { prefix: ["Kintsugi", "Golden Break", "Wabi", "Repaired", "Mended"], suffix: ["Scar", "Seam", "Vein", "Line", "Fault"] },
  "glitch-art":   { prefix: ["Glitch", "Error", "404", "Corrupt", "Artifact", "Broken"], suffix: ["File", "Frame", "Screen", "Render", "Crash"] },
  "ink-wash":     { prefix: ["Sumi", "Ink", "Brush", "Black Water", "Calligraphy"], suffix: ["Wash", "Drop", "Stroke", "Breath", "Trace"] },
  tarot:          { prefix: ["Arcana", "Tarot", "Oracle", "Major", "Hierophant"], suffix: ["Card", "Veil", "Symbol", "Rune", "Sign"] },
  grunge:         { prefix: ["Grunge", "Torn", "Distressed", "Raw", "Worn", "Seattle"], suffix: ["Layer", "Patch", "Rip", "Mark", "Scar"] },
  aura:           { prefix: ["Aura", "Halo", "Energy", "Chakra", "Frequency", "Radiance"], suffix: ["Field", "Glow", "Ring", "Wave", "Bloom"] },
  "film-noir":    { prefix: ["Noir", "Shadow", "Contrast", "Chiaroscuro", "Cinematic"], suffix: ["Frame", "Still", "Shot", "Scene", "Exposure"] },
  impressionist:  { prefix: ["Monet", "Renoir", "Giverny", "Light Study", "Plein Air"], suffix: ["Stroke", "Touch", "Shade", "Glimmer", "Pond"] },
  terrazzo:       { prefix: ["Terrazzo", "Granito", "Chip", "Confetti", "Venetian"], suffix: ["Floor", "Slab", "Grain", "Piece", "Mix"] },
  lace:           { prefix: ["Lace", "Broderie", "Guipure", "Dentelle", "Chantilly"], suffix: ["Net", "Thread", "Web", "Veil", "Pattern"] },
  galaxy:         { prefix: ["Galaxy", "Nebula", "Milky Way", "Andromeda", "Cosmos"], suffix: ["Cloud", "Dust", "Core", "Arm", "Void"] },
  acid:           { prefix: ["Acid", "Tie-Dye", "Psychedelic", "Trip", "Blotter"], suffix: ["Wash", "Swirl", "Drop", "Burn", "Bloom"] },
  origami:        { prefix: ["Origami", "Fold", "Crane", "Paper", "Kami"], suffix: ["Crease", "Wing", "Angle", "Fold", "Edge"] },
  "micro-floral": { prefix: ["Micro", "Miniature", "Tiny", "Petit", "Macro"], suffix: ["Bloom", "Garden", "Spray", "Bouquet", "Field"] },
  brutalist:      { prefix: ["Brutalist", "Raw", "Concrete", "Stark", "Bold", "Heavy"], suffix: ["Block", "Mass", "Wall", "Slab", "Void"] },
  iridescent:     { prefix: ["Iridescent", "Nacre", "Oil Slick", "Rainbow", "Shift"], suffix: ["Sheen", "Film", "Gloss", "Pearl", "Drift"] },
  textile:        { prefix: ["Knit", "Woven", "Tweed", "Tartan", "Broderie"], suffix: ["Stitch", "Thread", "Weave", "Loop", "Yarn"] },
  surrealist:     { prefix: ["Dalí", "Magritte", "Breton", "Dreamscape", "Uncanny"], suffix: ["Dream", "Melt", "Float", "Reverie", "Vision"] },
};

/* ═══════════════════════════════════════════════════════════════════
   DESCRIPTIONS ÉDITORIALES
═══════════════════════════════════════════════════════════════════ */

const DESCRIPTION_BY_STYLE: Record<CatalogStyle, string[]> = {
  minimal: [
    "Lignes épurées sur base nude. Le design se voit à peine — c'est le but.",
    "Negative space assumé, un seul trait fin par ongle.",
    "Sheer nude avec une touche de contraste invisible de loin.",
    "Rien de trop. Juste la forme, juste la couleur.",
  ],
  french: [
    "French revisitée : smile line douce, base sheer, finition brillante.",
    "Un classique modernisé : tip plus net, base plus nude.",
    "French contemporaine, sobre et intemporelle.",
    "La French parisienne : angle précis, base translucide.",
  ],
  chrome: [
    "Effet miroir liquide, finition chrome powder. Audacieux et futuriste.",
    "Chrome sur base noire, reflet argenté changeant selon la lumière.",
    "Finition miroir haute brillance — tes ongles reflètent le monde.",
    "Liquid metal : chaque mouvement capte la lumière différemment.",
  ],
  luxury: [
    "Or foil sur fond noir profond. Look joaillier, finition glossy.",
    "Détails dorés à la feuille sur base bordeaux.",
    "Velours et accents métalliques — une main qui parle d'elle-même.",
    "Hôtel particulier, cristal et champagne. En dix ongles.",
  ],
  floral: [
    "Pétales peintes à la main sur base poudrée.",
    "Fleurs délicates aquarellées, rendu doux et romantique.",
    "Motif floral saisonnier, finition satinée.",
    "Jardin en miniature, chaque ongle est une fleur différente.",
  ],
  gothic: [
    "Velours mat bordeaux avec accents noirs. Sombre et précis.",
    "Noir oxblood, finition mate absolue.",
    "Profondeur et mystère, palette nocturne sans compromis.",
    "Mortem. Elegans. Opaque. Parfait.",
  ],
  kawaii: [
    "Pastel doux avec petits motifs minutieux.",
    "Détails miniatures sur base rose pâle. Cute mais pas enfantin.",
    "Boba tea, mochi, plushies — tout ce qui réchauffe en 10 ongles.",
    "Douce résistance au sérieux de la vie. Vivons kawaii.",
  ],
  y2k: [
    "Holographique et pop. Hommage aux années 2000.",
    "Glitter arc-en-ciel sur base cyan MTV.",
    "Couleurs saturées et reflets multiples comme un CD rayé.",
    "Y2K survivait à la fin du monde avec ses ongles en chrome.",
  ],
  nature: [
    "Inspirations minérales et végétales, palette terre.",
    "Mousse, lichen, pierre : la forêt sur tes doigts.",
    "Bois patiné, fougère sauvage, eau de source.",
    "La beauté tranquille du terrain non-aménagé.",
  ],
  wedding: [
    "Manucure de mariée : sheer, lumineuse, délicate.",
    "Base perle iridescente avec accents floraux blancs.",
    "Finition lumineuse, presque translucide. Pour ce jour-là.",
    "Intemporelle. La manucure que tu regarderas encore dans 30 ans.",
  ],
  art: [
    "Composition contemporaine, couleurs primaires, geste brut.",
    "Chaque ongle est un fragment d'œuvre abstraite.",
    "Pigment pur, pinceau libre. Pas de règle.",
    "Galerie ambulante — 10 pièces en édition unique.",
  ],
  abstract: [
    "Formes géométriques asymétriques, palette primaire affirmée.",
    "Composition abstraite construite bloc par bloc.",
    "Pas de symétrie, pas de règle — juste l'intention.",
    "Bauhaus sur tes mains. Fonctionnel et radical.",
  ],
  tribal: [
    "Motifs tribaux géométriques sur base contrastée.",
    "Signes et glyphes inspirés des cultures ancestrales.",
    "Lignes affirmées, symbolisme fort, héritage réel.",
    "Chaque trait porte une histoire. Chaque ongle, un peuple.",
  ],
  celestial: [
    "Reflets lunaires, base sombre avec accents étoilés.",
    "Aurores boréales capturées sur 10 ongles.",
    "Phase lunaire, constellation, halo — le cosmos en miniature.",
    "Observer les étoiles depuis le bout de tes doigts.",
  ],
  tropical: [
    "Couleurs saturées, inspirations caraïbes.",
    "Fleurs tropicales, bleus lagune, orange papaye.",
    "Évasion immédiate, finition brillante comme un verre de jus.",
    "Zanzibar, Bali, Martinique — une île différente par doigt.",
  ],
  vintage: [
    "Inspiration années 50, dentelle et rose poudré.",
    "Camée, dentelle, lettres anciennes — romantisme rétro.",
    "La manucure de ta grand-mère revisitée par une directrice artistique.",
    "Slow beauty : rien ne pressait. Tout était soigné.",
  ],
  geometric: [
    "Triangles, losanges, lignes droites — géométrie pure.",
    "Motifs géométriques précis, palette contrastée.",
    "Lignes nettes, formes assumées. L'architecte de ses ongles.",
    "Euclide aurait commandé ce set.",
  ],
  ombre: [
    "Dégradé doux d'une couleur à l'autre, fondu maîtrisé.",
    "Fade maîtrisé : du clair au foncé en un seul souffle.",
    "Ombre progressive sur 5 doigts — une seule respiration.",
    "Lever de soleil capturé du pouce à l'auriculaire.",
  ],
  glitter: [
    "Paillettes densément packées, finition miroir scintillant.",
    "Glitter holographic sur base nude — festival every day.",
    "Sparkle intense. La nuit où tu danses jusqu'au matin.",
    "Le disco n'est pas mort. Il vit sur tes ongles.",
  ],
  matte: [
    "Finition mate pure, sans brillance aucune.",
    "Mat sur mat, texture velours. Anti-flash.",
    "Aucune brillance, juste la couleur à l'état brut.",
    "Le luxe discret de ceux qui n'ont rien à prouver.",
  ],
  baroque: [
    "Ornements dorés, volutes sculptées, opulence assumée.",
    "Filigranes baroques sur fond profond, toucher royal.",
    "Versailles sur tes ongles. Plafonds peints, miroirs, bougies.",
    "Excès maîtrisé. L'ornement comme philosophie.",
  ],
  cyberpunk: [
    "Néons glitchés, circuits imprimés, esthétique futuriste underground.",
    "Chrome liquide et pixels cassés — bienvenue en 2047.",
    "Hacker nails : décodé, fragmenté, électrifié.",
    "Neuromancer. Blade Runner. Tes ongles.",
  ],
  deco: [
    "Lignes épurées Art Déco, éventails stylisés, or et noir.",
    "Géométrie Streamline Moderne des années 30.",
    "Chrysler Building, Cartier, Tamara de Lempicka — tout ça en 10 ongles.",
    "Symétrie absolue, contours nets, luxe sans excès.",
  ],
  "op-art": [
    "Illusions d'optique en noir et blanc, vagues vibrantes.",
    "Vasarely revisited : cercles hypnotiques sur ongle convexe.",
    "Vibrations visuelles qui bougent au regard — sans vraiment bouger.",
    "Op Art sur ongle : la surface qui refuse d'être fixe.",
  ],
  streetwear: [
    "Graffiti abstrait, tags stylisés, couleurs primaires.",
    "Esthétique urbaine brute — clins d'œil BD et murales.",
    "Drop culture : éditions limitées en mode nail art.",
    "La rue comme galerie. Le mur comme toile. L'ongle comme tag.",
  ],
  ethno: [
    "Tissages ethniques, motifs berbères, géométrie ancestrale.",
    "Trames amérindiennes, points touareg, ombres sahariennes.",
    "Heritage culturel matérialisé en pattern d'ongle.",
    "La mémoire des peuples tient dans la répétition du motif.",
  ],
  vaporwave: [
    "Treillis perspectif, dégradés néon, esthétique A E S T H E T I C.",
    "Pâle rose et cyan, palmiers pixelisés, soleil en pixel art.",
    "Nostalgie numérique — un souvenir de futur qui n'a pas eu lieu.",
    "Outrun. Synthwave. Glitch. Tes ongles jouent la B.O.",
  ],
  nineties: [
    "Bling-bling, couleurs primaires, MTV et boy bands.",
    "CD-ROM, tamagotchis, Macarena : retour 1995.",
    "Ce que ta mère portait. Toi tu le portes en ironie douce.",
    "Nostalgie sérieuse pour une décennie pas si sérieuse.",
  ],
  "neo-gothic": [
    "Crochets modernes, dentelles noires, finition mate.",
    "Wicca contemporaine, ombres allongées, rituels minimalistes.",
    "Cathédrale revisitée en version minimal et sans drama.",
    "Nocturne mais pas sombre. Gothique mais pas déguisé.",
  ],
  memphis: [
    "Squiggles, pois, couleurs primaires 80s de Memphis Design.",
    "Sottsass et Branzi — le postmodernisme joyeux et iconoclaste.",
    "Confetti graphique sur fond pastel. Design comme provocation.",
    "Le kitsch élevé au rang de manifeste. Memphisto.",
  ],
  monochrome: [
    "Une seule couleur déclinée en 10 nuances — cohérence absolue.",
    "Total look noir, beige ou marine. Palette unique.",
    "Minimalisme chromatique : un seul ton, toute la complexité.",
    "La force du mono : rien ne distrait de la forme.",
  ],
  mosaic: [
    "Carreaux colorés, émaux italiens, pigments variés.",
    "Tesselles byzantines revisitées en format ongle.",
    "Ravenne, Venise, Istanbul — les mosaïques de la Méditerranée.",
    "Chaque fragment raconte quelque chose. L'ensemble dit tout.",
  ],
  watercolor: [
    "Taches aquarellées, pigments dilués, rendu soft et humide.",
    "Lavis colorés qui se répondent d'un ongle à l'autre.",
    "Pinceau trempé dans l'eau — pas dans l'ongle.",
    "L'accident contrôlé. Le beau hasard du pigment qui coule.",
  ],
  sculptural: [
    "Effet 3D, relief, matière qui sort du plan de l'ongle.",
    "Sculpture miniature — geste architectural à l'échelle du millimètre.",
    "Texture tactile, ombres et lumières propres.",
    "L'ongle comme architecture. Relief avant tout.",
  ],
  futuristic: [
    "Holographie, transparence, lignes de code sur surface miroir.",
    "Y2K du futur : chrome et néon projetés vers 2060.",
    "UX de l'ongle, design system de la main.",
    "Fonctionnel. Froid. Parfait. Futur antérieur.",
  ],
  asiatique: [
    "Sakura en fleur, vagues Hokusai, esthétique zen.",
    "Minimal japonais, encre noire, papier de riz texturé.",
    "Hanami sur les ongles : cerisier en fête, printemps de Tokyo.",
    "L'espace vide est la moitié du design. Wabi-sabi en dix ongles.",
  ],
  botanical: [
    "Herbier séché, fougères, eucalyptus — botanique d'appartement.",
    "Jardin d'hiver en motif d'ongle.",
    "Végétal réel, scellé sous glossy — presque un herbier.",
    "La serre de Kew Gardens tient en 10 ongles.",
  ],
  rustic: [
    "Bois brut, pierre naturelle, cuir patiné.",
    "Cabin in the woods. Mains de bûcheron artisanal.",
    "Texture organique, finition cire d'abeille.",
    "Pas de sophistication. Juste la matière et le temps.",
  ],
  // 3e génération
  glassmorphism: [
    "Surface transparente, flou givré, bulles de verre superposées.",
    "UI de 2025 sur tes ongles : frosted glass, depth blur.",
    "Comme regarder à travers un verre dépoli — net et flou à la fois.",
    "Translucide. Profond. Impossible à vraiment saisir.",
  ],
  bioluminescent: [
    "Organismes des abysses. Lumière produite par le vivant.",
    "Dinoflagellés, méduses, poissons-lanternes — l'océan en fête.",
    "Nuit sans lune, mer phosphorescente sous les doigts qui glissent.",
    "La vie qui brille dans le noir. Sans source. Sans explication.",
  ],
  kintsugi: [
    "L'art japonais de réparer avec de l'or. Wabi-sabi en ongle.",
    "Les brisures deviennent les plus belles lignes du design.",
    "Imperfection dorée. La fissure comme feature, pas comme bug.",
    "Ce qui est cassé puis réparé est plus beau qu'avant.",
  ],
  "glitch-art": [
    "Pixels corrompus, artefacts numériques, erreurs élevées en art.",
    "Le bug comme esthétique. Le crash comme composition.",
    "Databending. Bitcrushing. L'erreur intentionnelle.",
    "Ce que ton écran ferait s'il rêvait. En mal.",
  ],
  "ink-wash": [
    "Lavis d'encre sumi-e. Geste rapide, séchage immédiat, vérité.",
    "Calligraphie abstraite sur ongle — un seul coup de pinceau par doigt.",
    "L'encre noire sur papier de riz. Traduit sur kératine.",
    "Rien n'est retouché. Le premier geste est le bon.",
  ],
  tarot: [
    "Symbolisme ésotérique — lune, soleil, roue, tour, monde.",
    "Chaque ongle est une lame du Tarot de Marseille.",
    "Oracle personnel porté à la main. Tirage en 10 doigts.",
    "La Papesse. Le Mat. L'Étoile. La Force. Tes mains lisent l'avenir.",
  ],
  grunge: [
    "Texture sale, punk, déchiré — anti-beauté comme esthétique.",
    "Seattle, 1991. Kurt Cobain aurait aimé ce set.",
    "Le maquillage qui coule. Le vernis qui s'écaille. L'art dedans.",
    "Imperfection revendiquée. Beauté sans effort feint.",
  ],
  aura: [
    "Halo coloré, champ énergétique, aura photographiée en Kirlian.",
    "Chaque couleur dit quelque chose de toi — violet : intuitif, vert : guérisseur.",
    "Rayonnement chromé de l'être. Tes ongles comme aura visible.",
    "Fréquence vibratoire matérialisée sur kératine.",
  ],
  "film-noir": [
    "Noir & blanc cinématographique, contraste chiaroscuro maximal.",
    "Humphrey Bogart. Lauren Bacall. Leurs mains. Ton set.",
    "Détective privé, pluie sur le trottoir, lampadaire unique.",
    "Tout ce qui est beau est sombre. Tout ce qui est sombre est beau.",
  ],
  impressionist: [
    "Touches courtes, lumière naturelle, Giverny sous les doigts.",
    "Monet aurait peint tes ongles s'il avait eu un pinceau plus petit.",
    "L'impression, pas la précision. Le ressenti, pas le trait.",
    "La lumière change tout. Chaque ongle est un instant différent.",
  ],
  terrazzo: [
    "Granito coloré, confetti de pierre, éclats de marbre.",
    "Le sol des lobbies italiens des années 60 — sur tes ongles.",
    "Chaque chip est unique. Le résultat ne peut pas être copié.",
    "Pozzolan. Ciment. Pigment. Architecture de la couleur.",
  ],
  lace: [
    "Dentelle fine, broderie Chantilly, réseau de fils aériens.",
    "Guipure sur kératine — légèreté qui ne se voit qu'en gros plan.",
    "Chaque ongle est un carré de dentelle différente.",
    "La patience de la dentellière. La précision de l'aiguille.",
  ],
  galaxy: [
    "Nébuleuse, nuage de poussière stellaire, gaz en expansion.",
    "Hubble aurait publié cette photo. C'est tes ongles.",
    "Orion, la Rosette, le Crabe — nébuleuses sur 10 coffins.",
    "L'univers s'étend. Tes ongles aussi.",
  ],
  acid: [
    "Tie-dye acide, couleurs fluorescentes, swirl incontrôlable.",
    "Festival 1969. LSD légal. Tes ongles.",
    "Spinning top dans un verre de peinture — 10 fois.",
    "Couleurs qui n'existent pas dans la nature. Pourtant là.",
  ],
  origami: [
    "Pliages géométriques japonais, formes nettes, pas de colle.",
    "Grue, modulaire, tessellation — l'origami sur plan convexe.",
    "Chaque triangle de l'ongle est un pli qui tient sans adhésif.",
    "Yoshizawa. Kasahara. Leurs plis, tes doigts.",
  ],
  "micro-floral": [
    "Fleurs minuscules, macro botanique, jardin à l'échelle 1:100.",
    "Ce qu'on voit sous loupe grossissante : un monde entier.",
    "Bouquet de myosotis, oxalis, anémones — invisibles à l'œil nu.",
    "Les plus petites fleurs font les plus grands effets.",
  ],
  brutalist: [
    "Design brutal, béton brut, typographie massive sans ornementation.",
    "Le Barbican. La Défense. Chandigarh. Tes ongles.",
    "Rien n'est poli. Tout est intentionnel. La rugosité est le luxe.",
    "Anti-décoratif. Pro-structure. L'essence avant la peau.",
  ],
  iridescent: [
    "Nacre, huile sur eau, opale — shift de couleur selon l'angle.",
    "L'arc-en-ciel dans une surface qui semble neutre. Magie.",
    "Selon la lumière : rose, vert, bleu, or — jamais la même chose.",
    "La couleur qui n'est pas là mais qu'on voit quand même.",
  ],
  textile: [
    "Tricot, tissage, point de croix — texture fibre sur kératine.",
    "Comme si ton ongle était un bout de pull cachemire.",
    "Tweed. Tartan. Herringbone. La mode habille jusqu'aux ongles.",
    "Le textile comme surface, pas comme fond.",
  ],
  surrealist: [
    "Salvador Dalí, Magritte, Breton — onirique, déplacé, vrai.",
    "Un œil dans un nuage. Une montre qui fond. Un ongle qui rêve.",
    "La logique s'arrête ici. Le beau commence.",
    "Ce que ton cerveau voit à 3h du matin — en 10 ongles.",
  ],
};

/* ═══════════════════════════════════════════════════════════════════
   FINITIONS
═══════════════════════════════════════════════════════════════════ */

const FINISH_BY_STYLE: Record<CatalogStyle, "glossy" | "matte" | "satin" | "chrome" | "glitter"> = {
  minimal: "glossy", french: "glossy", chrome: "chrome", luxury: "satin",
  floral: "glossy", gothic: "matte", kawaii: "glossy", y2k: "glitter",
  nature: "matte", wedding: "satin", art: "satin", abstract: "glossy",
  tribal: "matte", celestial: "glossy", tropical: "glossy", vintage: "satin",
  geometric: "satin", ombre: "satin", glitter: "glitter", matte: "matte",
  baroque: "satin", cyberpunk: "chrome", deco: "glossy", "op-art": "glossy",
  streetwear: "matte", ethno: "matte", vaporwave: "glossy", nineties: "glitter",
  "neo-gothic": "matte", memphis: "glossy", monochrome: "matte", mosaic: "satin",
  watercolor: "glossy", sculptural: "matte", futuristic: "chrome",
  asiatique: "satin", botanical: "matte", rustic: "matte",
  // 3e génération
  glassmorphism: "glossy", bioluminescent: "chrome", kintsugi: "satin",
  "glitch-art": "matte", "ink-wash": "matte", tarot: "satin",
  grunge: "matte", aura: "glossy", "film-noir": "matte", impressionist: "satin",
  terrazzo: "matte", lace: "glossy", galaxy: "glitter", acid: "glossy",
  origami: "matte", "micro-floral": "glossy", brutalist: "matte",
  iridescent: "chrome", textile: "matte", surrealist: "glossy",
};

/* ═══════════════════════════════════════════════════════════════════
   TAGS
═══════════════════════════════════════════════════════════════════ */

const TAGS_BY_STYLE: Record<CatalogStyle, string[]> = {
  minimal:       ["minimal", "nude", "negative-space", "épuré"],
  french:        ["french", "classic", "smile-line", "parisien"],
  chrome:        ["chrome", "mirror", "metallic", "liquid"],
  luxury:        ["luxury", "gold", "premium", "joaillerie"],
  floral:        ["floral", "botanical", "spring", "pétale"],
  gothic:        ["gothic", "dark", "velvet", "nocturne"],
  kawaii:        ["kawaii", "cute", "pastel", "japanese"],
  y2k:           ["y2k", "holographic", "glitter", "2000s"],
  nature:        ["nature", "earth", "organic", "foret"],
  wedding:       ["wedding", "pearl", "bridal", "blanc"],
  art:           ["art", "abstract", "brushstroke", "gallery"],
  abstract:      ["abstract", "geometric", "bauhaus", "forme"],
  tribal:        ["tribal", "ethnic", "pattern", "ancestral"],
  celestial:     ["celestial", "moon", "stars", "cosmos"],
  tropical:      ["tropical", "summer", "exotic", "island"],
  vintage:       ["vintage", "retro", "lace", "nostalgie"],
  geometric:     ["geometric", "pattern", "structured", "ligne"],
  ombre:         ["ombre", "gradient", "fade", "dégradé"],
  glitter:       ["glitter", "sparkle", "party", "festival"],
  matte:         ["matte", "velvet", "modern", "mat"],
  baroque:       ["baroque", "ornate", "gold", "versailles"],
  cyberpunk:     ["cyberpunk", "neon", "glitch", "future"],
  deco:          ["deco", "artdeco", "gilded", "géométrie"],
  "op-art":      ["op-art", "optical", "illusion", "hypnotique"],
  streetwear:    ["streetwear", "urban", "graffiti", "drop"],
  ethno:         ["ethno", "tribal", "weave", "heritage"],
  vaporwave:     ["vaporwave", "neon", "aesthetic", "pastel"],
  nineties:      ["nineties", "retro", "pop", "90s"],
  "neo-gothic":  ["neo-gothic", "dark", "lace", "moderne"],
  memphis:       ["memphis", "postmodern", "pop", "80s"],
  monochrome:    ["monochrome", "single-color", "minimal", "ton"],
  mosaic:        ["mosaic", "tile", "patchwork", "byzantine"],
  watercolor:    ["watercolor", "wash", "fluid", "aquarelle"],
  sculptural:    ["sculptural", "3d", "relief", "texture"],
  futuristic:    ["futuristic", "neon", "tech", "chrome"],
  asiatique:     ["asiatique", "japan", "zen", "sakura"],
  botanical:     ["botanical", "green", "fresh", "plante"],
  rustic:        ["rustic", "wood", "earthy", "nature"],
  // 3e génération
  glassmorphism:  ["glass", "transparent", "blur", "frosted", "ui"],
  bioluminescent: ["biolum", "deep-sea", "glow", "ocean", "vivant"],
  kintsugi:       ["kintsugi", "gold", "wabi-sabi", "réparé", "zen"],
  "glitch-art":   ["glitch", "error", "pixel", "digital", "corrupt"],
  "ink-wash":     ["sumi-e", "ink", "brush", "japanese", "calligraphie"],
  tarot:          ["tarot", "oracle", "esoterique", "symbole", "arcane"],
  grunge:         ["grunge", "punk", "distressed", "torn", "raw"],
  aura:           ["aura", "energy", "chakra", "halo", "glow"],
  "film-noir":    ["noir", "cinema", "bw", "shadow", "contraste"],
  impressionist:  ["monet", "impression", "light", "brush", "giverny"],
  terrazzo:       ["terrazzo", "granito", "chip", "confetti", "sol"],
  lace:           ["lace", "dentelle", "broderie", "filigree", "délicat"],
  galaxy:         ["galaxy", "nebula", "cosmos", "espace", "poussière"],
  acid:           ["acid", "tie-dye", "psychedelic", "swirl", "festival"],
  origami:        ["origami", "fold", "crane", "paper", "japon"],
  "micro-floral": ["micro", "tiny", "flower", "botanical", "macro"],
  brutalist:      ["brutalist", "concrete", "raw", "stark", "beton"],
  iridescent:     ["iridescent", "nacre", "shift", "rainbow", "huile"],
  textile:        ["textile", "knit", "woven", "thread", "tissu"],
  surrealist:     ["surrealist", "dali", "dream", "oneiric", "uncanny"],
};

/* ═══════════════════════════════════════════════════════════════════
   FORMES PAR STYLE
═══════════════════════════════════════════════════════════════════ */

const SHAPE_BY_STYLE: Record<CatalogStyle, Shape[]> = {
  minimal:      ["almond", "round", "oval", "natural"],
  french:       ["almond", "oval", "square"],
  chrome:       ["coffin", "ballerina", "square", "stiletto"],
  luxury:       ["almond", "coffin", "oval"],
  floral:       ["oval", "almond", "round"],
  gothic:       ["coffin", "stiletto", "square"],
  kawaii:       ["round", "square", "almond"],
  y2k:          ["coffin", "ballerina", "square"],
  nature:       ["almond", "oval", "natural", "round"],
  wedding:      ["oval", "almond", "round"],
  art:          ["square", "coffin", "almond"],
  abstract:     ["square", "coffin", "ballerina"],
  tribal:       ["stiletto", "coffin", "almond"],
  celestial:    ["almond", "oval", "coffin"],
  tropical:     ["almond", "oval", "round"],
  vintage:      ["oval", "almond", "round"],
  geometric:    ["square", "coffin", "ballerina"],
  ombre:        ["almond", "coffin", "oval"],
  glitter:      ["coffin", "ballerina", "almond"],
  matte:        ["square", "coffin", "almond"],
  baroque:      ["almond", "coffin", "oval"],
  cyberpunk:    ["coffin", "ballerina", "stiletto"],
  deco:         ["square", "almond", "coffin"],
  "op-art":     ["square", "coffin", "ballerina"],
  streetwear:   ["coffin", "ballerina", "square"],
  ethno:        ["almond", "coffin", "oval"],
  vaporwave:    ["almond", "coffin", "oval"],
  nineties:     ["coffin", "square", "ballerina"],
  "neo-gothic": ["coffin", "stiletto", "almond"],
  memphis:      ["square", "coffin", "almond"],
  monochrome:   ["almond", "coffin", "square", "oval"],
  mosaic:       ["square", "coffin", "almond"],
  watercolor:   ["almond", "oval", "round"],
  sculptural:   ["coffin", "square", "ballerina"],
  futuristic:   ["coffin", "ballerina", "stiletto"],
  asiatique:    ["almond", "oval", "round"],
  botanical:    ["almond", "oval", "round"],
  rustic:       ["almond", "natural", "oval", "round"],
  // 3e génération
  glassmorphism:  ["oval", "almond", "round", "ballerina"],
  bioluminescent: ["coffin", "stiletto", "almond"],
  kintsugi:       ["oval", "almond", "natural"],
  "glitch-art":   ["square", "coffin", "ballerina"],
  "ink-wash":     ["oval", "almond", "natural"],
  tarot:          ["almond", "coffin", "stiletto"],
  grunge:         ["coffin", "square", "stiletto"],
  aura:           ["oval", "almond", "round"],
  "film-noir":    ["almond", "oval", "square"],
  impressionist:  ["oval", "almond", "round"],
  terrazzo:       ["square", "coffin", "almond"],
  lace:           ["oval", "almond", "round"],
  galaxy:         ["coffin", "stiletto", "ballerina"],
  acid:           ["coffin", "ballerina", "oval"],
  origami:        ["square", "coffin", "almond"],
  "micro-floral": ["oval", "round", "almond"],
  brutalist:      ["square", "coffin", "ballerina"],
  iridescent:     ["oval", "almond", "coffin"],
  textile:        ["almond", "oval", "square"],
  surrealist:     ["coffin", "stiletto", "almond"],
};

/* ═══════════════════════════════════════════════════════════════════
   GÉNÉRATION
═══════════════════════════════════════════════════════════════════ */

export type GeneratedItem = {
  id: string;
  name: string;
  creator: string;
  style: CatalogStyle;
  palette: PaletteName;
  shape: Shape;
  pattern: PatternKind;
  price: string;
  orders: number;
  views: number;
  tone: string;
  palette3: [string, string, string];
  description: string;
  tags: string[];
  finish: "glossy" | "matte" | "satin" | "chrome" | "glitter";
  createdAt: string;
};

function hash(str: string): number {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(arr: readonly T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)]!;
}

function generateName(style: CatalogStyle, palette: PaletteName, rng: () => number): string {
  const { prefix, suffix } = NAME_PARTS[style];
  const pre = pick(prefix, rng);
  const suf = pick(suffix, rng);
  if (rng() < 0.35) {
    const cap = palette.charAt(0).toUpperCase() + palette.slice(1);
    return `${pre} ${cap} ${suf}`;
  }
  return `${pre} ${suf}`;
}

function generatePrice(rng: () => number): string {
  const buckets = [29.9, 34.9, 39.9, 44.9, 49.9, 54.9, 59.9, 64.9, 69.9, 74.9, 79.9, 89.9];
  const p = buckets[Math.floor(rng() * buckets.length)]!;
  return `${p.toFixed(2).replace(".", ",")} €`;
}

function generateMetrics(rng: () => number, popularity: number) {
  const base = 10 + Math.floor(rng() * 200 * popularity);
  const views = base * (5 + Math.floor(rng() * 10));
  return { orders: base, views };
}

function generateDate(rng: () => number): string {
  const now = Date.now();
  const past = now - 1000 * 60 * 60 * 24 * 180;
  const t = past + Math.floor(rng() * (now - past));
  return new Date(t).toISOString();
}

export function generateItem(
  style: CatalogStyle,
  paletteName: PaletteName,
  shape: Shape,
  pattern: PatternKind,
  popularity: number
): GeneratedItem {
  const seed = hash(`${style}|${paletteName}|${shape}|${pattern}`);
  const rng = mulberry32(seed);

  const paletteEntry = PALETTES.find((p) => p.name === paletteName)!;
  const { orders, views } = generateMetrics(rng, popularity);
  const description = pick(DESCRIPTION_BY_STYLE[style], rng);
  const tags = TAGS_BY_STYLE[style];

  const id = `${style}-${paletteName}-${shape}-${pattern}`.replace(/[^a-z0-9-]/gi, "");

  return {
    id,
    name: generateName(style, paletteName, rng),
    creator: STUDIO.name,
    style,
    palette: paletteName,
    shape,
    pattern,
    price: generatePrice(rng),
    orders,
    views,
    tone: paletteEntry.colors[0],
    palette3: paletteEntry.colors,
    description,
    tags,
    finish: FINISH_BY_STYLE[style],
    createdAt: generateDate(rng),
  };
}

/**
 * Génère le catalogue complet.
 * 58 styles × 40 palettes × 2 formes × 1-2 motifs ≈ 9 000-12 000 combinaisons uniques
 * (avant la limite CATALOG_LIMIT).
 */
export function generateCatalog(limit?: number): GeneratedItem[] {
  const items: GeneratedItem[] = [];

  for (const style of STYLES) {
    const allowedShapes = SHAPE_BY_STYLE[style];
    const allowedPatterns = PATTERNS_BY_STYLE[style];
    const shapesToUse = allowedShapes.slice(0, 2);

    for (const paletteEntry of PALETTES) {
      for (const shape of shapesToUse) {
        const patternsToUse = allowedPatterns.slice(0, 1 + (allowedPatterns.length > 3 ? 1 : 0));
        for (const pattern of patternsToUse) {
          const popSeed = hash(`${style}|${paletteEntry.name}|${shape}|${pattern}`);
          const popularity = 0.3 + (popSeed % 100) / 150;
          items.push(generateItem(style, paletteEntry.name, shape, pattern, popularity));
          if (limit && items.length >= limit) return items;
        }
      }
    }
  }
  return items;
}

/* ═══════════════════════════════════════════════════════════════════
   RECHERCHE ET FILTRES
═══════════════════════════════════════════════════════════════════ */

export type FilterOptions = {
  styles?: CatalogStyle[];
  palettes?: PaletteName[];
  shapes?: Shape[]
  patterns?: PatternKind[];
  finishes?: ("glossy" | "matte" | "satin" | "chrome" | "glitter")[];
  minPrice?: number;
  maxPrice?: number;
  search?: string;
};

function priceToNumber(p: string): number {
  return parseFloat(p.replace(",", ".").replace("€", "").trim());
}

export function filterCatalog(items: GeneratedItem[], filters: FilterOptions): GeneratedItem[] {
  return items.filter((item) => {
    if (filters.styles?.length && !filters.styles.includes(item.style)) return false;
    if (filters.palettes?.length && !filters.palettes.includes(item.palette)) return false;
    if (filters.shapes?.length && !filters.shapes.includes(item.shape)) return false;
    if (filters.patterns?.length && !filters.patterns.includes(item.pattern)) return false;
    if (filters.finishes?.length && !filters.finishes.includes(item.finish)) return false;
    const price = priceToNumber(item.price);
    if (filters.minPrice !== undefined && price < filters.minPrice) return false;
    if (filters.maxPrice !== undefined && price > filters.maxPrice) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const haystack = `${item.name} ${item.style} ${item.palette} ${item.shape} ${item.pattern} ${item.tags.join(" ")}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function sortCatalog(
  items: GeneratedItem[],
  sort: "populaire" | "recent" | "prix-asc" | "prix-desc" | "alpha"
): GeneratedItem[] {
  const copy = items.slice();
  switch (sort) {
    case "populaire":
      return copy.sort((a, b) => b.views - a.views);
    case "recent":
      return copy.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    case "prix-asc":
      return copy.sort((a, b) => priceToNumber(a.price) - priceToNumber(b.price));
    case "prix-desc":
      return copy.sort((a, b) => priceToNumber(b.price) - priceToNumber(a.price));
    case "alpha":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
  }
}
