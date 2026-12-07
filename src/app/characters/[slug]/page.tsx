import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CharacterProfile from "@/components/characters/CharacterProfile";
import { characters } from "@/data/characters";
export function generateStaticParams(){ return characters.map(character=>({slug:character.slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{ const {slug}=await params;const c=characters.find(item=>item.slug===slug);return {title:c?`${c.name} | Marvel Universe Explorer`:"Marvel Character",description:c?.biography}; }
export default async function CharacterDetailPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const character=characters.find(item=>item.slug===slug);if(!character)notFound();return <><Navbar/><CharacterProfile character={character}/><Footer/></>;}
