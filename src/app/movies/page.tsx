import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MovieCatalog from "@/components/catalog/MovieCatalog";

export const metadata: Metadata = { title: "Marvel Movies | Marvel Universe Explorer", description: "Explore Marvel movies across the MCU, Fox X-Men, Sony Spider-Man and other adaptations." };

export default function MoviesPage() {
  return <><Navbar/><main className="catalog-page"><div className="catalog-hero"><div className="eyebrow"><span className="eyebrow-dot"/> THE FILM ARCHIVE</div><h1>MARVEL <span>MOVIES</span></h1><p>From the Marvel Cinematic Universe to the legacy films and alternate worlds that brought these heroes to the screen.</p><div className="catalog-hero-stats"><span><b>40+</b> YEARS OF FILM</span><span><b>4</b> UNIVERSE GROUPS</span><span><b>01</b> EXPANDING ARCHIVE</span></div></div><MovieCatalog/></main><Footer/></>;
}