import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MediaDetail from "@/components/catalog/MediaDetail";
import { movies } from "@/data/catalog";

export function generateStaticParams() { return movies.map((movie) => ({ slug: movie.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const movie = movies.find((item) => item.slug === slug);
  return { title: movie ? `${movie.title} | Marvel Universe Explorer` : "Marvel Movie", description: movie?.synopsis };
}
export default async function MovieDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const movie = movies.find((item) => item.slug === slug);
  if (!movie) notFound();
  const related = movies.filter((item) => item.slug !== movie.slug && (item.universe === movie.universe || (movie.phase && item.phase === movie.phase))).slice(0,4).map((item) => ({slug:item.slug,title:item.title,poster:item.poster,year:item.year}));
  return <><Navbar/><MediaDetail item={movie} kind="movie" related={related}/><Footer/></>;
}