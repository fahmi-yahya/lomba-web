import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import bg from "./bg.jpeg";
import { Dna, FileStack, Fish, TreeDeciduous, Trees } from "lucide-react";
import Navbar from "../components/Navbar";
import axios from "axios";
import { URL_API } from "../config";

function Index() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);

  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);



  useEffect(() => {
    async function fecth() {
      try {
        const response = await axios.get(
          "https://biodiversity.human.my.id/api/v1/islands ",
        );
        console.log(response.data.data);
        setData(response.data.data);
      } catch (error) {
        console.log(error);
      }
    }
    fecth();
  }, []);

  return (
    <>
      {/* <div className="apa">ㅤ</div> */}
      <Navbar />

      <section className="hero" id="hero">
        <div className="hero-bg">
          <img src={bg} alt="" />
        </div>

        <h1>
          Jelajahi Kekayaan <em>Hayati</em> Nusantara
        </h1>
        <button
          className="hero-cta"
          onClick={() =>
            document
              .getElementById("pulau-section")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Mulai Eksplorasi →
        </button>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-icon">
              <Trees color="#f4f4f4" />
            </div>
            <p>Indonesia menyimpan 10% hutan tropis yang tersisa di bumi</p>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-icon">
              <Fish color="#f4f4f4" />
            </div>
            <p>76% spesies karang global ada di perairan Indonesia</p>
          </div>
        </div>
        <span className="hero-scroll">Gulir</span>
      </section>

      {/* ── PULAU GRID ── */}
      <section className="pulau-section" id="pulau-section">
        <div className="pulau-header reveal">
          <div>
            <p className="section-label">Jelajahi Pulau</p>
            <h2 className="section-title">
              Surga Hayati di
              <br />
              Setiap Pulau
            </h2>
          </div>
          <div className="pulau-header-right">
            <p>
              Setiap pulau menyimpan ekosistem dan spesies endemik yang berbeda,
              membentuk mozaik keanekaragaman hayati tak tertandingi.
            </p>
          </div>
        </div>

        <div className="pulau-grid reveal">
          {data.map((pulau, idx) => (
            <Link
              key={pulau.slug}
              to={`/islands/${pulau.slug}`}
              // ✅ Card pertama dapat class khusus
              className={
                idx === 0 ? "pulau-card-link featured" : "pulau-card-link"
              }
            >
              <div className="pulau-card">
                <img
                  src={`https://biodiversity.human.my.id${pulau.thumbnail_url}`}
                  alt={pulau.name}
                />
                <div className="pulau-card-overlay">
                  <div className="pulau-card-name">{pulau.name}</div>
                  <div className="pulau-card-sub">
                    {pulau.short_description}
                  </div>
                </div>
                <div className="pulau-card-btn">↗</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── STATS BANNER ── */}
      <div className="stats-banner">
        {[
          { num: "17.466", lbl: "Pulau di Nusantara" },
          { num: "793", lbl: "Spesies Mamalia" },
          { num: "1.600+", lbl: "Spesies Burung" },
          { num: "38.000+", lbl: "Spesies Tumbuhan" },
        ].map((s, i) => (
          <div key={i} className={`stat-item reveal reveal-delay-${i}`}>
            <div className="stat-num">{s.num}</div>
            <div className="stat-lbl">{s.lbl}</div>
          </div>
        ))}
      </div>

      {/* ── KONSERVASI ── */}
      <section className="experience" id="konservasi">
        <div className="exp-left reveal">
          <p className="section-label">Kenapa Penting?</p>
          <h2 className="section-title">
            Jaga Alam,
            <br />
            Jaga Masa Depan
          </h2>
          <p className="exp-desc">
            Indonesia adalah salah satu dari 17 negara megadiversitas di dunia.
            Melindungi keanekaragaman hayatinya adalah kewajiban kita bersama.
          </p>
          <div className="exp-features">
            {[
              {
                icon: <TreeDeciduous color="#c8a96e" />,
                title: "Hutan Pelindung Iklim",
                desc: "Hutan tropis Indonesia menyerap miliaran ton karbon setiap tahunnya.",
              },
              {
                icon: <Fish color="#c8a96e" />,
                title: "Lautan Hayati Terkaya",
                desc: "Segitiga Terumbu Karang menopang ketahanan pangan jutaan komunitas pesisir.",
              },
              {
                icon: <Dna color="#c8a96e" />,
                title: "Sumber Obat Masa Depan",
                desc: "Ribuan spesies endemik menyimpan potensi medis yang belum terungkap.",
              },
            ].map((f) => (
              <div className="exp-feature" key={f.title}>
                <div className="exp-icon">{f.icon}</div>
                <div className="exp-feature-text">
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="exp-right reveal reveal-delay-2">
          <img
            className="exp-main-img"
            src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=900&auto=format&fit=crop"
            alt="Hutan Indonesia"
          />
        </div>
      </section>

      <footer>
        <div className="footer-top">
          <div className="footer-brand">
            <span className="logo" onClick={() => navigate("/")}>
              Nusantara<span>Wild</span>
            </span>
            <p>
              Platform edukasi dan konservasi keanekaragaman hayati Indonesia.
            </p>
          </div>
          <div className="footer-col">
            <h5>Pulau</h5>
            <ul>
              {data.map((p) => (
                <li key={p.slug}>
                  <a onClick={() => navigate(`/islands/${p.slug}`)}>{p.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h5>Program</h5>
            <ul>
              {[
                "Konservasi Laut",
                "Reforestasi",
                "Ekowisata",
                "Riset Lapangan",
              ].map((p) => (
                <li key={p}>
                  <a href="#">{p}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h5>Tentang</h5>
            <ul>
              {["Misi Kami", "Tim", "Partner", "Kontak"].map((p) => (
                <li key={p}>
                  <a href="#">{p}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Index;
