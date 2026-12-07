import SplashScreen from "@/components/splash/SplashScreen";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import ReleaseMarquee from "@/components/home/ReleaseMarquee";
import TrendingCharacters from "@/components/home/TrendingCharacters";
import ComicsSection from "@/components/home/ComicsSection";
import VillainsSection from "@/components/home/VillainsSection";
import UniverseSection from "@/components/home/UniverseSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return <><SplashScreen/><Navbar/><main><Hero/><ReleaseMarquee/><TrendingCharacters/><ComicsSection/><VillainsSection/><UniverseSection/></main><Footer/></>;
}