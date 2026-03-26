import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { URL_API } from "../config";
import Navbar from "../components/Navbar";

export default function SpesiesDetail() {
  const { slug, id } = useParams();
  const navigate = useNavigate();

  const [sp, setSp] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${URL_API}/flora-fauna/${id}`);
        const allData = response.data.data;
        console.log(allData);
        
        setSp(allData);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (loading)
    return <div className="loading-screen">Menjelajahi BioNusantara...</div>;

  if (!sp) {
    return (
      <div style={{ textAlign: "center", padding: "100px 20px" }}>
        <h2>Spesies tidak ditemukan</h2>
        {/* ✅ Fix 1: /pulau/ → /islands/ */}
        <button className="btn-gold" onClick={() => navigate(`/islands/${slug}`)}>
          ← Kembali ke Pulau
        </button>
      </div>
    );
  }

  const isFauna = sp.type === "fauna";

  return (
    <>
      <Navbar />

      <div className="sp-hero">
        {sp.thumbnail_url ? (
          <img
            src={`${`https://biodiversity.human.my.id${sp.thumbnail_url}`}`}
            // alt={sp.local_name}
          />
        ) : (
          <div
            className="sp-hero-emoji"
            style={{ background: "#f5f0e8" }}
          ></div>
        )}
        <div className="sp-hero-overlay">
          <button className="sp-back" onClick={() => navigate(`/`)}>
            ← Kembali ke Eksplorasi
          </button>
          <h1 className="sp-title">{sp.local_name}</h1>
          <p className="sp-latin-hero">{sp.scientific_name}</p>
        </div>
      </div>

      <div className="sp-body">
        <div className="sp-sec">
          <p className="section-label">{sp.conservation_status}</p>
          <h2 className="section-title">{sp.local_name}</h2>

          <div className="sp-status-bar">
            <span className="sp-badge sp-badge-gold">
              {sp.conservation_status}
            </span>
            <span className="sp-badge sp-badge-gold">{sp.habitat}</span>
          </div>

          <div className="sp-info-grid">
            <div className="sp-info-card">
              <div className="sp-info-lbl">Tipe Makanan</div>
              <div className="sp-info-val">{sp.diet}</div>
            </div>
            <div className="sp-info-card">
              <div className="sp-info-lbl">Berat</div>
              <div className="sp-info-val">{sp.weight}</div>
            </div>
            <div className="sp-info-card">
              <div className="sp-info-lbl">Dimensi</div>
              <div className="sp-info-val">{sp.dimensions}</div>
            </div>
            <div className="sp-info-card">
              <div className="sp-info-lbl">Harapan Hidup</div>
              <div className="sp-info-val">{sp.lifespan}</div>
            </div>
          </div>
        </div>

        <div className="sp-sec sp-two-col">
          <div>
            <p className="section-label">Deskripsi</p>
            <h2 className="section-title">Mengenal Lebih Dekat</h2>
            <p className="sp-desc" style={{ textAlign: "justify" }}>
              {sp.detail_information}
            </p>
          </div>
        </div>

        {sp.threats?.length > 0 && (
          <div className="sp-sec">
            <p className="section-label">Ancaman</p>
            <h2 className="section-title">Faktor yang Mengancam</h2>
            <div className="sp-ancaman-list">
              {sp.threats.map((t) => (
                <div className="sp-ancaman-item" key={t.id}>
                  <div className="sp-ancaman-icon"></div>
                  <div className="sp-ancaman-text" style={{ width: "900px" }}>
                    <h5>{t.title}</h5>
                    <p>{t.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {sp.protections?.length > 0 && (
          <div className="sp-sec">
            <p className="section-label">Upaya Konservasi</p>
            <h2 className="section-title">Langkah Perlindungan</h2>
            <div className="sp-upaya-grid">
              {sp.protections.map((p) => (
                <div className="sp-upaya-card" key={p.id}>
                  <div className="sp-upaya-icon"></div>
                  <div className="sp-upaya-title">{p.title}</div>
                  <div className="sp-upaya-desc">{p.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="sp-sec">
          <p className="section-label">Sumber Referensi</p>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {sp.references?.map((ref) => (
              <a
                key={ref.id}
                href={ref.source_url}
                target="_blank"
                rel="noreferrer"
                className="sp-badge sp-badge-gold"
                style={{ textDecoration: "none" }}
              >
                {ref.source_name} ({ref.published_year})
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}