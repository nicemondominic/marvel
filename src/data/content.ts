import { movies, series } from "@/data/catalog";
import { characters } from "@/data/characters";
import type { MediaItem } from "@/types/marvel";

const tmdb = (path: string, size = "w780") => `https://image.tmdb.org/t/p/${size}${path}`;

export const heroSlides = [
  { id: "endgame", eyebrow: "THE INFINITY SAGA · 2019", title: "AVENGERS", accent: "ENDGAME", description: "Whatever it takes. The surviving heroes face one final battle to restore what was lost and change the fate of the universe.", image: tmdb("/or06FN3Dka5tukK1e9sl16pB3iy.jpg", "original"), poster: tmdb("/or06FN3Dka5tukK1e9sl16pB3iy.jpg"), href: "#movies", tag: "FEATURED FILM" },
  { id: "infinity-war", eyebrow: "THE INFINITY SAGA · 2018", title: "AVENGERS", accent: "INFINITY WAR", description: "The Avengers and their allies must be willing to sacrifice all in an attempt to defeat the powerful Thanos.", image: tmdb("/7WsyChQLEftFiDOVTGk7W5d3ua.jpg", "original"), poster: tmdb("/7WsyChQLEftFiDOVTGk7W5d3ua.jpg"), href: "#movies", tag: "UNIVERSE SPOTLIGHT" },
  { id: "no-way-home", eyebrow: "SPIDER-MAN · 2021", title: "SPIDER-MAN", accent: "NO WAY HOME", description: "The boundaries between realities begin to break, bringing familiar faces from across the multiverse.", image: tmdb("/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg", "original"), poster: tmdb("/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg"), href: "#movies", tag: "MULTIVERSE FEATURE" },
  { id: "black-panther", eyebrow: "WAKANDA · 2018", title: "BLACK PANTHER", accent: "WAKANDA FOREVER", description: "A hidden nation steps onto the world stage, and a new legacy rises in the heart of Wakanda.", image: tmdb("/uxzzxijgPIY7slzFvMotPv8wjKA.jpg", "original"), poster: tmdb("/uxzzxijgPIY7slzFvMotPv8wjKA.jpg"), href: "#movies", tag: "CHARACTER SPOTLIGHT" }
];

export const featuredItems: MediaItem[] = [
  { id: "avengers-endgame", title: "Avengers: Endgame", subtitle: "The ultimate sacrifice", kind: "Movie", year: "2019", label: "MCU · Phase 3", tone: "red", description: "The surviving heroes assemble for one final stand against a threat that could reshape the universe.", image: tmdb("/or06FN3Dka5tukK1e9sl16pB3iy.jpg") },
  { id: "loki", title: "Loki", subtitle: "Glorious purpose", kind: "Series", year: "2021", label: "Marvel Studios", tone: "green", description: "A stolen Tesseract pulls the God of Mischief into a mysterious organization beyond time.", image: "" },
  { id: "spider-man-no-way-home", title: "Spider-Man: No Way Home", subtitle: "Enter the multiverse", kind: "Movie", year: "2021", label: "MCU · Phase 4", tone: "purple", description: "Peter Parker asks for help and accidentally opens the door to visitors from other realities.", image: tmdb("/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg") },
  { id: "secret-wars", title: "Secret Wars", subtitle: "Worlds collide", kind: "Comic", year: "1984", label: "Marvel Comics", tone: "gold", description: "A landmark multiverse-spanning comic saga brings heroes and villains together." }
];

export const trendingMovies = [
  { title: "Avengers: Infinity War", year: "2018", type: "MOVIE", image: tmdb("/7WsyChQLEftFiDOVTGk7W5d3ua.jpg"), meta: "MCU · Phase 3" },
  { title: "Doctor Strange in the Multiverse of Madness", year: "2022", type: "MOVIE", image: tmdb("/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg"), meta: "MCU · Phase 4" },
  { title: "Black Panther", year: "2018", type: "MOVIE", image: tmdb("/uxzzxijgPIY7slzFvMotPv8wjKA.jpg"), meta: "MCU · Phase 3" },
  { title: "Guardians of the Galaxy", year: "2014", type: "MOVIE", image: tmdb("/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg"), meta: "MCU · Phase 2" },
  { title: "Captain America: Civil War", year: "2016", type: "MOVIE", image: tmdb("/rAGiXaUfPzY7CDEyNKUofk3Kw2e.jpg"), meta: "MCU · Phase 3" },
  { title: "Thor: Ragnarok", year: "2017", type: "MOVIE", image: tmdb("/kaIfm5ryEOwYg8mLBx9ecngeju4.jpg"), meta: "MCU · Phase 3" }
];

