import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand"><Link href="/" className="brand"><span className="brand-box">MARVEL</span><span className="brand-tail">UNIVERSE</span></Link><p>An independent fan-made gateway to the stories, characters and worlds of Marvel.</p></div>
        <div className="footer-col"><h4>EXPLORE</h4><a href="/movies">Movies</a><a href="/series">TV & Series</a><a href="/#comics">Comics</a><a href="/characters">Characters</a></div>
        <div className="footer-col"><h4>DISCOVER</h4><a href="/#timeline">Timeline</a><a href="/#universes">Universes</a><a href="/#villains">Villains</a><a href="/#discover">Collections</a></div>
        <div className="footer-col"><h4>THE PROJECT</h4><a href="/#about">About this archive</a><a href="/#sources">Data sources</a><a href="/#credits">Credits <ArrowUpRight size={13} /></a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} MARVEL UNIVERSE EXPLORER</span><span>MADE FOR FANS · NOT AFFILIATED WITH MARVEL</span><a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a></div>
    </footer>
  );
}