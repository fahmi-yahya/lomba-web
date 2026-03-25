import { useEffect, useRef } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import pulauData from "../data-ini-le/pulauData";
import Navbar from "../components/Navbar";

export default function SpesiesDetail() {
  const { slug, jenis, id } = useParams();
  const navigate = useNavigate();

  const pulau = pulauData[slug];
  const list = jenis === "fauna" ? pulau?.fauna : pulau?.flora;
  const sp = list?.find((x) => x.id === id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (!pulau || !sp) {
    return (
      <div style={{ textAlign: "center", padding: "100px 20px" }}>
        <h2>Spesies tidak ditemukan</h2>
        <button className="btn-gold" onClick={() => navigate(`/pulau/${slug}`)}>
          ← Kembali ke Pulau
        </button>
      </div>
    );
  }

  const isFauna = jenis === "fauna";
  const galleryItems = sp.gallery || [];

  return (
    <>
      <Navbar />

      <div className="sp-hero">
        {isFauna && sp.img ? (
          <img src={sp.img} alt={sp.nama} />
        ) : (
          <div
            className="sp-hero-emoji"
            style={{ background: sp.warna || "#f5f0e8" }}
          >
            {sp.emoji}
          </div>
        )}
        <div className="sp-hero-overlay">
          <button
            className="sp-back"
            onClick={() => navigate(`/pulau/${slug}`)}
          >
            ← Kembali ke Pulau {pulau.nama}
          </button>
          <p className="sp-breadcrumb">
            Pulau {pulau.nama} · {isFauna ? "Fauna Endemik" : "Flora Endemik"}
          </p>
          <h1 className="sp-title">{sp.nama}</h1>
          <p className="sp-latin-hero">{sp.latin}</p>
        </div>
      </div>

      <div className="sp-body">
        {/* ── STATUS & INFO ── */}
        <div className="sp-sec">
          <p className="section-label">{sp.tag}</p>
          <h2 className="section-title">{sp.nama}</h2>

          <div className="sp-status-bar">
            <span className={`sp-badge ${sp.badgeCls || "sp-badge-gold"}`}>
              {sp.badge || sp.statusTeks}
            </span>
            <span className="sp-badge sp-badge-gold">Pulau {pulau.nama}</span>
            <span className="sp-badge sp-badge-gold">{sp.tag}</span>
            <div
              style={{
                display: "flex",

                gap: "10px",
                position: "relative",
                right: "330px",
                top: "240px",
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
              <div
                style={{
                  gap: "10px",
                  position: "relative",
                  right: "140px",
                  top: "5px",
                }}
              >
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

          <div className="sp-info-grid">
            {(sp.info || []).map((info, i) => (
              <div className="sp-info-card" key={i}>
                <div className="sp-info-lbl">{info.lbl}</div>
                <div className="sp-info-val">{info.val}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── DESKRIPSI & GALLERY ── */}
        <div className="sp-sec sp-two-col">
          <div>
            <p className="section-label">Deskripsi</p>
            <h2
              className="section-title"
              style={{ fontSize: "clamp(28px, 3vw, 42px)" }}
            >
              Mengenal
              <br />
              Lebih Dekat
            </h2>
            <p className="sp-desc">{sp.desc}</p>
          </div>
          <div></div>
          <div
            style={{
              display: "flex",

              gap: "10px",
              position: "relative",
              right: "10px",
              top: "10px",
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
            <div
              style={{
                gap: "10px",
                position: "relative",
                right: "100px",
                top: "5px",
              }}
            >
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

        {/* ── ANCAMAN ── */}
        {sp.ancaman?.length > 0 && (
          <div className="sp-sec">
            <p className="section-label">Ancaman</p>
            <h2 className="section-title">
              Faktor yang
              <br />
              Mengancam
            </h2>
            <div className="sp-ancaman-list">
              {sp.ancaman.map((a, i) => (
                <div className="sp-ancaman-item" key={i}>
                  <div className="sp-ancaman-icon">{a.icon}</div>
                  <div className="sp-ancaman-text">
                    <h5>{a.judul}</h5>
                    <p>{a.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── UPAYA KONSERVASI ── */}
        {sp.upaya?.length > 0 && (
          <div className="sp-sec">
            <p className="section-label">Upaya Konservasi</p>
            <h2 className="section-title">
              Langkah
              <br />
              Perlindungan
            </h2>
            <div className="sp-upaya-grid">
              {sp.upaya.map((u, i) => (
                <div className="sp-upaya-card" key={i}>
                  <div className="sp-upaya-icon">{u.icon}</div>
                  <div className="sp-upaya-title">{u.judul}</div>
                  <div className="sp-upaya-desc">{u.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="detail-cta">
          <button
            className="btn-gold"
            onClick={() => navigate(`/pulau/${slug}`)}
          >
            ← Kembali ke Pulau {pulau.nama}
          </button>
        </div>
      </div>
    </>
  );
}