export const trendingCharacters = [
  { name: "Iron Man", realName: "Tony Stark", role: "GENIUS · AVENGER", image: tmdb("/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg", "w500"), accent: "#9c3c32", description: "Armored Avenger and founding member of the team." },
  { name: "Spider-Man", realName: "Peter Parker", role: "HERO · NEW YORK", image: "", accent: "#8b2027", description: "A young hero balancing an extraordinary responsibility." },
  { name: "Doctor Strange", realName: "Stephen Strange", role: "SORCERER SUPREME", image: tmdb("/fBEucxECxGLKVHBznO0qHtCGiMO.jpg", "w500"), accent: "#4e345f", description: "Master of the mystic arts and guardian of reality." },
  { name: "Thor", realName: "Thor Odinson", role: "GOD OF THUNDER", image: tmdb("/3bOGNsHlrswhyW79uvIHH1V43JI.jpg", "w500"), accent: "#3b5574", description: "Asgardian prince and wielder of the thunderous power." },
  { name: "Loki", realName: "Loki Laufeyson", role: "GOD OF MISCHIEF", image: tmdb("/mclHxMm8aPlCPKptP67257F5GPo.jpg", "w500"), accent: "#31583f", description: "A trickster whose story reaches across timelines." }
];

export const latestSeries = [
  { title: "Loki", year: "2021–2023", image: "", note: "TIME · VARIANTS · DESTINY" },
  { title: "WandaVision", year: "2021", image: "", note: "REALITY · GRIEF · POWER" },
  { title: "Moon Knight", year: "2022", image: "", note: "IDENTITY · ANCIENT GODS" }
];

export const latestComics = [
  { title: "The Amazing Spider-Man", issue: "#1 · 2022", creator: "Zeb Wells · John Romita Jr.", tone: "comic-red", mark: "SPIDER-MAN" },
  { title: "Immortal X-Men", issue: "#1 · 2022", creator: "Kieron Gillen · Lucas Werneck", tone: "comic-purple", mark: "X-MEN" },
  { title: "Moon Knight", issue: "#1 · 2021", creator: "Jed MacKay · Alessandro Cappuccio", tone: "comic-silver", mark: "MOON KNIGHT" },
  { title: "Secret Wars", issue: "#1 · 1984", creator: "Jim Shooter · Mike Zeck", tone: "comic-gold", mark: "SECRET WARS" }
];

export const popularVillains = [
  { name: "Thanos", alias: "THE MAD TITAN", detail: "Cosmic warlord · Titan", symbol: "T", tone: "villain-purple" },
  { name: "Green Goblin", alias: "THE GOBLIN", detail: "Osborn legacy · Earth-616", symbol: "G", tone: "villain-green" },
  { name: "Doctor Doom", alias: "RULER OF LATVERIA", detail: "Scientist · Sorcerer", symbol: "D", tone: "villain-steel" },
  { name: "Magneto", alias: "MASTER OF MAGNETISM", detail: "Mutant revolutionary", symbol: "M", tone: "villain-red" }
];

export const searchIndex = [
  ...movies.map((item) => ({ title: item.title, category: "Movie", href: `/movies/${item.slug}`, detail: `${item.year} · ${item.universe} · ${item.continuity}` })),
  ...series.map((item) => ({ title: item.title, category: "Series", href: `/series/${item.slug}`, detail: `${item.year} · ${item.universe}` })),
  ...characters.map((item) => ({ title: item.name, category: "Character", href: `/characters/${item.slug}`, detail: `${item.realName} · ${item.alignment}` })),
  ...latestComics.map((item) => ({ title: item.title, category: "Comic", href: "/#comics", detail: item.issue }))
];

export const universeStats = [
  { value: "85+", label: "Years of stories" },
  { value: "1,000+", label: "Characters to explore" },
  { value: "∞", label: "Universes & timelines" }
];
