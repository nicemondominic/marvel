"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, ArrowUpRight, Clapperboard } from "lucide-react";
import { movies, movieFilters, phases } from "@/data/catalog";

export default function MovieCatalog() {
  const [query, setQuery] = useState("");
  const [universe, setUniverse] = useState<(typeof movieFilters)[number]>("All");
  const [phase, setPhase] = useState<(typeof phases)[number]>("All phases");
  const [sort, setSort] = useState("release-desc");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return movies.filter((movie) => {
      const matchesQuery = !q || [movie.title, movie.year, movie.director, movie.universe, movie.phase, ...movie.cast, ...movie.tags].join(" ").toLowerCase().includes(q);
      const matchesUniverse = universe === "All" || movie.universe === universe;
      const matchesPhase = phase === "All phases" || movie.phase === phase;
      return matchesQuery && matchesUniverse && matchesPhase;
    }).sort((a, b) => {
      if (sort === "release-asc") return a.year - b.year || a.title.localeCompare(b.title);
      if (sort === "title") return a.title.localeCompare(b.title);
      return b.year - a.year || a.title.localeCompare(b.title);
    });
  }, [query, universe, phase, sort]);

  return (
    <div className="catalog-shell">
      <div className="catalog-toolbar">
        <label className="catalog-search"><Search size={18}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search titles, actors, directors, tags..." /><kbd>⌕</kbd></label>
        <div className="catalog-selects">
          <label><SlidersHorizontal size={15}/><select value={universe} onChange={(e) => setUniverse(e.target.value as typeof universe)} aria-label="Filter by universe">{movieFilters.map((item) => <option key={item}>{item}</option>)}</select></label>
          <select value={phase} onChange={(e) => setPhase(e.target.value as typeof phase)} aria-label="Filter by MCU phase">{phases.map((item) => <option key={item}>{item}</option>)}</select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort movies"><option value="release-desc">Newest first</option><option value="release-asc">Oldest first</option><option value="title">Title A–Z</option></select>
        </div>
      </div>
      <div className="catalog-result-line"><span><b>{filtered.length}</b> TITLES FOUND</span><span>CURATED STARTER CATALOG · {movies.length} MOVIES</span></div>
      {filtered.length ? <div className="catalog-grid">
        {filtered.map((movie) => <Link className="catalog-card" href={`/movies/${movie.slug}`} key={movie.slug}>
          <div className="catalog-poster" style={movie.poster ? { backgroundImage: `url("${movie.poster}")` } : undefined}>
            {!movie.poster && <div className="poster-fallback"><Clapperboard size={28}/><span>{movie.title}</span></div>}
            <span className={`continuity-pill ${movie.continuity === "MCU Canon" ? "canon" : ""}`}>{movie.continuity}</span>
            <span className="poster-year">{movie.year}</span>
            <div className="poster-hover"><span>VIEW DETAILS <ArrowUpRight size={16}/></span></div>
          </div>
          <div className="catalog-card-info"><div className="catalog-card-meta">{movie.universe} {movie.phase ? `· ${movie.phase}` : ""}</div><h3>{movie.title}</h3><p>{movie.releaseDate}</p></div>
        </Link>)}
      </div> : <div className="catalog-empty"><Search size={28}/><h3>No titles found</h3><p>Try a different search term or clear your filters.</p><button onClick={() => {setQuery("");setUniverse("All");setPhase("All phases");}}>Clear filters</button></div>}
      <p className="catalog-disclaimer">This is an expanding fan-made reference catalog. Release metadata and continuity labels are editorial classifications; some legacy productions have complex or disputed connections.</p>
    </div>
  );
}