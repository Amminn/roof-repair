import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <Hero />

      {/* Placeholder for future sections */}
      <section id="services" className="py-20 text-center text-slate-400">
        <p>Services Section Placeholder</p>
      </section>

      <section
        id="about"
        className="py-20 bg-slate-100 text-center text-slate-400"
      >
        <p>About Section Placeholder</p>
      </section>
    </main>
  );
}
