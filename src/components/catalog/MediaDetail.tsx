"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock3, Clapperboard, Film, Tv, Users } from "lucide-react";
import type { MovieRecord, SeriesRecord } from "@/types/marvel";

type Props = { item: MovieRecord | SeriesRecord; kind: "movie" | "series"; related: Array<{slug:string;title:string;poster?:string;year:string|number}> };

export default function MediaDetail({ item, kind, related }: Props) {
  const movie = kind === "movie" ? item as MovieRecord : null;
  const show = kind === "series" ? item as SeriesRecord : null;
  const backdrop = movie?.backdrop || movie?.poster || show?.poster;
  return <main className="detail-page">
    <div className="detail-backdrop" style={backdrop ? {backgroundImage:`linear-gradient(90deg,#080808 5%,rgba(8,8,8,.9) 45%,rgba(8,8,8,.42)),linear-gradient(0deg,#080808,transparent 65%),url("${backdrop}")`} : undefined}/>
    <div className="detail-wrap">
      <Link href={kind === "movie" ? "/movies" : "/series"} className="back-link"><ArrowLeft size={16}/> BACK TO {kind === "movie" ? "MOVIES" : "SERIES"}</Link>
      <div className="detail-hero">
        <div className="detail-poster" style={(movie?.poster || show?.poster) ? {backgroundImage:`url("${movie?.poster || show?.poster}")`} : undefined}>
          {!(movie?.poster || show?.poster) && <div className="poster-fallback"><Film size={34}/><span>{item.title}</span></div>}
        </div>
        <div className="detail-copy">
          <div className="eyebrow"><span className="eyebrow-dot"/>{movie ? `${movie.universe} · ${movie.continuity}` : `${show?.universe} · ${show?.continuity}`}</div>
          <h1>{item.title}</h1>
          <p className="detail-synopsis">{item.synopsis}</p>
          <div className="detail-tags">{item.tags.map((tag)=><span key={tag}>{tag}</span>)}</div>
          <div className="detail-facts">
            <div><CalendarDays size={17}/><span><small>{movie ? "RELEASE DATE" : "YEARS"}</small>{movie ? movie.releaseDate : show?.year}</span></div>
            <div>{movie ? <Clock3 size={17}/> : <Tv size={17}/>}<span><small>{movie ? "RUNTIME" : "FORMAT"}</small>{movie ? `${movie.runtime} · ${movie.rating}` : `${show?.seasons} · ${show?.episodes}`}</span></div>
            <div><Clapperboard size={17}/><span><small>{movie ? "DIRECTOR" : "CREATOR"}</small>{movie ? movie.director : show?.creator}</span></div>
          </div>
          {movie?.phase && <div className="detail-phase"><span>MCU CHAPTER</span><b>{movie.phase}</b>{movie.watchOrder && <small>Release-order index #{movie.watchOrder}</small>}</div>}
          <a className="button button-red detail-cta" href="#cast"><Users size={16}/> Explore cast & crew <ArrowUpRight size={16}/></a>
        </div>
      </div>
      <section className="detail-lower" id="cast">
        <div className="detail-section-heading"><div className="eyebrow">THE PEOPLE BEHIND THE STORY</div><h2>CAST & <span>CREW</span></h2></div>
        <div className="cast-list">{item.cast.map((person,index)=><div className="cast-person" key={person}><span className="cast-avatar">{person.split(" ").map((p)=>p[0]).slice(0,2).join("")}</span><div><b>{person}</b><small>{index === 0 ? "Featured cast" : "Cast member"}</small></div></div>)}</div>
      </section>
      {related.length > 0 && <section className="detail-related"><div className="detail-section-heading"><div className="eyebrow">KEEP EXPLORING</div><h2>RELATED <span>STORIES</span></h2></div><div className="related-grid">{related.map((entry)=><Link href={`/${kind === "movie" ? "movies" : "series"}/${entry.slug}`} className="related-card" key={entry.slug}><div style={entry.poster ? {backgroundImage:`url("${entry.poster}")`} : undefined} className="related-poster"/><div><b>{entry.title}</b><small>{entry.year}</small></div><ArrowUpRight size={15}/></Link>)}</div></section>}
      <p className="detail-note">Independent fan reference. Content summaries are editorial descriptions; trademarks and character rights belong to their respective owners.</p>
    </div>
  </main>;
}