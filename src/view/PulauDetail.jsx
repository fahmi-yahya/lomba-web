import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import pulauData from "../data-ini-le/pulauData";
import Navbar from "../components/Navbar";

export default function PulauDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("fauna");

  const pulau = pulauData[slug];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveTab("fauna");
  }, [slug]);

  console.log(pulau.link);
  

  if (!pulau) {
    return (
      <div style={{ textAlign: "center", padding: "100px 20px" }}>
        <h2>Pulau tidak ditemukan</h2>
        <button className="btn-gold" onClick={() => navigate("/")}>
          ← Kembali ke Beranda
        </button>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <div className="detail-hero">
        <img src={pulau.img} alt={pulau.nama} />
        <div className="detail-hero-overlay">
          <p className="detail-pulau-label">{pulau.label}</p>
          <h1 className="detail-title">{pulau.nama}</h1>
          <p className="detail-sub">{pulau.sub}</p>
        </div>
      </div>

      <div className="detail-body">
        <div className="detail-sec">
          <p className="section-label">Tentang</p>
          <h2 className="section-title">Mengenal Pulau {pulau.nama}</h2>
          <p className="detail-desc">{pulau.desc}</p>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-start",
              gap: "10px",
              position: "relative",
              right: "60px",
              top: "30px",
            }}
          >
            <p
              style={{
                position: "absolute",
                color: "#c8a96e",
                right: "87%",
                top: "120%",
              }}
            >
              Sumber:
            </p>
            <div style={{ gap: "10px", position: "relative", right: "40px" }}>
              <span
                className={`spesies-status status-nb`}
                style={{ position: "relative", top: "100%", left: "190px" }}
              >
                {" "}
                <Link
                  to={pulau.link}
                  style={{ color: "#f4f4f4", textDecoration: "none" }}
                >
                  {pulau.sumber}
                </Link>{" "}
              </span>
              <span
                className={`spesies-status status-nb`}
                style={{ position: "relative", top: "100%", left: "190px" }}
              >
                {" "}
                <Link
                  to={pulau.link}
                  style={{ color: "#f4f4f4", textDecoration: "none" }}
                >
                  {pulau.sumber}
                </Link>{" "}
              </span>
              <span
                className={`spesies-status status-nb`}
                style={{ position: "relative", top: "100%", left: "190px" }}
              >
                {" "}
                <Link
                  to={pulau.link}
                  style={{ color: "#f4f4f4", textDecoration: "none" }}
                >
                  {pulau.sumber}
                </Link>{" "}
              </span>
              <span
                className={`spesies-status status-nb`}
                style={{ position: "relative", top: "100%", left: "190px" }}
              >
                {" "}
                <Link
                  to={pulau.link}
                  style={{ color: "#f4f4f4", textDecoration: "none" }}
                >
                  {pulau.sumber}
                </Link>{" "}
              </span>
            </div>
          </div>
        </div>

        <div className="detail-sec">
          <p className="section-label">Fakta & Statistik</p>
          <h2 className="section-title">
            Angka yang
            <br />
            Berbicara
          </h2>
          <div className="fakta-grid">
            {pulau.fakta.map((f, i) => (
              <div className="fakta-card" key={i}>
                <div className="fakta-icon">{f.icon}</div>
                <div className="fakta-nilai">{f.nilai}</div>
                <div className="fakta-label">{f.label}</div>
              </div>
            ))}
            <div
              style={{
                display: "flex",

                gap: "10px",
                position: "relative",
                right: "1px",
                top: "30px",
              }}
            >
              <p
                style={{
                  position: "absolute",
                  color: "#c8a96e",
                  right: "87%",
                  top: "120%",
                }}
              >
                Sumber:
              </p>
              <div style={{ gap: "10px", position: "relative", right: "140px" }}>
                <span
                  className={`spesies-status status-nb`}
                  style={{ position: "relative", top: "100%", left: "190px" }}
                >
                  {" "}
                  <Link
                    to={pulau.link}
                    style={{ color: "#f4f4f4", textDecoration: "none" }}
                  >
                    {pulau.sumber}
                  </Link>{" "}
                </span>
                <span
                  className={`spesies-status status-nb`}
                  style={{ position: "relative", top: "100%", left: "190px" }}
                >
                  {" "}
                  <Link
                    to={pulau.link}
                    style={{ color: "#f4f4f4", textDecoration: "none" }}
                  >
                    {pulau.sumber}
                  </Link>{" "}
                </span>
                <span
                  className={`spesies-status status-nb`}
                  style={{ position: "relative", top: "100%", left: "190px" }}
                >
                  {" "}
                  <Link
                    to={pulau.link}
                    style={{ color: "#f4f4f4", textDecoration: "none" }}
                  >
                    {pulau.sumber}
                  </Link>{" "}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── FAUNA & FLORA TABS ── */}
        <div className="detail-sec">
          <div className="tab-bar">
            <button
              className={`tab-btn ${activeTab === "fauna" ? "active" : ""}`}
              onClick={() => setActiveTab("fauna")}
            >
              Fauna Endemik
            </button>
            <button
              className={`tab-btn ${activeTab === "flora" ? "active" : ""}`}
              onClick={() => setActiveTab("flora")}
            >
              Flora Endemik
            </button>
          </div>

          {/* FAUNA TAB */}
          {activeTab === "fauna" && (
            <div className="spesies-grid">
              {pulau.fauna.map((f) => (
                <div
                  key={f.id}
                  className="spesies-card"
                  onClick={() => navigate(`/pulau/${slug}/fauna/${f.id}`)}
                >
                  <img
                    className="spesies-img"
                    src={f.img}
                    alt={f.nama}
                    onError={(e) =>
                      (e.target.src = "https://picsum.photos/400/300")
                    }
                  />
                  <div className="spesies-info">
                    <div className="spesies-tag">{f.tag}</div>
                    <div className="spesies-name">{f.nama}</div>
                    <div className="spesies-latin">{f.latin}</div>
                    <span className={`spesies-status ${f.status}`}>
                      ⚠ {f.statusTeks}
                    </span>
                    <div className="sp-arrow">↗</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* FLORA TAB */}
          {activeTab === "flora" && (
            <div className="spesies-grid">
              {pulau.flora.map((f) => (
                <div
                  key={f.id}
                  className="flora-card"
                  onClick={() => navigate(`/pulau/${slug}/flora/${f.id}`)}
                >
                  <div className="flora-banner" style={{ background: f.warna }}>
                    {f.emoji}
                  </div>
                  <div className="flora-info">
                    <div className="flora-tag">{f.tag}</div>
                    <div className="flora-name">{f.nama}</div>
                    <div className="flora-latin">{f.latin}</div>
                    <p className="flora-desc-short">
                      {f.desc.substring(0, 90)}...
                    </p>
                    <div className="sp-arrow">↗</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="detail-cta">
          <button className="btn-gold" onClick={() => navigate("/")}>
            ← Kembali ke Beranda
          </button>
        </div>
      </div>
    </>
  );
}
