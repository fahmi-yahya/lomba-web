import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Kalau sudah di Home → scroll langsung
  // ✅ Kalau di halaman lain → navigate ke Home dulu, bawa ?scroll=sectionId
  const handleNavClick = (id) => {
    setIsOpen(false);
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/?scroll=${id}`);
    }
  };

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav
      ref={navRef}
      id="navbar"
      className={`${scrolled ? "solid" : ""} ${isOpen ? "open" : ""}`}
    >
      <Link to="/" className="logo" onClick={() => setIsOpen(false)}>
        Nusantara
        <span style={{ WebkitTextStroke: "0.5px rgba(0,0,0,0.5)" }}>Wild</span>
      </Link>

      <div className="menu-icon" onClick={toggleMenu}>
        {isOpen ? <X color="white" /> : <Menu color="white" />}
      </div>

      <ul className={`nav-links ${isOpen ? "active" : ""}`}>
        <li>
          <a onClick={() => handleNavClick("hero")}>Beranda</a>
        </li>
        <li>
          <a onClick={() => handleNavClick("pulau-section")}>Pulau</a>
        </li>
        <li>
          <a onClick={() => handleNavClick("konservasi")}>Konservasi</a>
        </li>
      </ul>
    </nav>
  );
}
