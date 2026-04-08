import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Trust from "../components/Trust";
import Products from "../components/Products";
import CTA from "../components/CTA";

export default function Home() {
  return (
    <main className="bg-white text-black">
      <Navbar />
      <Hero />
      <Trust />
      <div className="h-px bg-gray-200 max-w-5xl mx-auto"></div>
      <Products />
      <CTA />
    </main>
  );
}