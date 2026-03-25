import { Link, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav 
      ref={navRef} 
      id="navbar" 
      className={`${!isHome || scrolled ? "solid" : ""} ${isOpen ? "open" : ""}`}
    >
      <Link to="/" className="logo" onClick={() => setIsOpen(false)}>
        Nusantara<span style={{webkitTextStroke:"0.5px rgba(0,0,0,0.5)" }}>Wild</span>
      </Link>

      <div className="menu-icon" onClick={toggleMenu}>
        {isOpen ? <X color="white" /> : <Menu color="white" />}
      </div>

      <ul className={`nav-links ${isOpen ? "active" : ""}`}>
        {isHome ? (
          <>
            <li>
              <a onClick={() => scrollToSection("pulau-section")}>Beranda</a>
            </li>
            <li>
              <a onClick={() => scrollToSection("pulau-section")}>Pulau</a>
            </li>
            <li>
              <a onClick={() => scrollToSection("konservasi")}>Konservasi</a>
            </li>
          </>
        ) : (
          <li>
            <Link to="/" onClick={() => setIsOpen(false)}>← Beranda</Link>
          </li>
        )}
        <li>
          <a href="#" className="nav-cta" onClick={() => setIsOpen(false)}>
            Jelajahi
          </a>
        </li>
      </ul>
    </nav>
  );
}
