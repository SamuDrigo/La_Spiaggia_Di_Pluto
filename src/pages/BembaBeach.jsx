import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BeachDetailTemplate from "../components/UI/BeachDetailTemplate";
import { bembaBeachDetails } from "../data/pages/bembaBeachDetails";

const DETAIL_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Le Spiagge", href: "/#beaches" },
  { label: "Regolamento", href: "/#regolamento" },
  { label: "Contatti", href: "/#contatti" },
];

export default function BembaBeach() {
  return (
    <div className="app-layout">
      <Navbar links={DETAIL_NAV_LINKS} isScrolled={true} />
      <main className="main-content">
        <BeachDetailTemplate beach={bembaBeachDetails} />
      </main>
      <Footer />
    </div>
  );
}