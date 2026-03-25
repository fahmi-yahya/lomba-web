import { Link, useLocation, useNavigate } from "react-router-dom";
import pulauData from "../data-ini-le/pulauData";
import { useEffect, useRef } from "react";
import bg from "../img/bg.jpeg"
import { Dna, FileStack, Fish, TreeDeciduous, Trees } from "lucide-react";
import Navbar from "../components/Navbar";
import axios from "axios";
import {URL_API} from "../config"

function Index() {
  const navigate = useNavigate();

  // Scroll reveal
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

  const pulauList = Object.entries(pulauData);

useEffect(()=>{
      const endpoints = `${URL_API}/islands`;
      console.log(endpoints);
},[])

  return (
    <>
      {/* <div className="apa">ㅤ</div> */}
      <Navbar />

      <section className="hero">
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
              <Trees />
            </div>
            <p>Indonesia menyimpan 10% hutan tropis yang tersisa di bumi</p>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-icon">
              <Fish />
            </div>
            <p>76% spesies karang global ada di perairan Indonesia</p>
          </div>
        </div>
        <span className="hero-scroll">Gulir</span>

        <span
          className={`spesies-status status-nb`}
          style={{
            zIndex: "2",
            width: "120px",
            position: "absolute",
            top: "92%",
            fontSize: "14px",
          }}
        >
          <Link
            to={
              "https://digitani.ipb.ac.id/indonesia-sebagai-pemilik-hutan-hujan-tropis-terbesar/#:~:text=Berdasarkan%20data%20dari%20Kementerian%20Lingkungan%20Hidup%20dan%20Kehutanan,dan%20sekitar%2010%25%20dari%20luas%20hutan%20tropis%20dunia."
            }
            style={{ color: "#f4f4f4", textDecoration: "none" }}
          >
            digitani.ipb.ac.id
          </Link>{" "}
        </span>
        <span
          className={`spesies-status status-nb`}
          style={{
            zIndex: "2",
            width: "90px",
            position: "absolute",
            top: "92%",
            left: "200px",
            fontSize: "14px",
          }}
        >
          <Link
            to={
              "https://darilaut.id/berita/sebagian-besar-spesies-karang-dunia-ada-di-indonesia#:~:text=Peneliti%20Pusat%20Penelitian%20Oceanografi%20Lembaga%20Ilmu%20Pengetahuan%20Indonesia,69%25%20dan%2076%25%20spesies%20karang%20di%20seluruh%20dunia."
            }
            style={{ color: "#f4f4f4", textDecoration: "none" }}
          >
            darilaut.id
          </Link>{" "}
        </span>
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
          {pulauList.map(([slug, pulau], idx) => (
            <div
              key={slug}
              className="pulau-card"
              onClick={() => navigate(`/pulau/${slug}`)}
            >
              <img src={pulau.img} alt={pulau.nama} />
              <div className="pulau-card-overlay">
                <div className="pulau-card-name">{pulau.nama}</div>
                <div className="pulau-card-sub">{pulau.label}</div>
                <div className="pulau-card-fauna">
                  {pulau.previewFauna.map((f) => (
                    <span key={f}>{f}</span>
                  ))}
                </div>
              </div>
              <div className="pulau-card-btn">↗</div>
            </div>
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
              {pulauList.map(([slug, pulau]) => (
                <li key={slug}>
                  <a onClick={() => navigate(`/pulau/${slug}`)}>{pulau.nama}</a>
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

export default Index
