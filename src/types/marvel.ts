export type MediaKind = "Movie" | "Series" | "Comic";
export type MediaItem = {
  id: string; title: string; subtitle: string; kind: MediaKind; year: string;
  label: string; tone: string; description: string; image?: string;
};

export type MovieRecord = {
  slug: string;
  title: string;
  year: number;
  releaseDate: string;
  poster?: string;
  backdrop?: string;
  universe: "MCU" | "Fox X-Men" | "Sony Spider-Man" | "Other Marvel";
  continuity: "MCU Canon" | "Legacy" | "Adjacent" | "Animated";
  phase?: string;
  director: string;
  runtime: string;
  rating: string;
  synopsis: string;
  cast: string[];
  watchOrder?: number;
  tags: string[];
};

export type SeriesRecord = {
  slug: string;
  title: string;
  year: string;
  poster?: string;
  universe: string;
  continuity: string;
  seasons: string;
  episodes: string;
  creator: string;
  synopsis: string;
  cast: string[];
  tags: string[];
};
export type CharacterAlignment = "Hero" | "Villain" | "Antihero";
export type CharacterVariant = { name: string; universe: string; description: string; appearance?: string };
export type CharacterAppearance = { title: string; kind: "Movie" | "Series" | "Comic"; year: string; href?: string; note?: string };
export type CharacterMilestone = { year: string; title: string; description: string };
export type CharacterRecord = {
  slug: string; name: string; realName: string; aliases: string[]; alignment: CharacterAlignment;
  species: string; origin: string; universe: string; image?: string; accent: string; tagline: string;
  biography: string; originStory: string; powers: string[]; abilities: string[]; weaknesses: string[];
  affiliations: string[]; relationships: { name: string; relation: string; href?: string }[];
  variants: CharacterVariant[]; appearances: CharacterAppearance[]; history: CharacterMilestone[];
};
