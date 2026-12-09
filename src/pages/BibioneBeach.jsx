import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BeachDetailTemplate from "../components/UI/BeachDetailTemplate";
import { bibioneBeachDetails } from "../data/pages/bibioneBeachDetails";

const DETAIL_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Le Spiagge", href: "/#beaches" },
  { label: "Regolamento", href: "/#regolamento" },
  { label: "Contatti", href: "/#contatti" },
];

export default function BibioneBeach() {
  return (
    <div className="app-layout">
      <Navbar links={DETAIL_NAV_LINKS} isScrolled={true} />
      <main className="main-content">
        <BeachDetailTemplate beach={bibioneBeachDetails} />
      </main>
      <Footer />
    </div>
  );
}