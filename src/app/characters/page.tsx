import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CharacterCatalog from "@/components/characters/CharacterCatalog";
import { characters } from "@/data/characters";
export const metadata: Metadata = { title: "Marvel Character Database | Marvel Universe Explorer", description: "Explore Marvel heroes, villains and antiheroes: origins, powers, relationships, variants and notable appearances." };
export default function CharactersPage(){ return <><Navbar/><CharacterCatalog characters={characters}/><Footer/></>; }
