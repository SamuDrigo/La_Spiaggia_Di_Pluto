import { useEffect, useState } from "react";

import "./App.css";
import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import BeachCard from "./components/UI/BeachCard";
import AboutUsSection from "./components/AboutUsSection";
import ContactsSection from "./components/ContactsSection";
import RulesSection from "./components/RulesSection";
import SponsorsSection from "./components/SponsorsSection";
import Footer from "./components/Footer";

import { BEACHES } from "./data/beaches";

function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="app-layout">
      <Navbar isScrolled={isScrolled} />

      <main className="main-content">
        <HeroBanner />

        <section id="spiagge" className="beaches-section">
          <div className="beaches-section__description">
            <h2>Le nostre spiaggie</h2>
            <p>
              Scegli la spiaggia perfetta per te e il tuo amico a quattro zampe.
            </p>
          </div>

          <div className="beaches-grid">
            {BEACHES.map((beach) => (
              <BeachCard
                key={beach.id}
                name={beach.name}
                location={beach.location}
                description={beach.description}
                image={beach.image}
                href={beach.href}
              />
            ))}
          </div>
        </section>

        <AboutUsSection />
        <ContactsSection />
        <RulesSection />
        <SponsorsSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
