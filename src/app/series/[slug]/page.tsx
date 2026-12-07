import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MediaDetail from "@/components/catalog/MediaDetail";
import { series } from "@/data/catalog";

export function generateStaticParams() { return series.map((item) => ({ slug: item.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const show = series.find((item) => item.slug === slug);
  return { title: show ? `${show.title} | Marvel Universe Explorer` : "Marvel Series", description: show?.synopsis };
}
export default async function SeriesDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const show = series.find((item) => item.slug === slug);
  if (!show) notFound();
  const related = series.filter((item) => item.slug !== show.slug && item.universe === show.universe).slice(0,4).map((item) => ({slug:item.slug,title:item.title,poster:item.poster,year:item.year}));
  return <><Navbar/><MediaDetail item={show} kind="series" related={related}/><Footer/></>;
}