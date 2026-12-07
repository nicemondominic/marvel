import { universeStats } from "@/data/content";
import { ArrowUpRight, Orbit, Waypoints } from "lucide-react";

export default function UniverseSection() {
  return (
    <section className="universe-section" id="universes">
      <div className="universe-inner">
        <div className="universe-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> BEYOND ONE REALITY</div>
          <h2>THE MULTIVERSE<br />IS <span>YOURS TO MAP.</span></h2>
          <p>Trace the connections between realities. Discover alternate Earths, branching timelines, cosmic forces and the characters who cross between them.</p>
          <a className="button button-red" href="#timeline">Explore the multiverse <ArrowUpRight size={17} /></a>
        </div>
        <div className="universe-visual"><div className="universe-visual-ring r1" /><div className="universe-visual-ring r2" /><div className="universe-visual-ring r3" /><div className="universe-center"><Orbit size={40} /><span>∞</span></div><div className="universe-node node-a">EARTH-616</div><div className="universe-node node-b">EARTH-1610</div><div className="universe-node node-c">EARTH-199999</div><div className="universe-node node-d">UNKNOWN</div><div className="universe-connect"><Waypoints size={15} /> CONNECTED REALITIES</div></div>
      </div>
      <div className="stats-row">{universeStats.map((stat) => <div className="stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div>
    </section>
  );
}