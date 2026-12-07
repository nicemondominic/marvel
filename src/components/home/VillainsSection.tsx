import { popularVillains } from "@/data/content";
import { ArrowUpRight, Skull } from "lucide-react";

export default function VillainsSection() {
  return <section className="section villains-section" id="villains"><div className="section-heading"><div><div className="eyebrow"><Skull size={13}/> EVERY HERO NEEDS A FOE</div><h2>ICONIC <span>VILLAINS</span></h2></div><p>Meet the masterminds, conquerors and forces who challenge the heroes of every era.</p></div>
    <div className="villain-grid">{popularVillains.map((villain) => <a href="#villains" className={`villain-card ${villain.tone}`} key={villain.name}><div className="villain-symbol">{villain.symbol}</div><div className="villain-copy"><span>{villain.alias}</span><h3>{villain.name}</h3><p>{villain.detail}</p></div><ArrowUpRight className="villain-arrow" size={18}/></a>)}</div>
  </section>;
}