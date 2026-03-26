import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import axios from "axios";
import { URL_API } from "../config";

export default function PulauDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("fauna");
  const [data, setData] = useState(null);
  const [flora, setFlora] = useState([]);
  const [fauna, setFauna] = useState([]);

  // 1. Fetch Data Detail Pulau
  useEffect(() => {
    if (!slug) return;
    axios
      .get(`${URL_API}/islands/${slug}`)
      .then((res) => setData(res.data.data)
      )
      .catch((err) => console.error(err));
  
      
  }, [slug]);

  // 2. Fetch Flora & Fauna (Hanya yang sesuai dengan pulau ini)
  useEffect(() => {
    if (data && data.id) {
      axios.get(`${URL_API}/flora-fauna`).then((res) => {
        const allData = res.data.data;
        setFlora(
          allData.filter(
            (item) => item.type === "flora" && item.island_id === data.id,
          ),
        );
        setFauna(
          allData.filter(
            (item) => item.type === "fauna" && item.island_id === data.id,
          ),
        );
      });
    }
  }, [data]);

  if (!data) return <div className="loading">Memuat data pulau...</div>;

  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <div className="detail-hero">
        <img
          src={`https://biodiversity.human.my.id${data.thumbnail_url}`}
          alt={data.name}
        />
        <div className="detail-hero-overlay">
          {/* <p className="detail-pulau-label">{data.label}</p> */}
          <h1 className="detail-title">{data.name}</h1>
          <p className="detail-sub">{data.short_description}</p>
        </div>
      </div>

      <div className="detail-body">
        <div className="detail-sec">
          <p className="section-label">Tentang</p>
          <h2 className="section-title">Mengenal Pulau {data.slug}</h2>
          <p style={{ position: "relative", top: "20px" }}>
            {data.detail_information}
          </p>
        </div>

        <div className="detail-sec">
          <p className="section-label">Fakta & Statistik</p>
          <h2 className="section-title">
            Angka yang
            <br />
            Berbicara
          </h2>
          <div className="fakta-grid">
            <div className="fakta-card">
              <div className="fakta-nilai">
                {data.area_sq_km.toLocaleString("id-ID")}Km
              </div>
              <div className="fakta-label">Luas Wilayah</div>
            </div>
            <div className="fakta-card">
              <div className="fakta-nilai">
                {data.human_population.toLocaleString("id-ID")}
              </div>
              <div className="fakta-label">Populasi Manusia</div>
            </div>
            <div className="fakta-card">
              <div className="fakta-nilai">{data.highest_peak}</div>
              <div className="fakta-label">Gunung Tertinggi</div>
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
              {fauna.map((f) => (
                <Link
                  to={`/flora-fauna/${f.id}`}
                  style={{ textDecoration: "none" }}
                >
                  <div
                    key={f.id}
                    className="spesies-card"
                    onClick={() => navigate(`/flora-fauna/${f.id}`)}
                  >
                    <img
                      className="spesies-img"
                      src={`https://biodiversity.human.my.id${f.thumbnail_url}`}
                      alt={f.name}
                    />
                    <div className="spesies-info">
                      <div className="spesies-tag">{f.conservation_status}</div>
                      <div className="spesies-name">{f.local_name}</div>
                      <div className="spesies-latin">{f.scientific_name}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* FLORA TAB */}
          {activeTab === "flora" && (
            <div className="spesies-grid">
              {flora.map((f) => (
                <div
                  key={f.id}
                  className="spesies-card"
                  onClick={() => navigate(`/flora-fauna/${f.id}`)}
                >
                  <img
                    className="spesies-img"
                    src={`https://biodiversity.human.my.id${f.thumbnail_url}`}
                    alt={f.name}
                  />
                  <div className="spesies-info">
                    <div className="spesies-tag">{f.conservation_status}</div>{" "}
                    {/* ✅ Fix 3 */}
                    <div className="spesies-name">{f.local_name}</div>
                    <div className="spesies-latin">{f.scientific_name}</div>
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