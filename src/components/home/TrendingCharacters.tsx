
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { trendingCharacters } from "@/data/content";
import { characters } from "@/data/characters";

const characterImages: Record<string, string> = {
  "Iron Man": "/images/characters/iron-man.jpg",
  "Spider-Man": "/images/characters/spider-man.jpg",
  "Doctor Strange": "/images/characters/doctor-strange.jpg",
  Thor: "/images/characters/thor.jpg",
  Loki: "/images/characters/loki.jpg",
};

export default function TrendingCharacters() {
  return (
    <section className="section character-section" id="characters">
      <div className="section-heading">
        <div>
          <h2>
            MEET THE <span>CHARACTERS</span>
          </h2>
        </div>
      </div>

      <div className="character-layout">
  <div className="character-grid">
    {trendingCharacters.map((character) => {
      const profile = characters.find(
        (entry) => entry.name === character.name
      );

      return (
        <Link
          className="character-card"
          href={
            profile
              ? `/characters/${profile.slug}`
              : "/characters"
          }
          key={character.name}
          style={
            {
              "--character-accent": character.accent,
            } as CSSProperties
          }
        >
          <img
            className="character-card-image"
            src={
              characterImages[character.name] ??
              "/images/characters/character-placeholder.png"
            }
            alt={`${character.name} artwork`}
            loading="lazy"
          />

          <div className="character-glass">
            <span className="character-role">{character.role}</span>
            <h3>{character.name}</h3>
            <p>{character.realName}</p>
          </div>
        </Link>
      );
    })}
  </div>

  <Link
    className="character-more"
    href="/characters"
    aria-label="Explore all Marvel characters"
  >
    <span className="character-more-arrow">
      <ArrowUpRight size={25} strokeWidth={1.7} />
    </span>
    <span className="character-more-label">ALL CHARACTERS</span>
  </Link>
</div>
    </section>
  );
}
