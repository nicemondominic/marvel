"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Search, X, ChevronDown } from "lucide-react";
import SearchPanel from "@/components/layout/SearchPanel";

const links = [{ label: "Movies", href: "/movies" }, { label: "TV & Series", href: "/series" }, { label: "Characters", href: "/characters" }, { label: "Comics", href: "/#comics" }];
export default function Navbar() {
  const [open, setOpen] = useState(false); const [searchOpen, setSearchOpen] = useState(false);
  useEffect(() => { const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSearchOpen(false); if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearchOpen(true); } }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, []);
  return <><header className="site-header"><div className="nav-inner"><Link href="/" className="brand" aria-label="Marvel Universe home"><span className="brand-box">MARVEL</span><span className="brand-tail">UNIVERSE</span></Link><nav className={`nav-links ${open ? "is-open" : ""}`}>{links.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}<a className="nav-more" href="/#universes">More <ChevronDown size={14}/></a></nav><div className="nav-actions"><button className="icon-button" aria-label="Search" onClick={() => setSearchOpen(true)}><Search size={19}/></button><button className="menu-button" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div></div></header>{searchOpen && <SearchPanel onClose={() => setSearchOpen(false)}/>}</>;
}