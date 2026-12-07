import { latestComics } from "@/data/content";
import { ArrowUpRight, BookOpen } from "lucide-react";

export default function ComicsSection() {
  return <section className="section comics-section" id="comics"><div className="section-heading"><div><div className="eyebrow"><BookOpen size={13}/> STRAIGHT FROM THE PAGE</div><h2>COMIC <span>BOOKSHELF</span></h2></div><a className="text-link" href="#comics">EXPLORE COMICS <ArrowUpRight size={16}/></a></div>
    <div className="comic-grid">{latestComics.map((comic, i) => <a href="#comics" className="comic-item" key={comic.title}><div className={`comic-cover ${comic.tone}`}><span>MARVEL</span><strong>{comic.mark}</strong><i>{comic.issue}</i><b>0{i+1}</b></div><div className="comic-info"><small>{comic.issue}</small><h3>{comic.title}</h3><p>{comic.creator}</p></div></a>)}</div>
  </section>;
}