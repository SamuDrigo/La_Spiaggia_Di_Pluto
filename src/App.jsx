import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";
import "./Pages.css";

import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import BeachCard from "./components/UI/BeachCard";
import AboutUsSection from "./components/AboutUsSection";
import ContactsSection from "./components/ContactsSection";
import RulesSection from "./components/RulesSection";
import SponsorsSection from "./components/SponsorsSection";
import Footer from "./components/Footer";

import BibioneBeach from "./pages/BibioneBeach";
import MonfalconeBeach from "./pages/MonfalconeBeach";
import CerialeBeach from "./pages/CerialeBeach";
import SavonaBeach from "./pages/SavonaBeach";
import BembaBeach from "./pages/BembaBeach";

import { BEACHES } from "./data/beaches";

function HomePage() {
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
                targhet={
                  beach.href && beach.href !== "#" ? "_blank" : undefined
                }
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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/spiagge/bibione" element={<BibioneBeach />} />
        <Route path="/spiagge/monfalcone" element={<MonfalconeBeach />} />
        <Route path="/spiagge/ceriale" element={<CerialeBeach />} />
        <Route path="/spiagge/savona" element={<SavonaBeach />} />
        <Route path="/spiagge/bemba" element={<BembaBeach />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
