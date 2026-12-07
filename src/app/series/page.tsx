import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeriesCatalog from "@/components/catalog/SeriesCatalog";

export const metadata: Metadata = { title: "Marvel TV & Series | Marvel Universe Explorer", description: "Explore Marvel television, streaming series and animation." };

export default function SeriesPage() {
  return <><Navbar/><main className="catalog-page"><div className="catalog-hero series-hero"><div className="eyebrow"><span className="eyebrow-dot"/> THE SMALL-SCREEN ARCHIVE</div><h1>MARVEL <span>TV & SERIES</span></h1><p>Discover streaming originals, classic television, animated adventures and street-level stories from across Marvel's screen history.</p><div className="catalog-hero-stats"><span><b>TV</b> & STREAMING</span><span><b>LIVE</b> ACTION & ANIMATION</span><span><b>∞</b> STORIES TO DISCOVER</span></div></div><SeriesCatalog/></main><Footer/></>;
}