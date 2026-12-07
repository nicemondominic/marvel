import { latestSeries } from "@/data/content";
import { series as seriesCatalog } from "@/data/catalog";
import { ArrowUpRight, Tv } from "lucide-react";

export default function SeriesSection() {
  return <section className="section series-section" id="series"><div className="section-heading"><div><div className="eyebrow"><Tv size={13}/> FROM THE SMALL SCREEN</div><h2>MARVEL <span>ON SCREEN</span></h2></div><a className="text-link" href="/series">ALL SERIES <ArrowUpRight size={16}/></a></div>
    <div className="series-grid">{latestSeries.map((series, index) => <a href={`/series/${seriesCatalog.find((item) => item.title === series.title)?.slug ?? ""}`} className={`series-card series-tone-${index}`} key={series.title}><div className="series-image"><div className="series-art-title"><span>MARVEL STUDIOS</span><strong>{series.title}</strong></div><span className="series-image-label">ORIGINAL SERIES</span></div><div className="series-info"><small>{series.year}</small><h3>{series.title}</h3><p>{series.note}</p></div></a>)}</div>
  </section>;
}