"use client";
import { useMemo, useState } from "react";
import { Search, X, ArrowUpRight } from "lucide-react";
import { searchIndex } from "@/data/content";

export default function SearchPanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => query.trim().length < 2 ? [] : searchIndex.filter((item) => `${item.title} ${item.category} ${item.detail}`.toLowerCase().includes(query.toLowerCase())).slice(0, 8), [query]);
  return <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search Marvel Universe"><div className="search-dialog"><div className="search-dialog-top"><span>SEARCH THE UNIVERSE</span><button onClick={onClose} aria-label="Close search"><X size={19}/></button></div><div className="search-input-wrap"><Search size={21}/><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search movies, characters, comics..."/><kbd>ESC</kbd></div><div className="search-results">{query.trim().length < 2 ? <p className="search-hint">Start typing to discover movies, series, characters and comics.</p> : results.length ? results.map((item) => <a href={item.href} key={`${item.category}-${item.title}`} onClick={onClose}><span className="result-type">{item.category}</span><span className="result-title">{item.title}<small>{item.detail}</small></span><ArrowUpRight size={16}/></a>) : <p className="search-hint">No matches found. Try another title or character.</p>}</div></div></div>;
}