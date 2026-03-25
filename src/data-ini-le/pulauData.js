import badak from "../img/badak.jpeg";
import jawa from "../img/jawa.jpeg";
import kalimantan from "../img/kalimantan.jpeg"
import orangUtanSumatra from "../img/OrangUtanulSumatra.jpeg"
import OrangUtanKalimantan from "../img/OrangUtanKalimantan.jpeg"
import sumatra from "../img/sumatra.jpeg"
import Sulawesi from "../img/sulawesi.jpeg"
import papua from "../img/RajaAmpat.jpeg" 
import maleo from "../img/maleo.jpeg"
import tarsius from "../img/tarsius.jpeg"
import macanDahan from "../img/macanDahan.jpeg" 
import beruangMadu from "../img/beruangMadu.jpeg"
import elangJawa from "../img/elangJawa.jpeg"
import macanTutulJawa from "../img/macanTutulJawa.jpeg"
import badakSumatra from "../img/badakSumatra.jpeg"
import harimauSumatra from "../img/HarimauSumatera.jpeg"
import kasuari from "../img/kasuari.jpeg"
import cenderawasih from "../img/cendrawasih.jpeg"
import anoa from "../img/anoa.jpeg"

const pulauData = {
  kalimantan: {
    nama: "Kalimantan",
    label: "Pulau Terbesar ke-3 di Dunia",
    sumber: "Kompas.com",
    sumber2: "Wikipedia.com" ,
    img: kalimantan,
    link: "https://regional.kompas.com/read/2022/05/16/060000378/mengenal-pulau-kalimantan-kondisi-geografis-suku-dan-bahasa#:~:text=KOMPAS.com%20-%20Pulau%20Kalimantan%20terletak%20di%20antara%20Pulau,suhu%2C%20dan%20kelembaban%20di%20daerah%20yang%20tergolong%20tinggi.",
    link2:"https://id.wikipedia.org/wiki/Kalimantan",
    sub: "Rumah bagi hutan hujan tropis tertua di dunia dan pusat keanekaragaman hayati Asia Tenggara.",
    desc: "Kalimantan merupakan pulau terbesar ketiga di dunia. Pulau ini dilewati garis ekuator yang memberikan keistimewaan memiliki curah hujan, suhu, dan kelembaban di daerah yang tergolong tinggi. Banyak jenis flora fauna di paulu ini karena matahari yang bersinar sepanjang tahun mendukung habitat hidup yang baik.",
    previewFauna: ["Orangutan", "Macan Dahan"],
    fakta: [
      { nilai: "743.330 km²", label: "Luas Wilayah"},
      { nilai: "40,8 Juta Ha", label: "Luas Hutan" },
      { nilai: "222 Spesies", label: "Mamalia" },
      { nilai: "420 Spesies", label: "Burung" },
    ],
    fauna: [
      {
        id: "orangutan",
        nama: "Orangutan Kalimantan",
        latin: "Pongo pygmaeus",
        tag: "Primata",
        status: "status-cr",
        statusTeks: "Kritis",
        img: OrangUtanKalimantan,
        badgeCls: "sp-badge-cr",
        badge: "⚠ Kritis (CR)",
        desc: "Orangutan Kalimantan adalah primata endemik terbesar di Asia dan satu-satunya kera besar yang hidup di luar Afrika. Makhluk cerdas yang memiliki kemampuan menggunakan alat, berkomunikasi, dan memiliki ikatan sosial yang kuat.",
        info: [
          { lbl: "Habitat", val: "Hutan Hujan Kalimantan" },
          { lbl: "Berat", val: "30–90 kg" },
          { lbl: "Usia", val: "35–45 tahun" },
          { lbl: "Populasi", val: "~104.700 ekor" },
          { lbl: "Wilayah", val: "Kalimantan" },
          { lbl: "Diet", val: "Omnivora" },
        ],
        ancaman: [
          {
            judul: "Deforestasi",
            desc: "Alih fungsi hutan menjadi perkebunan sawit menghancurkan 80% habitat orangutan dalam 20 tahun terakhir.",
          },
          {
            judul: "Kebakaran Hutan",
            desc: "Kebakaran hutan gambut membunuh orangutan secara massal dan menghancurkan habitat.",
          },
          {
            judul: "Perburuan Liar",
            desc: "Orangutan diburu untuk diperjualbelikan sebagai hewan peliharaan ilegal.",
          },
        ],
        upaya: [
          {
            judul: "Rehabilitasi Hutan",
            desc: "Program restorasi habitat di kawasan kritis Kalimantan.",
          },
          {
            judul: "Pusat Rehabilitasi",
            desc: "Pusat seperti BOSF merawat orangutan yang terluka.",
          },
          {
            judul: "Penegakan Hukum",
            desc: "Penguatan regulasi anti perburuan dan perdagangan liar.",
          },
          {
            judul: "Kemitraan Komunitas",
            desc: "Melibatkan masyarakat lokal sebagai penjaga hutan.",
          },
        ],
        gallery: [
          "https://images.unsplash.com/photo-1504618223053-559bdef9dd5a?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1559963110-71b394e7494d?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=400&auto=format&fit=crop",
        ],
      },
      {
        id: "macandahan",
        nama: "Macan Dahan Borneo",
        latin: "Neofelis diardi",
        tag: "Karnivora",
        status: "status-vu",
        statusTeks: "Rentan",
        img: macanDahan,
        badgeCls: "sp-badge-vu",
        badge: "⚠ Rentan (VU)",
        desc: "Macan Dahan Borneo adalah kucing liar terbesar di Kalimantan. Predator puncak yang lihai memanjat pohon ini jarang sekali terlihat di alam liar karena sifatnya yang sangat tersembunyi.",
        info: [
          { lbl: "Habitat", val: "Hutan Primer Kalimantan" },
          { lbl: "Berat", val: "11–23 kg" },
          { lbl: "Usia", val: "12–17 tahun" },
          { lbl: "Populasi", val: "<11.000 ekor" },
          { lbl: "Wilayah", val: "Kalimantan & Sumatra" },
          { lbl: "Diet", val: "Karnivora" },
        ],
        ancaman: [
          {
            judul: "Kehilangan Hutan",
            desc: "Deforestasi masif mengurangi wilayah jelajah macan dahan secara drastis.",
          },
          {
            judul: "Perburuan Liar",
            desc: "Diburu untuk diambil kulitnya dan diperdagangkan sebagai hewan eksotis.",
          },
        ],
        upaya: [
          {
            judul: "Camera Trap",
            desc: "Pemantauan menggunakan kamera jebak untuk menghitung populasi.",
          },
          {
            judul: "Koridor Hutan",
            desc: "Pembangunan koridor hijau menghubungkan fragmen hutan yang terisolasi.",
          },
          {
            judul: "Penegakan Hukum",
            desc: "Operasi anti-perburuan di kawasan hutan lindung.",
          },
          {
            judul: "Edukasi Komunitas",
            desc: "Program edukasi konservasi bagi masyarakat sekitar hutan.",
          },
        ],
        gallery: [
          "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1590736704728-f4730bb30770?w=400&auto=format&fit=crop",
        ],
      },
      {
        id: "beruangmadu",
        nama: "Beruang Madu",
        latin: "Helarctos malayanus",
        tag: "Mamalia",
        status: "status-vu",
        statusTeks: "Rentan",
        img: beruangMadu,
        badgeCls: "sp-badge-vu",
        badge: "⚠ Rentan (VU)",
        desc: "Beruang Madu adalah beruang terkecil di dunia dan satu-satunya beruang yang hidup di Asia Tenggara. Meski kecil, memiliki kekuatan yang luar biasa dan lidah panjang untuk mengambil madu dari sarang lebah.",
        info: [
          { lbl: "Habitat", val: "Hutan Tropis Kalimantan" },
          { lbl: "Berat", val: "27–80 kg" },
          { lbl: "Usia", val: "20–25 tahun" },
          { lbl: "Populasi", val: "Tidak diketahui pasti" },
          { lbl: "Wilayah", val: "Asia Tenggara" },
          { lbl: "Diet", val: "Omnivora" },
        ],
        ancaman: [
          {
            judul: "Deforestasi",
            desc: "Kehilangan habitat hutan akibat konversi lahan pertanian dan perkebunan.",
          },
          {
            judul: "Konflik Manusia",
            desc: "Dibunuh petani karena dianggap merusak tanaman dan sarang lebah.",
          },
        ],
        upaya: [
          {
            judul: "Perlindungan Hutan",
            desc: "Penguatan kawasan hutan lindung di Kalimantan.",
          },
          {
            judul: "Pusat Penyelamatan",
            desc: "BKSDA menyelamatkan dan merehabilitasi beruang madu yang terluka.",
          },
          {
            judul: "Mitigasi Konflik",
            desc: "Program ganti rugi untuk petani yang dirugikan beruang madu.",
          },
          {
            judul: "Penelitian",
            desc: "Studi ekologi untuk memahami kebutuhan habitat beruang madu.",
          },
        ],
        gallery: [
          "https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1504618223053-559bdef9dd5a?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1590736704728-f4730bb30770?w=400&auto=format&fit=crop",
        ],
      },
    ],
    flora: [
      {
        id: "rafflesia",
        nama: "Rafflesia Arnoldii",
        latin: "Rafflesia arnoldii",
        tag: "Bunga Parasit",
        emoji: "🌸",
        warna: "#fde8f0",
        desc: "Bunga terbesar di dunia dengan diameter hingga 1 meter dan berat hingga 11 kg. Rafflesia adalah parasit penuh yang tidak memiliki daun, batang, atau akar. Bunganya mekar hanya 5-7 hari dan mengeluarkan bau busuk untuk menarik lalat sebagai penyerbuk.",
        info: [
          { lbl: "Ukuran", val: "Diameter hingga 1 meter" },
          { lbl: "Berat", val: "hingga 11 kg" },
          { lbl: "Mekar", val: "5–7 hari saja" },
          { lbl: "Habitat", val: "Hutan Kalimantan & Sumatra" },
          { lbl: "Inang", val: "Tetrastigma spp." },
          { lbl: "Status", val: "Rentan" },
        ],
        ancaman: [
          {
            judul: "Deforestasi",
            desc: "Hancurnya hutan menghilangkan tanaman inang Tetrastigma yang sangat dibutuhkan Rafflesia.",
          },
          {
            judul: "Perubahan Iklim",
            desc: "Perubahan pola curah hujan mengganggu siklus mekar Rafflesia.",
          },
        ],
        upaya: [
          {
            judul: "Konservasi In-Situ",
            desc: "Perlindungan langsung di habitat alami melalui taman nasional.",
          },
          {
            judul: "Penelitian Pembiakan",
            desc: "Riset cara membiakkan Rafflesia di luar habitatnya.",
          },
          {
            judul: "Ekowisata Terkontrol",
            desc: "Wisata pengamatan Rafflesia yang tidak merusak habitat.",
          },
          {
            judul: "Regulasi Perlindungan",
            desc: "Penetapan Rafflesia sebagai bunga dilindungi oleh negara.",
          },
        ],
        gallery: [],
      },
      {
        id: "kantongsemar",
        nama: "Kantong Semar",
        latin: "Nepenthes rajah",
        tag: "Tanaman Karnivora",
        emoji: "🪴",
        warna: "#e8f0fe",
        desc: "Kantong Semar adalah tanaman karnivora yang menangkap serangga menggunakan kantong berisi cairan pencerna. Nepenthes rajah adalah spesies terbesar yang kantongnya dapat menampung hingga 3 liter cairan.",
        info: [
          { lbl: "Ukuran Kantong", val: "hingga 35 cm" },
          { lbl: "Volume Cairan", val: "hingga 3 liter" },
          { lbl: "Habitat", val: "Lereng Gunung Kalimantan" },
          { lbl: "Mangsa", val: "Serangga & hewan kecil" },
          { lbl: "Ketinggian", val: "1.500–2.650 mdpl" },
          { lbl: "Status", val: "Rentan" },
        ],
        ancaman: [
          {
            judul: "Pengambilan Liar",
            desc: "Banyak dicuri dari alam liar untuk dijual sebagai tanaman hias.",
          },
          {
            judul: "Perubahan Iklim",
            desc: "Peningkatan suhu mengancam habitat di pegunungan yang sempit.",
          },
        ],
        upaya: [
          {
            judul: "Regulasi CITES",
            desc: "Tercantum dalam Appendix I CITES — perdagangan internasional dilarang.",
          },
          {
            judul: "Budidaya Legal",
            desc: "Pengembangan budidaya resmi untuk mengurangi tekanan pada alam liar.",
          },
          {
            judul: "Riset Ekologi",
            desc: "Studi mendalam tentang ekosistem rawa gambut tempat Nepenthes tumbuh.",
          },
          {
            judul: "Edukasi Publik",
            desc: "Kampanye larangan membeli tanaman hasil pencurian dari hutan.",
          },
        ],
        gallery: [],
      },
      {
        id: "tengkawang",
        nama: "Tengkawang",
        latin: "Shorea stenoptera",
        tag: "Pohon Dipterocarp",
        warna: "#e8f5e8",
        desc: "Tengkawang adalah pohon endemik hutan Kalimantan yang menghasilkan biji berlemak tinggi. Lemak tengkawang digunakan sebagai pengganti mentega cokelat dalam industri makanan dan kosmetik.",
        info: [
          { lbl: "Tinggi", val: "hingga 45 meter" },
          { lbl: "Produksi", val: "Setiap 2–7 tahun" },
          { lbl: "Habitat", val: "Hutan Dipterocarp Kalimantan" },
          { lbl: "Kegunaan", val: "Lemak nabati premium" },
          { lbl: "Penyebaran", val: "Kalimantan & Sumatra" },
          { lbl: "Status", val: "Rentan" },
        ],
        ancaman: [
          {
            judul: "Pembalakan Liar",
            desc: "Kayunya yang berkualitas tinggi membuat tengkawang jadi target penebang liar.",
          },
          {
            judul: "Konversi Lahan",
            desc: "Hutan dipterocarp banyak dikonversi menjadi perkebunan sawit.",
          },
        ],
        upaya: [
          {
            judul: "Budidaya Komunitas",
            desc: "Petani lokal diberdayakan untuk membudidayakan tengkawang secara berkelanjutan.",
          },
          {
            judul: "Reboisasi",
            desc: "Program penanaman kembali di areal bekas tebangan.",
          },
          {
            judul: "Nilai Ekonomi",
            desc: "Penetapan harga premium untuk lemak tengkawang bersertifikat berkelanjutan.",
          },
          {
            judul: "Perlindungan Hukum",
            desc: "Regulasi ketat terhadap ekspor biji tengkawang mentah.",
          },
        ],
        gallery: [],
      },
      {
        id: "kayuulin",
        nama: "Kayu Ulin",
        latin: "Eusideroxylon zwageri",
        tag: "Pohon Endemik",
        warna: "#fef3e2",
        desc: "Kayu Ulin dikenal sebagai Kayu Besi Kalimantan karena kepadatannya yang luar biasa tinggi hingga tenggelam dalam air. Merupakan salah satu kayu terkuat dan termahal di dunia yang tidak lapuk bahkan setelah berabad-abad.",
        info: [
          { lbl: "Kepadatan", val: "1.040–1.200 kg/m³" },
          { lbl: "Usia Pohon", val: "hingga 1.000 tahun" },
          { lbl: "Tinggi", val: "hingga 50 meter" },
          { lbl: "Habitat", val: "Hutan Kalimantan" },
          { lbl: "Kegunaan", val: "Konstruksi, Tiang Rumah" },
          { lbl: "Status", val: "Rentan" },
        ],
        ancaman: [
          {
            judul: "Penebangan Berlebihan",
            desc: "Permintaan kayu ulin yang tinggi mendorong penebangan jauh melebihi laju regenerasinya.",
          },
          {
            judul: "Pembalakan Liar",
            desc: "Nilai ekonomi tinggi membuat kayu ulin menjadi target utama pembalakan ilegal.",
          },
        ],
        upaya: [
          {
            judul: "Status Dilindungi",
            desc: "Ditetapkan sebagai tanaman dilindungi — penebangan harus dengan izin khusus.",
          },
          {
            judul: "Program Penanaman",
            desc: "Penanaman kayu ulin jangka panjang di kawasan hutan produksi.",
          },
          {
            judul: "Riset Pembiakan",
            desc: "Penelitian teknik pembibitan untuk mempercepat regenerasi.",
          },
          {
            judul: "Kayu Legal Bersertifikat",
            desc: "Promosi penggunaan kayu ulin dari sumber bersertifikat FSC.",
          },
        ],
        gallery: [],
      },
    ],
  },

  jawa: {
    nama: "Jawa",
    label: "Pulau Terpadat di Dunia",
    img: jawa,
    sub: "Meski terpadat penduduknya, Jawa masih menyimpan spesies endemik paling langka di taman-taman nasionalnya.",
    desc: "Pulau Jawa merupakan pulau besar dan terkenal dengan kepadatan penduduknya.Menurut Badan Pusat Statistik (BPS), penduduk Pulau Jawa sekitar 56,10 dari total penduduk Indonesia.Wilayah Pulau Jawa terbentang dari ujung barat di Provinsi Banten hingga ujung timur yang terdapat di Provinsi Jawa Timur",
    previewFauna: ["Badak Jawa", "Macan Tutul Jawa"],
    fakta: [
      { nilai: "128.297 km²", label: "Luas Wilayah" },
      { nilai: "45 Gunung", label: "Gunung Berapi" },
      { nilai: "350 Ekor", label: "Sisa Macan Tutul Jawa" },
      { nilai: "82 Ekor", label: "Sisa Badak Jawa" },
    ],
    fauna: [
      {
        id: "badakjawa",
        nama: "Badak Jawa",
        latin: "Rhinoceros sondaicus",
        tag: "Mamalia Besar",
        status: "status-cr",
        statusTeks: "Kritis",
        img: badak,
        badgeCls: "sp-badge-cr",
        badge: "⚠ Kritis (CR)",
        desc: "Badak Jawa adalah salah satu mamalia paling langka di dunia. Hanya tersisa sekitar 70-82 ekor di Taman Nasional Ujung Kulon — satu-satunya populasi yang masih bertahan. Bertubuh lebih kecil dari badak india dan memiliki satu cula kecil.",
        info: [
          { lbl: "Habitat", val: "TN Ujung Kulon, Jawa" },
          { lbl: "Berat", val: "900–2.300 kg" },
          { lbl: "Usia", val: "35–40 tahun" },
          { lbl: "Populasi", val: "~70–82 ekor saja" },
          { lbl: "Cula", val: "1 cula kecil" },
          { lbl: "Diet", val: "Herbivora" },
        ],
        ancaman: [
          {
            judul: "Ancaman Gunung Krakatau",
            desc: "Tsunami akibat letusan gunung Anak Krakatau dapat memusnahkan seluruh populasi yang ada di satu lokasi.",
          },
          {
            judul: "Penyakit",
            desc: "Populasi kecil sangat rentan terhadap penyakit yang bisa memusnahkan seluruh koloni.",
          },
        ],
        upaya: [
          {
            judul: "TN Ujung Kulon UNESCO",
            desc: "Kawasan perlindungan UNESCO yang menjaga habitat terakhir badak jawa.",
          },
          {
            judul: "Monitoring 24 Jam",
            desc: "Kamera trap dan tim patroli beroperasi sepanjang waktu.",
          },
          {
            judul: "Manajemen Habitat",
            desc: "Pengendalian tumbuhan invasif untuk menjaga kualitas pakan.",
          },
          {
            judul: "Rencana Populasi Kedua",
            desc: "Studi kelayakan pembentukan populasi kedua di lokasi lain.",
          },
        ],
      },
      {
        id: "elangjawa",
        nama: "Elang Jawa",
        latin: "Nisaetus bartelsi",
        tag: "Burung Raptor",
        status: "status-en",
        statusTeks: "Terancam",
        img: elangJawa,
        badgeCls: "sp-badge-en",
        badge: "⚠ Terancam (EN)",
        desc: "Elang Jawa adalah burung pemangsa endemik Jawa yang menjadi inspirasi lambang negara Indonesia, Garuda. Dikenal dengan jambulnya yang indah. Predator puncak ekosistem hutan pegunungan Jawa.",
        info: [
          { lbl: "Habitat", val: "Hutan Pegunungan Jawa" },
          { lbl: "Lebar Sayap", val: "hingga 130 cm" },
          { lbl: "Berat", val: "1,5–2,1 kg" },
          { lbl: "Populasi", val: "~600 pasang" },
          { lbl: "Wilayah", val: "Endemik Jawa" },
          { lbl: "Diet", val: "Karnivora" },
        ],
        ancaman: [
          {
            judul: "Kehilangan Hutan",
            desc: "Fragmentasi hutan pegunungan memecah wilayah jelajah yang dibutuhkan pasangan elang.",
          },
          {
            judul: "Penangkapan Liar",
            desc: "Anak elang diambil dari sarang untuk dipelihara ilegal.",
          },
        ],
        upaya: [
          {
            judul: "Perlindungan Hutan Primer",
            desc: "Menjaga keutuhan hutan pegunungan di berbagai taman nasional Jawa.",
          },
          {
            judul: "Monitoring Sarang",
            desc: "Tim peneliti memantau sarang-sarang elang jawa yang diketahui.",
          },
          {
            judul: "Edukasi Simbolik",
            desc: "Menggunakan status Elang Jawa sebagai inspirasi Garuda untuk meningkatkan dukungan publik.",
          },
          {
            judul: "Penegakan Hukum",
            desc: "Operasi penangkapan pelaku perdagangan elang jawa.",
          },
        ],
        gallery: [
          "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=400&auto=format&fit=crop",
        ],
      },
      {
        id: "macantutulj",
        nama: "Macan Tutul Jawa",
        latin: "Panthera pardus melas",
        tag: "Karnivora",
        status: "status-cr",
        statusTeks: "Kritis",
        img: macanTutulJawa,
        badgeCls: "sp-badge-cr",
        badge: "⚠ Kritis (CR)",
        desc: "Macan Tutul Jawa adalah subspesies macan tutul yang hanya ditemukan di Pulau Jawa. Ini adalah satu-satunya kucing besar yang masih bertahan di Jawa setelah harimau jawa punah. Diperkirakan hanya tersisa kurang dari 250 individu dewasa.",
        info: [
          { lbl: "Habitat", val: "Hutan Sisa Jawa" },
          { lbl: "Berat", val: "24–53 kg" },
          { lbl: "Usia", val: "15–20 tahun" },
          { lbl: "Populasi", val: "<250 individu dewasa" },
          { lbl: "Wilayah", val: "Endemik Jawa" },
          { lbl: "Diet", val: "Karnivora" },
        ],
        ancaman: [
          {
            judul: "Ekspansi Manusia",
            desc: "Sisa hutan Jawa terus menyusut terdesak permukiman dan pertanian.",
          },
          {
            judul: "Konflik dengan Manusia",
            desc: "Macan tutul yang masuk ke desa sering dibunuh oleh warga.",
          },
        ],
        upaya: [
          {
            judul: "Camera Trap Network",
            desc: "Jaringan kamera tersembunyi memantau populasi dan perilaku macan tutul.",
          },
          {
            judul: "Mitigasi Konflik",
            desc: "Program kompensasi dan kandang pengaman untuk ternak warga.",
          },
          {
            judul: "Koridor Hutan",
            desc: "Pembangunan koridor hijau menghubungkan fragmen hutan yang tersisa.",
          },
          {
            judul: "Edukasi Warga",
            desc: "Program edukasi hidup berdampingan dengan macan tutul.",
          },
        ],
        gallery: [
          "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&auto=format&fit=crop",
        ],
      },
    ],
    flora: [
      {
        id: "edelweis",
        nama: "Edelweis Jawa",
        latin: "Anaphalis javanica",
        tag: "Tanaman Pegunungan",
        warna: "#fffde7",
        desc: "Edelweis Jawa tumbuh di puncak-puncak gunung Jawa di atas 2.000 meter. Disebut bunga keabadian karena bunganya yang kering tidak layu. Memiliki peran ekologis penting sebagai tumbuhan pionir di daerah vulkanik tandus.",
        info: [
          { lbl: "Ketinggian", val: "2.000–3.600 mdpl" },
          { lbl: "Tinggi Tanaman", val: "hingga 8 meter" },
          { lbl: "Habitat", val: "Puncak Gunung Jawa" },
          { lbl: "Mekar", val: "Sepanjang tahun" },
          { lbl: "Status", val: "Dilindungi" },
          { lbl: "Usia", val: "hingga ratusan tahun" },
        ],
        ancaman: [
          {
            judul: "Pemetikan Berlebihan",
            desc: "Wisatawan mendaki gunung sering memetik edelweis sebagai suvenir.",
          },
          {
            judul: "Perubahan Iklim",
            desc: "Pemanasan global menggeser zona tumbuh edelweis ke ketinggian yang semakin terbatas.",
          },
        ],
        upaya: [
          {
            judul: "Larangan Pemetikan",
            desc: "Larangan tegas memetik edelweis di semua taman nasional Jawa.",
          },
          {
            judul: "Budidaya Legal",
            desc: "Pengembangan budidaya edelweis di luar habitat alami untuk keperluan hias.",
          },
          {
            judul: "Edukasi Pendaki",
            desc: "Kampanye etika pendakian di setiap entry point gunung.",
          },
          {
            judul: "Riset Adaptasi",
            desc: "Penelitian kemampuan adaptasi edelweis terhadap perubahan iklim.",
          },
        ],
        gallery: [],
      },
      {
        id: "kepel",
        nama: "Kepel",
        latin: "Stelechocarpus burahol",
        tag: "Tanaman Keraton",
        warna: "#fef3e2",
        desc: "Kepel adalah tanaman endemik Jawa yang dahulu hanya boleh ditanam di kompleks keraton Yogyakarta dan Surakarta. Buahnya dipercaya membuat keringat dan napas berbau harum seperti bunga.",
        info: [
          { lbl: "Habitat", val: "Jawa Tengah & Yogyakarta" },
          { lbl: "Tinggi", val: "20–25 meter" },
          { lbl: "Buah", val: "Berbau harum" },
          { lbl: "Status Budaya", val: "Tanaman Keraton" },
          { lbl: "Kegunaan", val: "Pengharum & Obat" },
          { lbl: "Status", val: "Langka" },
        ],
        ancaman: [
          {
            judul: "Ekspansi Kota",
            desc: "Habitat alami kepel semakin menyusut akibat pembangunan di sekitar keraton Jawa.",
          },
          {
            judul: "Kurang Dikenal",
            desc: "Kepel tidak dibudidayakan secara luas karena kurang dikenal masyarakat umum.",
          },
        ],
        upaya: [
          {
            judul: "Konservasi Keraton",
            desc: "Keraton Yogyakarta dan Surakarta menjaga koleksi pohon kepel.",
          },
          {
            judul: "Kebun Raya",
            desc: "Kebun Raya Bogor memiliki koleksi kepel dan aktif menyebarkan bibitnya.",
          },
          {
            judul: "Dokumentasi Budaya",
            desc: "Pendokumentasian nilai budaya kepel agar pengetahuan tradisional tidak hilang.",
          },
          {
            judul: "Penelitian Farmasi",
            desc: "Riset senyawa aktif dalam buah kepel untuk pengembangan produk kesehatan.",
          },
        ],
        gallery: [],
      },
      {
        id: "kawista",
        nama: "Kawista",
        latin: "Limonia acidissima",
        tag: "Tanaman Obat",
        warna: "#f0f4e8",
        desc: "Kawista adalah tanaman khas Rembang, Jawa Tengah yang buahnya berbentuk bola keras bercangkang tebal. Di dalamnya terdapat daging buah beraroma kuat yang digunakan untuk membuat sirup dan minuman tradisional.",
        info: [
          { lbl: "Habitat", val: "Dataran Rendah Jawa" },
          { lbl: "Tinggi", val: "9–15 meter" },
          { lbl: "Buah", val: "Bercangkang keras" },
          { lbl: "Wilayah Utama", val: "Rembang, Jawa Tengah" },
          { lbl: "Kegunaan", val: "Sirup, Obat Tradisional" },
          { lbl: "Status", val: "Langka" },
        ],
        ancaman: [
          {
            judul: "Kurang Dikembangkan",
            desc: "Kawista tidak dikembangkan secara komersial meski memiliki nilai ekonomi tinggi.",
          },
          {
            judul: "Hilang dari Pemukiman",
            desc: "Pohon kawista di pekarangan sering ditebang ketika lahan dibangun.",
          },
        ],
        upaya: [
          {
            judul: "Pengembangan Produk",
            desc: "Sirup kawista Rembang mulai dipopulerkan sebagai produk kuliner khas daerah.",
          },
          {
            judul: "Budi Daya Petani",
            desc: "Pemerintah daerah mendorong petani menanam kawista sebagai tanaman pendapatan.",
          },
          {
            judul: "Festival Budaya",
            desc: "Festival kawista tahunan di Rembang untuk mempopulerkan tanaman ini.",
          },
          {
            judul: "Dokumentasi Resep",
            desc: "Pendokumentasian resep tradisional berbahan kawista.",
          },
        ],
        gallery: [],
      },
      {
        id: "jati",
        nama: "Jati",
        latin: "Tectona grandis",
        tag: "Pohon Kayu Endemik",
        warna: "#e8f5e8",
        desc: "Jati adalah pohon kayu paling terkenal dari Jawa yang kayunya sangat berharga dalam industri furnitur dunia. Hutan jati alam Jawa yang dikelola Perhutani merupakan hutan jati alam terluas dan tertua di dunia.",
        info: [
          { lbl: "Habitat", val: "Hutan Jawa Tengah & Timur" },
          { lbl: "Tinggi", val: "30–40 meter" },
          { lbl: "Usia Panen", val: "40–80 tahun" },
          { lbl: "Kegunaan", val: "Furnitur, Konstruksi" },
          { lbl: "Nilai Ekonomi", val: "Sangat Tinggi" },
          { lbl: "Status", val: "Dikelola" },
        ],
        ancaman: [
          {
            judul: "Pencurian Kayu",
            desc: "Kayu jati bernilai tinggi menjadi target pencurian dari hutan negara.",
          },
          {
            judul: "Kekeringan",
            desc: "Musim kering panjang meningkatkan kerentanan jati terhadap kebakaran hutan.",
          },
        ],
        upaya: [
          {
            judul: "Pengelolaan Perhutani",
            desc: "Perhutani mengelola hutan jati Jawa dengan sistem tebang pilih dan tanam ulang.",
          },
          {
            judul: "Penanaman Komunitas",
            desc: "Program hutan rakyat mendorong warga menanam jati di lahan mereka sendiri.",
          },
          {
            judul: "Pengamanan Hutan",
            desc: "Patroli rutin dan sistem RFID pada pohon untuk mencegah pencurian.",
          },
          {
            judul: "Sertifikasi FSC",
            desc: "Sertifikasi internasional untuk memastikan kayu jati dari sumber legal.",
          },
        ],
        gallery: [],
      },
    ],
  },

  sumatra: {
    nama: "Sumatra",
    label: "Pulau Terbesar ke-6 di Dunia",
    img: sumatra,
    sub: "Satu-satunya tempat di dunia di mana harimau, gajah, badak, dan orangutan hidup berdampingan di alam liar.",
    desc: "Sumatra adalah satu-satunya tempat di muka bumi di mana empat spesies megafauna Asia masih hidup berdampingan. Hutan hujan Sumatra merupakan salah satu yang tertua dan terkaya biodiversitasnya di dunia. Kawasan Leuser menjadi hotspot konservasi global yang dilindungi sebagai warisan dunia UNESCO.",
    previewFauna: ["Harimau Sumatra"],
    fakta: [
      { nilai: "473.481 km²", label: "Luas Wilayah" },
      { nilai: "<400 Ekor", label: "Sisa Harimau Sumatra" },
      { nilai: "10.000+", label: "Spesies Tumbuhan" },
    ],
    fauna: [
      {
        id: "harimau",
        nama: "Harimau Sumatra",
        latin: "Panthera tigris sumatrae",
        tag: "Karnivora",
        status: "status-cr",
        statusTeks: "Kritis",
        img: harimauSumatra,
        badgeCls: "sp-badge-cr",
        badge: "⚠ Kritis (CR)",
        desc: "Harimau Sumatra adalah subspesies harimau terkecil yang masih bertahan hidup di dunia. Merupakan satu-satunya harimau yang tersisa di kepulauan Indonesia setelah harimau jawa dan bali dinyatakan punah.",
        info: [
          { lbl: "Habitat", val: "Hutan Sumatra" },
          { lbl: "Berat", val: "75–140 kg" },
          { lbl: "Usia", val: "15–20 tahun" },
          { lbl: "Populasi", val: "<400 ekor liar" },
          { lbl: "Wilayah", val: "Endemik Sumatra" },
          { lbl: "Diet", val: "Karnivora" },
        ],
        ancaman: [
          {
            judul: "Deforestasi",
            desc: "Pembukaan hutan untuk perkebunan sawit dan HTI menghancurkan habitat harimau.",
          },
          {
            judul: "Perburuan Bagian Tubuh",
            desc: "Kulit, tulang, dan organ harimau diperdagangkan ilegal.",
          },
          {
            judul: "Konflik dengan Manusia",
            desc: "Harimau yang kehilangan habitat masuk ke perkebunan dan membunuh ternak.",
          },
        ],
        upaya: [
          {
            judul: "Kawasan Ekosistem Leuser",
            desc: "Perlindungan 2,6 juta hektar kawasan Leuser sebagai habitat utama harimau.",
          },
          {
            judul: "Pemantauan GPS",
            desc: "Harimau dipasang GPS collar untuk memonitor pergerakan dan teritori.",
          },
          {
            judul: "Tiger Response Team",
            desc: "Tim reaksi cepat menangani konflik harimau-manusia tanpa pembunuhan.",
          },
          {
            judul: "SMART Patrol",
            desc: "Sistem patroli hutan berbasis data untuk mencegah perburuan.",
          },
        ],
        gallery: [
          "https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400&auto=format&fit=crop",
        ],
      },

      {
        id: "orangutansum",
        nama: "Orangutan Sumatra",
        latin: "Pongo abelii",
        tag: "Primata",
        status: "status-cr",
        statusTeks: "Kritis",
        img: orangUtanSumatra,
        badgeCls: "sp-badge-cr",
        badge: "⚠ Kritis (CR)",
        desc: "Orangutan Sumatra adalah spesies terpisah dari orangutan Kalimantan, dengan rambut lebih panjang dan lebih merah. Lebih sosial dibanding sepupunya. Satu-satunya orangutan yang diketahui menggunakan alat secara teratur di alam liar.",
        info: [
          { lbl: "Habitat", val: "Hutan Sumatra Utara" },
          { lbl: "Berat", val: "30–80 kg" },
          { lbl: "Usia", val: "40–50 tahun" },
          { lbl: "Populasi", val: "~13.000 ekor" },
          { lbl: "Wilayah", val: "Endemik Sumatra" },
          { lbl: "Diet", val: "Omnivora" },
        ],
        ancaman: [
          {
            judul: "Kehilangan Habitat",
            desc: "80% habitat orangutan Sumatra telah hilang dalam 20 tahun terakhir.",
          },
          {
            judul: "Perburuan",
            desc: "Induk dibunuh untuk diambil anaknya yang dijual sebagai hewan peliharaan.",
          },
        ],
        upaya: [
          {
            judul: "Kawasan Ekosistem Leuser",
            desc: "KEL menjadi habitat terpenting bagi 70% populasi orangutan Sumatra.",
          },
          {
            judul: "Pusat Rehabilitasi SOCP",
            desc: "SOCP merehabilitasi orangutan sitaan dari perdagangan liar.",
          },
          {
            judul: "Reforestasi",
            desc: "Penanaman kembali di koridor hutan untuk menghubungkan populasi yang terisolasi.",
          },
          {
            judul: "Riset Populasi",
            desc: "Survei udara dan transek darat untuk memantau tren populasi.",
          },
        ],
        gallery: [
          "https://images.unsplash.com/photo-1504618223053-559bdef9dd5a?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1559963110-71b394e7494d?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400&auto=format&fit=crop",
        ],
      },
      {
        id: "badaksum",
        nama: "Badak Sumatra",
        latin: "Dicerorhinus sumatrensis",
        tag: "Mamalia Besar",
        status: "status-cr",
        statusTeks: "Kritis",
        img: badakSumatra,
        badgeCls: "sp-badge-cr",
        badge: "⚠ Kritis (CR)",
        desc: "Badak Sumatra adalah badak terkecil di dunia dan satu-satunya badak Asia yang memiliki dua cula. Populasinya diperkirakan kurang dari 80 ekor yang tersebar di beberapa kantong kecil terisolasi.",
        info: [
          { lbl: "Habitat", val: "Hutan Sumatra & Kalimantan" },
          { lbl: "Berat", val: "500–1.000 kg" },
          { lbl: "Usia", val: "35–40 tahun" },
          { lbl: "Populasi", val: "<80 ekor saja" },
          { lbl: "Cula", val: "2 cula" },
          { lbl: "Diet", val: "Herbivora" },
        ],
        ancaman: [
          {
            judul: "Isolasi Populasi",
            desc: "Populasi kecil yang tersebar dan terisolasi sulit bertemu untuk berkembang biak.",
          },
          {
            judul: "Perburuan Cula",
            desc: "Cula badak bernilai sangat tinggi di pasar gelap obat tradisional Asia.",
          },
        ],
        upaya: [
          {
            judul: "Program Ex-Situ",
            desc: "Beberapa individu dipindahkan ke fasilitas penangkaran untuk menjamin kelangsungan genetik.",
          },
          {
            judul: "Perlindungan Habitat",
            desc: "Penguatan perlindungan di Way Kambas dan Bukit Barisan Selatan.",
          },
          {
            judul: "Camera Trap Intensif",
            desc: "Jaringan kamera jebak untuk memonitor seluruh populasi yang tersisa.",
          },
          {
            judul: "Kerjasama Internasional",
            desc: "Program penangkaran global melibatkan lembaga konservasi dari berbagai negara.",
          },
        ],
        gallery: [
          "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1590736704728-f4730bb30770?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400&auto=format&fit=crop",
        ],
      },
    ],
    flora: [
      {
        id: "bungabangkai",
        nama: "Bunga Bangkai",
        latin: "Amorphophallus titanum",
        tag: "Bunga Raksasa",
        warna: "#fde8f0",
        desc: "Bunga Bangkai memiliki perbungaan majemuk terbesar di dunia yang bisa mencapai tinggi 3 meter. Mengeluarkan bau busuk seperti bangkai hewan untuk menarik kumbang dan lalat sebagai penyerbuk. Mekar hanya setiap 7-10 tahun sekali selama 1-2 hari saja.",
        info: [
          { lbl: "Tinggi", val: "hingga 3 meter" },
          { lbl: "Frekuensi Mekar", val: "Setiap 7–10 tahun" },
          { lbl: "Durasi Mekar", val: "1–2 hari saja" },
          { lbl: "Habitat", val: "Hutan Sumatra" },
          { lbl: "Umbi", val: "hingga 70 kg" },
          { lbl: "Status", val: "Rentan" },
        ],
        ancaman: [
          {
            judul: "Deforestasi Sumatra",
            desc: "Hutan Sumatra yang jadi habitat bunga bangkai terus menyusut akibat konversi lahan.",
          },
          {
            judul: "Perubahan Iklim",
            desc: "Perubahan pola hujan mempengaruhi siklus mekar yang sangat panjang.",
          },
        ],
        upaya: [
          {
            judul: "Budidaya Kebun Raya",
            desc: "Kebun Raya Bogor berhasil mengembangbiakkan bunga bangkai.",
          },
          {
            judul: "Riset Siklus Hidup",
            desc: "Penelitian mendalam tentang kebutuhan ekologi untuk mendukung konservasi.",
          },
          {
            judul: "Wisata Edukasi",
            desc: "Mekarnya bunga bangkai menjadi event wisata yang meningkatkan kesadaran konservasi.",
          },
          {
            judul: "Perlindungan Habitat",
            desc: "Kawasan hutan habitat bunga bangkai masuk zona inti taman nasional.",
          },
        ],
        gallery: [],
      },
      {
        id: "kapurbarus",
        nama: "Kapur Barus",
        latin: "Dryobalanops aromatica",
        tag: "Pohon Rempah",
        emoji: "🌲",
        warna: "#e8f5e8",
        desc: "Pohon Kapur Barus adalah sumber kapur barus alami yang telah diperdagangkan dari Barus, Tapanuli Tengah sejak ribuan tahun lalu. Kapur Barus adalah bahan pengawet, wewangian, dan obat yang paling berharga dalam perdagangan kuno Asia dan Eropa.",
        info: [
          { lbl: "Habitat", val: "Hutan Sumatra Utara" },
          { lbl: "Tinggi", val: "60–65 meter" },
          { lbl: "Produk", val: "Kapur barus alami" },
          { lbl: "Wilayah Utama", val: "Tapanuli, Sumatra Utara" },
          { lbl: "Usia", val: "Ratusan tahun" },
          { lbl: "Status", val: "Terancam" },
        ],
        ancaman: [
          {
            judul: "Deforestasi",
            desc: "Populasi di alam liar terus menyusut akibat penebangan dan alih fungsi lahan.",
          },
          {
            judul: "Rendahnya Budidaya",
            desc: "Kapur sintetis yang murah menyebabkan budidaya kapur barus alami tidak dikembangkan.",
          },
        ],
        upaya: [
          {
            judul: "Konservasi In-Situ",
            desc: "Perlindungan pohon-pohon tua kapur barus di kawasan hutan lindung.",
          },
          {
            judul: "Kapur Barus Premium",
            desc: "Pengembangan kapur barus alami Barus sebagai produk premium ber-GI.",
          },
          {
            judul: "Dokumentasi Sejarah",
            desc: "Pelestarian pengetahuan tradisional tentang penggunaan kapur barus.",
          },
          {
            judul: "Riset Pembiakan",
            desc: "Penelitian teknik propagasi untuk membudidayakan kapur barus secara luas.",
          },
        ],
        gallery: [],
      },
      {
        id: "andalas",
        nama: "Andalas",
        latin: "Morus macroura",
        tag: "Pohon Endemik",
        emoji: "🍃",
        warna: "#f0f4e8",
        desc: "Andalas adalah pohon endemik Sumatra yang menjadi tanaman resmi Provinsi Sumatera Barat. Berkerabat dengan pohon murbei, buahnya dapat dimakan dan daunnya dapat digunakan untuk pakan ulat sutra.",
        info: [
          { lbl: "Habitat", val: "Hutan Sumatra Barat" },
          { lbl: "Tinggi", val: "25–40 meter" },
          { lbl: "Buah", val: "Dapat dimakan" },
          { lbl: "Status Budaya", val: "Flora Identitas Sumbar" },
          { lbl: "Kegunaan", val: "Kayu, Buah, Pakan" },
          { lbl: "Status", val: "Rentan" },
        ],
        ancaman: [
          {
            judul: "Konversi Hutan",
            desc: "Hutan Sumatra Barat terus berkurang akibat perambahan untuk pertanian.",
          },
          {
            judul: "Kurang Dikembangkan",
            desc: "Potensi ekonomi andalas belum dikembangkan secara optimal.",
          },
        ],
        upaya: [
          {
            judul: "Penanaman di Sekolah",
            desc: "Program penanaman pohon andalas di sekolah-sekolah Sumatra Barat.",
          },
          {
            judul: "Konservasi Budaya",
            desc: "Penetapan sebagai flora identitas meningkatkan perhatian pada pelestariannya.",
          },
          {
            judul: "Kebun Bibit",
            desc: "Dinas Kehutanan mengembangkan kebun bibit andalas untuk program penghijauan.",
          },
          {
            judul: "Riset Ekologi",
            desc: "Penelitian kebutuhan habitat untuk mendukung program restorasi.",
          },
        ],
        gallery: [],
      },
      {
        id: "jernang",
        nama: "Jernang",
        latin: "Daemonorops draco",
        tag: "Rotan Endemik",
        emoji: "🎋",
        warna: "#fef3e2",
        desc: "Jernang adalah rotan penghasil resin merah bernilai tinggi yang dikenal di pasar internasional sebagai dragons blood. Indonesia adalah penghasil jernang terbesar di dunia dengan Sumatra sebagai sentranya.",
        info: [
          { lbl: "Habitat", val: "Hutan Sumatra & Kalimantan" },
          { lbl: "Produk", val: "Resin merah (jernang)" },
          { lbl: "Pasar", val: "Internasional (Dragon Blood)" },
          { lbl: "Nilai", val: "Hingga USD 100/kg" },
          { lbl: "Kegunaan", val: "Pewarna, Obat, Pernis" },
          { lbl: "Status", val: "Rentan" },
        ],
        ancaman: [
          {
            judul: "Pemanenan Berlebihan",
            desc: "Tingginya harga resin mendorong pemanenan tidak berkelanjutan dari alam liar.",
          },
          {
            judul: "Kehilangan Habitat",
            desc: "Hutan gambut tempat jernang tumbuh banyak dikonversi menjadi perkebunan.",
          },
        ],
        upaya: [
          {
            judul: "Budi Daya Berbasis Masyarakat",
            desc: "Program budi daya jernang oleh masyarakat lokal untuk mengurangi tekanan pada alam liar.",
          },
          {
            judul: "Sertifikasi Berkelanjutan",
            desc: "Pengembangan standar pemanenan berkelanjutan untuk produk jernang.",
          },
          {
            judul: "Riset Agronomis",
            desc: "Penelitian teknik budi daya optimal untuk meningkatkan produktivitas jernang.",
          },
          {
            judul: "Kemitraan Ekspor",
            desc: "Fasilitasi akses pasar internasional bagi petani jernang bersertifikat.",
          },
        ],
        gallery: [],
      },
    ],
  },

  sulawesi: {
    nama: "Sulawesi",
    label: "Pulau Unik Garis Wallace",
    img: Sulawesi,
    sub: "Terletak di garis Wallace, Sulawesi memiliki fauna unik yang berbeda dari Asia maupun Australia.",
    desc: "Sulawesi adalah pulau paling unik secara biologis di dunia. Terletak tepat di Garis Wallace yang memisahkan fauna Asia dan Australia, Sulawesi mengembangkan ekosistemnya sendiri selama jutaan tahun isolasi. Lebih dari 60% mamalia Sulawesi adalah endemik.",
    previewFauna: ["Anoa", "Tarsius"],
    fakta: [
      { nilai: "174.600 km²", label: "Luas Wilayah" },
      { nilai: "62%", label: "Mamalia Endemik" },
      { nilai: "328 Spesies", label: "Burung" },
      { nilai: "117 Spesies", label: "Reptil Endemik" },
    ],
    fauna: [
      {
        id: "anoa",
        nama: "Anoa",
        latin: "Bubalus depressicornis",
        tag: "Mamalia Endemik",
        status: "status-en",
        statusTeks: "Terancam",
        img: anoa,
        badgeCls: "sp-badge-en",
        badge: "⚠ Terancam (EN)",
        desc: "Anoa adalah kerbau endemik Sulawesi yang merupakan bovid terkecil di dunia. Sering disebut kerbau kerdil atau kerbau hutan. Hidup soliter di hutan lebat dan sangat pemalu.",
        info: [
          { lbl: "Habitat", val: "Hutan Sulawesi" },
          { lbl: "Tinggi Bahu", val: "75–100 cm" },
          { lbl: "Berat", val: "150–300 kg" },
          { lbl: "Populasi", val: "<2.500 ekor total" },
          { lbl: "Wilayah", val: "Endemik Sulawesi" },
          { lbl: "Diet", val: "Herbivora" },
        ],
        ancaman: [
          {
            judul: "Perambahan Hutan",
            desc: "Konversi hutan menjadi lahan pertanian mengurangi habitat anoa secara signifikan.",
          },
          {
            judul: "Perburuan Daging",
            desc: "Diburu untuk dikonsumsi dagingnya — masih terjadi meski dilindungi hukum.",
          },
        ],
        upaya: [
          {
            judul: "Taman Nasional Bogani Nani",
            desc: "TN Bogani Nani Wartabone menjadi kawasan perlindungan utama anoa di Sulawesi.",
          },
          {
            judul: "Survei Populasi",
            desc: "Riset populasi berkala untuk memantau tren perubahan jumlah anoa.",
          },
          {
            judul: "Edukasi Lokal",
            desc: "Program pendidikan konservasi bagi komunitas yang hidup di sekitar habitat anoa.",
          },
          {
            judul: "Penegakan Hukum",
            desc: "Operasi anti-perburuan di kawasan hutan Sulawesi.",
          },
        ],
      },

      {
        id: "maleo",
        nama: "Maleo",
        latin: "Macrocephalon maleo",
        tag: "Burung Endemik",
        status: "status-en",
        statusTeks: "Terancam",
        img: maleo,
        badgeCls: "sp-badge-en",
        badge: "⚠ Terancam (EN)",
        desc: "Maleo adalah burung endemik Sulawesi yang unik dalam strategi berkembang biaknya. Maleo tidak mengerami telurnya sendiri melainkan mengubur telurnya di tanah yang dipanaskan panas bumi. Satu telur maleo berukuran 5-7 kali lebih besar dari telur ayam.",
        info: [
          { lbl: "Habitat", val: "Hutan Sulawesi" },
          { lbl: "Panjang", val: "55–60 cm" },
          { lbl: "Berat Telur", val: "5–7x telur ayam" },
          { lbl: "Populasi", val: "~4.000–7.000 pasang" },
          { lbl: "Wilayah", val: "Endemik Sulawesi" },
          { lbl: "Diet", val: "Omnivora" },
        ],
        ancaman: [
          {
            judul: "Pencurian Telur",
            desc: "Telur maleo yang besar dan bergizi tinggi banyak dicuri dari lokasi sarang yang diketahui.",
          },
          {
            judul: "Hilangnya Lokasi Pengeraman",
            desc: "Area berpanas bumi yang dibutuhkan maleo semakin terganggu aktivitas manusia.",
          },
        ],
        upaya: [
          {
            judul: "Perlindungan Lokasi Sarang",
            desc: "Tim konservasi menjaga lokasi peneluran 24 jam selama musim bertelur.",
          },
          {
            judul: "Inkubasi Buatan",
            desc: "Telur yang terancam dipindahkan ke inkubator untuk ditetaskan dengan aman.",
          },
          {
            judul: "Restorasi Habitat",
            desc: "Perlindungan dan restorasi kawasan hutan sekitar lokasi peneluran maleo.",
          },
          {
            judul: "Keterlibatan Warga",
            desc: "Masyarakat lokal dilibatkan sebagai penjaga sarang dan mendapat kompensasi.",
          },
        ],
      },
      {
        id: "tarsius",
        nama: "Tarsius Sulawesi",
        latin: "Tarsius tarsier",
        tag: "Primata Terkecil",
        status: "status-vu",
        statusTeks: "Rentan",
        img: tarsius,
        badgeCls: "sp-badge-vu",
        badge: "⚠ Rentan (VU)",
        desc: "Tarsius adalah salah satu primata terkecil dan paling primitif di dunia. Memiliki mata yang sangat besar — masing-masing lebih besar dari otaknya. Aktif di malam hari, dapat melompat hingga 40 kali panjang tubuhnya.",
        info: [
          { lbl: "Habitat", val: "Hutan Sulawesi" },
          { lbl: "Panjang", val: "10–15 cm" },
          { lbl: "Berat", val: "80–165 gram" },
          { lbl: "Populasi", val: "Tidak diketahui pasti" },
          { lbl: "Wilayah", val: "Sulawesi & kepulauan sekitarnya" },
          { lbl: "Diet", val: "Karnivora murni" },
        ],
        ancaman: [
          {
            judul: "Polusi Cahaya",
            desc: "Cahaya buatan di tepi hutan mengganggu siklus aktivitas nokturnal tarsius.",
          },
          {
            judul: "Fragmentasi Hutan",
            desc: "Tarsius membutuhkan pohon besar untuk tidur dan habitat yang terhubung.",
          },
          {
            judul: "Hewan Peliharaan Ilegal",
            desc: "Tarsius yang terlihat lucu sering ditangkap untuk dipelihara, meski tidak bisa bertahan di luar hutan.",
          },
        ],
        upaya: [
          {
            judul: "Zona Tanpa Cahaya",
            desc: "Kawasan sekitar habitat tarsius ditertibkan dari penerangan berlebihan.",
          },
          {
            judul: "Riset Populasi Malam",
            desc: "Survei khusus malam hari menggunakan kamera infrared untuk menghitung populasi.",
          },
          {
            judul: "Koridor Pohon",
            desc: "Penanaman pohon penghubung antara fragmen-fragmen hutan yang terisolasi.",
          },
          {
            judul: "Edukasi Anti-Peliharaan",
            desc: "Kampanye masif bahwa tarsius tidak bisa hidup di luar habitat alaminya.",
          },
        ],
      },
    ],
    flora: [
      {
        id: "eboni",
        nama: "Eboni Sulawesi",
        latin: "Diospyros celebica",
        tag: "Kayu Hitam Endemik",
        emoji: "🪵",
        warna: "#e8e0d8",
        desc: "Eboni Sulawesi menghasilkan kayu dengan corak hitam-cokelat yang indah. Merupakan salah satu kayu paling berharga dan langka di dunia. Eksploitasi berlebihan selama abad ke-20 hampir memusnahkan pohon ini dari alam liar.",
        info: [
          { lbl: "Habitat", val: "Hutan Sulawesi" },
          { lbl: "Tinggi", val: "20–40 meter" },
          { lbl: "Warna Kayu", val: "Hitam-cokelat bercorak" },
          { lbl: "Nilai", val: "Salah satu kayu termahal" },
          { lbl: "Status", val: "Kritis" },
          { lbl: "Usia", val: "Ratusan tahun" },
        ],
        ancaman: [
          {
            judul: "Eksploitasi Berlebihan",
            desc: "Penebangan intensif selama puluhan tahun hampir memusnahkan eboni dari hutan Sulawesi.",
          },
          {
            judul: "Pemalsuan Dokumen",
            desc: "Pembalakan ilegal menggunakan dokumen palsu terus terjadi meski ada pelarangan.",
          },
        ],
        upaya: [
          {
            judul: "Moratorium Penebangan",
            desc: "Pemerintah memberlakukan moratorium penebangan eboni untuk memulihkan populasi.",
          },
          {
            judul: "Program Penanaman",
            desc: "Penanaman eboni di kawasan hutan produksi dengan rotasi panjang puluhan tahun.",
          },
          {
            judul: "Sertifikasi Kayu",
            desc: "Hanya eboni dari sumber legal bersertifikat yang boleh diekspor.",
          },
          {
            judul: "Riset Pertumbuhan",
            desc: "Penelitian cara mempercepat pertumbuhan eboni untuk program budidaya.",
          },
        ],
        gallery: [],
      },
      {
        id: "matoa",
        nama: "Matoa",
        latin: "Pometia pinnata",
        tag: "Pohon Buah Endemik",
        emoji: "🌳",
        warna: "#e8f5e8",
        desc: "Matoa adalah pohon buah endemik Indonesia Timur yang buahnya memiliki cita rasa unik — perpaduan antara rambutan, kelengkeng, dan leci. Pohon besar yang bisa mencapai tinggi 40 meter ini merupakan buah khas Papua dan Sulawesi.",
        info: [
          { lbl: "Habitat", val: "Sulawesi & Papua" },
          { lbl: "Tinggi", val: "hingga 40 meter" },
          { lbl: "Rasa Buah", val: "Rambutan + Kelengkeng" },
          { lbl: "Waktu Panen", val: "Agustus–Oktober" },
          { lbl: "Status", val: "Aman" },
          { lbl: "Kegunaan", val: "Buah Konsumsi & Kayu" },
        ],
        ancaman: [
          {
            judul: "Penebangan Pohon Berbuah",
            desc: "Pohon matoa tua sering ditebang untuk diambil kayunya tanpa mempertimbangkan nilai buahnya.",
          },
          {
            judul: "Kurang Dikenal di Luar Wilayah",
            desc: "Popularitas matoa masih terbatas, sehingga nilai ekonominya belum dimanfaatkan optimal.",
          },
        ],
        upaya: [
          {
            judul: "Budidaya Perkebunan",
            desc: "Pengembangan kebun matoa komersial di Sulawesi dan Papua.",
          },
          {
            judul: "Promosi Pasar",
            desc: "Pemasaran matoa sebagai buah eksotis premium di kota-kota besar Indonesia.",
          },
          {
            judul: "Varietas Unggul",
            desc: "Penelitian dan seleksi varietas matoa berbuah besar dan manis untuk budidaya.",
          },
          {
            judul: "Kemitraan Petani",
            desc: "Pemberdayaan petani lokal untuk mengembangkan kebun matoa secara komersial.",
          },
        ],
        gallery: [],
      },
      {
        id: "bitti",
        nama: "Bitti",
        latin: "Vitex cofassus",
        tag: "Pohon Kayu",
        emoji: "🌲",
        warna: "#f0f4e8",
        desc: "Kayu Bitti adalah kayu berkualitas tinggi endemik Sulawesi yang secara tradisional digunakan sebagai bahan utama pembuatan perahu Pinisi Bugis. UNESCO menetapkan seni pembuatan Pinisi sebagai Warisan Budaya Tak Benda.",
        info: [
          { lbl: "Habitat", val: "Hutan Sulawesi" },
          { lbl: "Tinggi", val: "25–40 meter" },
          { lbl: "Kegunaan Utama", val: "Kerangka Perahu Pinisi" },
          { lbl: "Warisan", val: "UNESCO Intangible Heritage" },
          { lbl: "Kualitas Kayu", val: "Sangat kuat dan tahan laut" },
          { lbl: "Status", val: "Rentan" },
        ],
        ancaman: [
          {
            judul: "Permintaan Kapal",
            desc: "Industri perahu Pinisi yang berkembang meningkatkan tekanan penebangan kayu bitti.",
          },
          {
            judul: "Deforestasi Sulawesi",
            desc: "Hutan Sulawesi yang menjadi habitat bitti terus berkurang akibat konversi lahan.",
          },
        ],
        upaya: [
          {
            judul: "Hutan Rakyat Bitti",
            desc: "Petani di sekitar industri perahu Pinisi didorong menanam bitti sebagai investasi jangka panjang.",
          },
          {
            judul: "Perlindungan Warisan",
            desc: "Status UNESCO untuk Pinisi meningkatkan perhatian pada keberlanjutan pasokan bitti.",
          },
          {
            judul: "Riset Kayu Alternatif",
            desc: "Penelitian kayu alternatif untuk mengurangi ketergantungan industri pada bitti alami.",
          },
          {
            judul: "Regulasi Penebangan",
            desc: "Kuota penebangan bitti yang ketat untuk memastikan regenerasi populasi.",
          },
        ],
        gallery: [],
      },
      {
        id: "aren",
        nama: "Aren",
        latin: "Arenga pinnata",
        tag: "Pohon Palma",
        emoji: "🌴",
        warna: "#fef3e2",
        desc: "Pohon Aren adalah tanaman serbaguna yang seluruh bagiannya dapat dimanfaatkan. Nira aren diolah menjadi gula aren dan tuak. Ijuk akarnya digunakan untuk atap dan tali. Buahnya kolang-kaling adalah bahan minuman dan kue yang populer.",
        info: [
          { lbl: "Habitat", val: "Asia Tenggara termasuk Sulawesi" },
          { lbl: "Tinggi", val: "12–20 meter" },
          { lbl: "Produk", val: "Gula, Ijuk, Kolang-kaling" },
          { lbl: "Masa Produksi", val: "3–4 tahun dari sadap" },
          { lbl: "Nilai", val: "Tinggi — multi-produk" },
          { lbl: "Status", val: "Aman" },
        ],
        ancaman: [
          {
            judul: "Konversi Lahan",
            desc: "Kebun aren tradisional banyak digantikan perkebunan sawit yang lebih menguntungkan jangka pendek.",
          },
          {
            judul: "Penuaan Petani",
            desc: "Penyadapan nira aren membutuhkan keahlian dan fisik prima — semakin sedikit generasi muda yang meneruskan.",
          },
        ],
        upaya: [
          {
            judul: "Pengembangan Gula Semut",
            desc: "Gula aren organik dan gula semut aren dipasarkan sebagai produk premium ekspor.",
          },
          {
            judul: "Peremajaan Kebun Aren",
            desc: "Program peremajaan kebun aren tua dengan varietas unggul berproduksi tinggi.",
          },
          {
            judul: "Koperasi Petani Aren",
            desc: "Pembentukan koperasi untuk memperkuat posisi tawar petani aren terhadap tengkulak.",
          },
          {
            judul: "Pelatihan Pengolahan",
            desc: "Pelatihan teknik pengolahan turunan aren menjadi produk bernilai tinggi.",
          },
        ],
        gallery: [],
      },
    ],
  },

  papua: {
    nama: "Papua",
    label: "Hutan Hujan Terlestari di Indonesia",
    img: papua,
    sub: "Papua menyimpan 70% keanekaragaman hayati Indonesia dalam hutan hujannya yang hampir belum tersentuh.",
    desc: "Papua adalah surga terakhir yang belum terjamah — rumah bagi salah satu hutan hujan tropis terluas dan terlestari di dunia. Diperkirakan ada ribuan spesies yang belum dideskripsikan ilmu pengetahuan. Papua menyimpan 70% keanekaragaman hayati Indonesia.",
    previewFauna: ["Cenderawasih"],
    fakta: [
      { nilai: "421.981 km²", label: "Luas Wilayah" },
      { nilai: "34 Juta Ha", label: "Hutan Lebat" },
      { nilai: "650+ Spesies", label: "Burung" },
      { nilai: "20.000+", label: "Spesies Tumbuhan" },
    ],
    fauna: [
      {
        id: "cenderawasih",
        nama: "Cenderawasih",
        latin: "Paradisaea apoda",
        tag: "Burung Endemik",
        status: "status-lc",
        statusTeks: "Aman",
        img: cenderawasih,
        badgeCls: "sp-badge-lc",
        badge: "✓ Aman (LC)",
        desc: "Cenderawasih adalah burung surga yang menjadi simbol Papua. Jantan memiliki bulu yang sangat indah dan melakukan tarian kawin yang luar biasa untuk menarik betina. Alfred Russel Wallace menyebutnya sebagai burung paling indah di dunia.",
        info: [
          { lbl: "Habitat", val: "Hutan Papua" },
          { lbl: "Panjang", val: "hingga 43 cm" },
          { lbl: "Usia", val: "hingga 30 tahun" },
          { lbl: "Jenis", val: "42 spesies di Papua" },
          { lbl: "Wilayah", val: "Papua & Papua Nugini" },
          { lbl: "Diet", val: "Frugivora" },
        ],
        ancaman: [
          {
            judul: "Perburuan Bulu",
            desc: "Bulu cenderawasih yang indah diburu untuk hiasan dan pakaian adat, meski kini dilarang.",
          },
          {
            judul: "Kehilangan Hutan",
            desc: "Pembukaan hutan untuk perkebunan dan pertambangan mengurangi habitat cenderawasih.",
          },
        ],
        upaya: [
          {
            judul: "Perlindungan Penuh",
            desc: "Cenderawasih dilindungi penuh oleh UU — berburu dan memiliki bulunya adalah pidana.",
          },
          {
            judul: "Wisata Birdwatching",
            desc: "Wisata pengamatan burung yang dikelola komunitas memberi nilai ekonomi pada konservasi.",
          },
          {
            judul: "Perlindungan Hutan Papua",
            desc: "Moratorium pembukaan hutan Papua untuk melindungi habitat cenderawasih.",
          },
          {
            judul: "Edukasi Budaya",
            desc: "Penggunaan gambar cenderawasih dalam simbol resmi mendukung apresiasi publik.",
          },
        ],
        gallery: [
          "https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?w=400&auto=format&fit=crop",
        ],
      },
      {
        id: "kasuari",
        nama: "Kasuari Gelambir Ganda",
        latin: "Casuarius casuarius",
        tag: "Burung Tak Terbang",
        status: "status-lc",
        statusTeks: "Aman",
        img: kasuari,
        badgeCls: "sp-badge-lc",
        badge: "✓ Aman (LC)",
        desc: "Kasuari adalah burung tak terbang terbesar kedua di dunia setelah burung unta. Dianggap sebagai salah satu hewan paling berbahaya di dunia — kaki kasuari yang kuat dengan cakar tengah sepanjang 12 cm mampu membunuh manusia.",
        info: [
          { lbl: "Habitat", val: "Hutan Papua & Queensland" },
          { lbl: "Tinggi", val: "1,5–1,8 meter" },
          { lbl: "Berat", val: "hingga 70 kg" },
          { lbl: "Usia", val: "40–50 tahun" },
          { lbl: "Kecepatan Lari", val: "50 km/jam" },
          { lbl: "Diet", val: "Frugivora" },
        ],
        ancaman: [
          {
            judul: "Tertabrak Kendaraan",
            desc: "Kasuari yang menyeberang jalan sering tertabrak kendaraan di daerah pinggiran hutan.",
          },
          {
            judul: "Perburuan",
            desc: "Diburu untuk konsumsi oleh komunitas lokal — dagingnya dianggap sebagai sumber protein penting.",
          },
        ],
        upaya: [
          {
            judul: "Rambu Peringatan Jalan",
            desc: "Pemasangan rambu peringatan di jalan-jalan yang memotong habitat kasuari.",
          },
          {
            judul: "Perjanjian Adat",
            desc: "Negosiasi dengan pemimpin adat untuk melindungi populasi kasuari di wilayah mereka.",
          },
          {
            judul: "Program Penangkaran",
            desc: "Beberapa kebun binatang memiliki program penangkaran kasuari untuk cadangan genetik.",
          },
          {
            judul: "Monitoring Habitat",
            desc: "Pemantauan kawasan hutan Papua untuk mengidentifikasi titik rawan konflik kasuari-manusia.",
          },
        ],
        gallery: [
          "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?w=400&auto=format&fit=crop",
        ],
      },
      {
        id: "penyubelimbing",
        nama: "Penyu Belimbing",
        latin: "Dermochelys coriacea",
        tag: "Reptil Laut",
        status: "status-vu",
        statusTeks: "Rentan",
        img: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=600&auto=format&fit=crop",
        badgeCls: "sp-badge-vu",
        badge: "⚠ Rentan (VU)",
        desc: "Penyu Belimbing adalah penyu terbesar di dunia. Berbeda dari penyu lain karena tidak memiliki karapas keras melainkan kulit berlapis lemak. Perenang lintas samudra yang menempuh ribuan kilometer dari Papua ke Pantai Barat Amerika untuk mencari makan.",
        info: [
          { lbl: "Habitat", val: "Laut tropis & subtropis" },
          { lbl: "Panjang", val: "1,4–1,8 meter" },
          { lbl: "Berat", val: "300–500 kg" },
          { lbl: "Usia", val: "30–45 tahun" },
          { lbl: "Jelajah", val: "hingga 20.000 km/tahun" },
          { lbl: "Diet", val: "Ubur-ubur" },
        ],
        ancaman: [
          {
            judul: "Bycatch Jaring Nelayan",
            desc: "Ribuan penyu belimbing tenggelam setiap tahun setelah tersangkut jaring nelayan secara tidak sengaja.",
          },
          {
            judul: "Cahaya Pantai",
            desc: "Lampu pantai mengacaukan orientasi tukik yang baru menetas dan menuju laut.",
          },
          {
            judul: "Perubahan Iklim",
            desc: "Pemanas suhu pantai mempengaruhi rasio jenis kelamin dan mengganggu lokasi peneluran.",
          },
        ],
        upaya: [
          {
            judul: "Perlindungan Pantai Peneluran",
            desc: "Pantai-pantai peneluran utama di Papua dijaga 24 jam selama musim peneluran.",
          },
          {
            judul: "Turtle Excluder Device",
            desc: "Nelayan didorong menggunakan perangkat pengecuali penyu pada jaring mereka.",
          },
          {
            judul: "Satelit Tracking",
            desc: "Penyu dilengkapi pemancar satelit untuk mempelajari rute migrasi.",
          },
          {
            judul: "Komunitas Penjaga Penyu",
            desc: "Masyarakat pesisir Papua diberdayakan sebagai penjaga pantai peneluran dengan insentif ekonomi.",
          },
        ],
        gallery: [
          "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&auto=format&fit=crop",
        ],
      },
    ],
    flora: [
      {
        id: "sagu",
        nama: "Pohon Sagu",
        latin: "Metroxylon sagu",
        tag: "Pangan Utama",
        emoji: "🌴",
        warna: "#e8f5e8",
        desc: "Pohon Sagu adalah sumber karbohidrat utama masyarakat Papua sejak ribuan tahun. Satu pohon sagu dapat menghasilkan 150-300 kg tepung sagu dalam proses panen sekali seumur hidup.",
        info: [
          { lbl: "Habitat", val: "Rawa Papua & Maluku" },
          { lbl: "Tinggi", val: "hingga 30 meter" },
          { lbl: "Produksi", val: "150–300 kg tepung/pohon" },
          { lbl: "Siklus Hidup", val: "Dipanen sekali seumur hidup" },
          { lbl: "Kegunaan", val: "Pangan, bangunan, ritual" },
          { lbl: "Status", val: "Aman" },
        ],
        ancaman: [
          {
            judul: "Konversi Rawa",
            desc: "Lahan rawa gambut tempat sagu tumbuh banyak dikonversi untuk perkebunan sawit dan tambak.",
          },
          {
            judul: "Pergeseran Pangan",
            desc: "Generasi muda Papua mulai beralih ke beras, mengancam kelangsungan kebun sagu tradisional.",
          },
        ],
        upaya: [
          {
            judul: "Promosi Pangan Lokal",
            desc: "Kampanye Sagu Pangan Lokal untuk mengembalikan kebanggaan pada makanan tradisional Papua.",
          },
          {
            judul: "Pelestarian Kebun Sagu",
            desc: "Perlindungan kawasan rawa sagu sebagai aset ketahanan pangan masyarakat adat.",
          },
          {
            judul: "Inovasi Produk Sagu",
            desc: "Riset pengembangan tepung sagu menjadi produk bernilai tinggi seperti mie dan kue.",
          },
          {
            judul: "Hak Ulayat Masyarakat Adat",
            desc: "Pengakuan hak adat atas kebun sagu melindungi pengelolaan tradisional dari konversi.",
          },
        ],
        gallery: [],
      },
      {
        id: "anggrekpapua",
        nama: "Anggrek Hitam Papua",
        latin: "Coelogyne pandurata",
        tag: "Anggrek Endemik",
        emoji: "🌸",
        warna: "#f0eaff",
        desc: "Anggrek Hitam Papua adalah salah satu anggrek paling eksotis di dunia. Bunganya berwarna hijau muda dengan bibir bunga berwarna hitam kehijauan bercorak indah. Tumbuh di hutan pegunungan Papua dan Kalimantan pada batang-batang pohon tua.",
        info: [
          { lbl: "Habitat", val: "Hutan Papua & Kalimantan" },
          { lbl: "Ketinggian", val: "0–500 mdpl" },
          { lbl: "Ukuran Bunga", val: "10–12 cm" },
          { lbl: "Musim Mekar", val: "April–Juli" },
          { lbl: "Status", val: "Kritis di Alam Liar" },
          { lbl: "Kegunaan", val: "Tanaman Hias Premium" },
        ],
        ancaman: [
          {
            judul: "Pengambilan dari Alam",
            desc: "Tingginya permintaan sebagai tanaman hias mendorong pengambilan masif dari hutan.",
          },
          {
            judul: "Kehilangan Pohon Inang",
            desc: "Penebangan pohon-pohon tua menghilangkan substrat tumbuh anggrek hitam.",
          },
        ],
        upaya: [
          {
            judul: "CITES Appendix I",
            desc: "Perlindungan CITES tingkat tertinggi melarang perdagangan internasional tanaman alam liar.",
          },
          {
            judul: "Budidaya Kultur Jaringan",
            desc: "Teknologi kultur jaringan memungkinkan perbanyakan massal secara legal.",
          },
          {
            judul: "Konservasi Ex-Situ",
            desc: "Kebun Raya dan lembaga penelitian menjaga koleksi anggrek hitam sebagai cadangan genetik.",
          },
          {
            judul: "Sertifikasi Budidaya",
            desc: "Label budidaya legal pada anggrek hitam untuk membedakannya dari hasil curian hutan.",
          },
        ],
        gallery: [],
      },
      {
        id: "merbau",
        nama: "Kayu Merbau",
        latin: "Intsia bijuga",
        tag: "Kayu Keras Endemik",
        emoji: "🪵",
        warna: "#fef3e2",
        desc: "Kayu Merbau adalah salah satu kayu terkeras dan paling tahan lama di dunia. Warnanya cokelat kemerahan dengan serat indah, sangat populer untuk lantai parket dan furnitur berkualitas tinggi. Papua adalah penghasil merbau terbesar namun eksploitasi berlebihan mengancam kelestariannya.",
        info: [
          { lbl: "Habitat", val: "Papua & Maluku" },
          { lbl: "Tinggi", val: "hingga 50 meter" },
          { lbl: "Kepadatan", val: "800–900 kg/m³" },
          { lbl: "Kegunaan", val: "Lantai parket, Konstruksi" },
          { lbl: "Pasar Utama", val: "Cina & Eropa" },
          { lbl: "Status", val: "Rentan" },
        ],
        ancaman: [
          {
            judul: "Pembalakan Masif",
            desc: "Ekspor merbau ke Cina mencapai jutaan meter kubik per tahun — jauh melebihi kemampuan regenerasi.",
          },
          {
            judul: "Korupsi Perizinan",
            desc: "Banyak pembalakan merbau menggunakan dokumen izin palsu atau izin yang diperoleh secara korup.",
          },
        ],
        upaya: [
          {
            judul: "Pembatasan Ekspor",
            desc: "Pemerintah menerapkan kuota ketat dan larangan ekspor merbau mentah.",
          },
          {
            judul: "Budidaya Jangka Panjang",
            desc: "Program penanaman merbau dengan rotasi 80-100 tahun di hutan produksi lestari.",
          },
          {
            judul: "Sistem Lacak Kayu SVLK",
            desc: "SVLK untuk melacak asal usul setiap batang merbau.",
          },
          {
            judul: "Hak Adat Orang Asli Papua",
            desc: "Pengakuan hak OAP atas hutan merbau untuk mengendalikan eksploitasi dari dalam.",
          },
        ],
        gallery: [],
      },
      {
        id: "buahmerah",
        nama: "Buah Merah",
        latin: "Pandanus conoideus",
        tag: "Tanaman Obat",
        emoji: "🔴",
        warna: "#fde8e8",
        desc: "Buah Merah adalah tanaman endemik Papua yang buahnya berbentuk seperti tongkat berwarna merah. Kaya beta-karoten, antioksidan, dan asam lemak tak jenuh. Secara tradisional digunakan masyarakat adat Papua sebagai sumber gizi dan obat berbagai penyakit.",
        info: [
          { lbl: "Habitat", val: "Dataran Tinggi Papua" },
          { lbl: "Panjang Buah", val: "55–100 cm" },
          { lbl: "Kandungan", val: "Beta-karoten, Tokoferol" },
          { lbl: "Tradisi", val: "Obat & pangan Papua" },
          { lbl: "Wilayah", val: "Endemik Papua" },
          { lbl: "Status", val: "Aman" },
        ],
        ancaman: [
          {
            judul: "Konversi Lahan",
            desc: "Lahan dataran tinggi Papua tempat buah merah tumbuh semakin tergantikan oleh pertanian modern.",
          },
          {
            judul: "Eksploitasi Berlebihan",
            desc: "Popularitas buah merah sebagai suplemen mendorong pengambilan berlebihan dari alam liar.",
          },
        ],
        upaya: [
          {
            judul: "Budidaya Petani Papua",
            desc: "Program budi daya buah merah oleh petani lokal Papua untuk memenuhi permintaan pasar.",
          },
          {
            judul: "Riset Kandungan Bioaktif",
            desc: "Penelitian ilmiah mendalam tentang senyawa aktif buah merah untuk pengembangan produk kesehatan.",
          },
          {
            judul: "Produk Olahan Bernilai Tinggi",
            desc: "Pengembangan minyak, kapsul, dan produk olahan buah merah dengan nilai jual lebih tinggi.",
          },
          {
            judul: "Hak Kekayaan Intelektual",
            desc: "Perlindungan HKI atas pengetahuan tradisional Papua tentang penggunaan buah merah.",
          },
        ],
        gallery: [],
      },
    ],
  },
};

export default pulauData;
