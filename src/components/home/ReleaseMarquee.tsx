import { ArrowRight } from "lucide-react";
import { movies, series } from "@/data/catalog";

type ReleaseItem = {
  key: string;
  title: string;
  year: number;
  kind: "MOVIE" | "SERIES";
  image?: string;
  href: string;
  universe: string;
};

const releases: ReleaseItem[] = [
  ...movies.map((movie) => ({
    key: `movie-${movie.slug}`,
    title: movie.title,
    year: movie.year,
    kind: "MOVIE" as const,
    image: movie.poster,
    href: `/movies/${movie.slug}`,
    universe: movie.universe,
  })),
  ...series.map((show) => ({
    key: `series-${show.slug}`,
    title: show.title,
    year: Number.parseInt(show.year.match(/\d{4}/)?.[0] ?? "0", 10),
    kind: "SERIES" as const,
    image: show.poster,
    href: `/series/${show.slug}`,
    universe: show.universe,
  })),
].sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));

function ReleaseCard({ item }: { item: ReleaseItem }) {
  return (
    <a className="release-marquee-card" href={item.href} title={item.title}>
      <div className="release-marquee-poster">
        {item.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.image} alt={`${item.title} poster`} loading="lazy" />
        ) : (
          <div className="release-marquee-fallback" aria-label={`${item.title} artwork unavailable`}>
            <span>MARVEL</span>
            <strong>{item.title}</strong>
          </div>
        )}
        <span className="release-marquee-kind">{item.kind}</span>
      </div>
      <div className="release-marquee-meta">
        <span>{item.year || "MARVEL"}</span>
        <strong>{item.title}</strong>
      </div>
    </a>
  );
}

export default function ReleaseMarquee() {
  if (!releases.length) return null;

  return (
    <section className="release-marquee" aria-label="Marvel movies and series in release order">
      <div className="release-marquee-track-wrap">
        <div className="release-marquee-track">
          {releases.map((item) => <ReleaseCard item={item} key={item.key} />)}
          {releases.map((item) => <ReleaseCard item={item} key={`${item.key}-repeat`} />)}
        </div>
      </div>
      <a className="release-marquee-next" href="/movies" aria-label="Explore all Marvel releases" title="Explore all releases">
        <ArrowRight size={19} strokeWidth={1.8} />
      </a>
    </section>
  );
}
