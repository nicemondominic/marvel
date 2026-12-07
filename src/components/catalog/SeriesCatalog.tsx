"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight, Tv } from "lucide-react";
import { series } from "@/data/catalog";

export default function SeriesCatalog() {
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState("All");
  const filtered = useMemo(() => series.filter((item) => {
    const q = query.trim().toLowerCase();
    return (!q || [item.title,item.year,item.creator,item.universe,item.continuity,...item.cast,...item.tags].join(" ").toLowerCase().includes(q))
      && (scope === "All" || item.universe === scope);
  }).sort((a,b) => a.title.localeCompare(b.title)), [query, scope]);
  const scopes = ["All", ...Array.from(new Set(series.map((item) => item.universe)))];

  return <div className="catalog-shell">
    <div className="catalog-toolbar">
      <label className="catalog-search"><Search size={18}/><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search series, cast, creators..." /></label>
      <div className="catalog-selects"><select value={scope} onChange={(e)=>setScope(e.target.value)} aria-label="Filter series universe">{scopes.map((item)=><option key={item}>{item}</option>)}</select></div>
    </div>
    <div className="catalog-result-line"><span><b>{filtered.length}</b> SERIES FOUND</span><span>TV · STREAMING · ANIMATION</span></div>
    {filtered.length ? <div className="catalog-grid series-grid">{filtered.map((item)=><Link className="catalog-card" href={`/series/${item.slug}`} key={item.slug}>
      <div className="catalog-poster" style={item.poster ? {backgroundImage:`url("${item.poster}")`} : undefined}>
        {!item.poster && <div className="poster-fallback"><Tv size={28}/><span>{item.title}</span></div>}
        <span className="continuity-pill canon">{item.continuity}</span>
        <div className="poster-hover"><span>VIEW DETAILS <ArrowUpRight size={16}/></span></div>
      </div>
      <div className="catalog-card-info"><div className="catalog-card-meta">{item.universe} · {item.year}</div><h3>{item.title}</h3><p>{item.seasons} · {item.episodes}</p></div>
    </Link>)}</div> : <div className="catalog-empty"><Search size={28}/><h3>No series found</h3><p>Try another search or choose a different universe.</p><button onClick={()=>{setQuery("");setScope("All");}}>Clear filters</button></div>}
    <p className="catalog-disclaimer">The catalog includes selected Marvel Studios and Marvel Television productions. Additional international, animated and historical television titles can be added in future updates.</p>
  </div>;
}