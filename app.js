/**
 * LAST RIDE LUXURY - SCRIPT APLIKASI UTAMA (EDISI INDONESIA)
 * Mengelola katalog peti nyeleneh, pencarian & filter, soundboard akhirat (Web Audio API),
 * kanvas mercon kilau Barbie, kalkulator tukar tambah barang fana, generator tulisan nisan,
 * kuis jodoh peti, kalkulator cicilan 15.000/bln, dan aksesibilitas modal.
 * Standar anti-slop: Tanpa em dash, interaksi nyata, fokus keyboard terjaga.
 */

// Data Koleksi Peti dari folder cof/Picture
const CASKET_INVENTORY = [
  {
    id: "barbie",
    title: "Paket Barbie Edisi St. Peter",
    category: "camp",
    categoryLabel: "Glamour & Centil",
    tagline: "Ayo Barbie, kita party di alam baka selamanya!",
    image: "cof/Picture/Limited%20edtion.jpeg",
    price: "15.000 / bln",
    rawPrice: 540000,
    shortDesc: "Paket terbatas resmi St. Peter Funeral Services. Rangka peti bertabur 8.500 kristal pink berkilau, logo Barbie resmi, karangan bunga boneka, guci abu mawar keramik, dan gaun malam putri duyung.",
    dimensions: "210cm x 75cm x 65cm",
    lining: "Sutra Pink Berlian Jahitan Timbul",
    aerodynamics: "Indeks Kilau Kristal: 9.8 (Bikin silau penggali kubur)",
    perks: "Pajangan boneka Barbie bergaun, lilin mawar kembar, garansi kilau abadi"
  },
  {
    id: "jet",
    title: "Peti Pesawat Jet KLM Langit Ketujuh",
    category: "aviation",
    categoryLabel: "Pesawat & Kecepatan",
    tagline: "Penerbangan kelas bisnis langsung ke surga tanpa transit.",
    image: "cof/Picture/WhatsApp%20Image%202026-11-27%20at%2016.21.18.jpeg",
    price: "20.000 / bln",
    rawPrice: 720000,
    shortDesc: "Peti berbentuk badan pesawat trijet bermesin ganda berbalut warna biru khas maskapai KLM, sayap aerodinamis, roda pendaratan, dan kabin penumpang berlapis sutra pink empuk.",
    dimensions: "285cm x 160cm (bentang sayap) x 80cm",
    lining: "Sutra Kerut Mewah Kelas Satu",
    aerodynamics: "Kecepatan jelajah Mach 0.85 menuju pintu surga",
    perks: "Bebas biaya bagasi dosa, dijamin dapat kursi dekat jendela"
  },
  {
    id: "fish",
    title: "Peti Ikan Mas Gurame Abadi",
    category: "fauna",
    categoryLabel: "Fauna & Akuatik",
    tagline: "Tidur bersama ikan dalam karya seni pahat Ghana paling ikonik.",
    image: "cof/Picture/WhatsApp%20Image%202026-11-27%20at%2016.22.14.jpeg",
    price: "10.500 / bln",
    rawPrice: 380000,
    shortDesc: "Peti kayu ukir bentuk ikan mas gurame kuning khas Ghana dengan pintu bukaan sirip punggung atas, interior beludru satin merah darah, dan tatakan kayu pajangan.",
    dimensions: "240cm x 70cm x 85cm",
    lining: "Satin Merah Darah Kerajaan",
    aerodynamics: "Kedap air hidrodinamis (Dijamin bikin bingung ahli biologi laut)",
    perks: "Pintu engsel sirip atas, lapisan pernis kayu tahan cuaca"
  },
  {
    id: "goth",
    title: "Ransel Peti Taktis Sekte 666",
    category: "subversive",
    categoryLabel: "Liar & Nyeleneh",
    tagline: "Khusus untuk anak emo penguasa kegelapan yang naik KRL.",
    image: "cof/Picture/WhatsApp%20Image%202026-11-27%20at%2016.22.46.jpeg",
    price: "5.200 / bln",
    rawPrice: 190000,
    shortDesc: "Peti ransel punggung taktis berbahan kulit sintetis hitam pekat, jahitan benang merah kontras, medali bintang pentagram timbul, dan nomor keramat 666.",
    dimensions: "60cm x 35cm x 22cm (Bisa digendong harian)",
    lining: "Bantalan Beludru Ergonomis dengan Slot Laptop Ganda",
    aerodynamics: "Profil ramping pas buat desak-desakan di gerbong kereta",
    perks: "Ritsleting industri krom tebal, desain bikin bingung satpam X-Ray"
  },
  {
    id: "lizard",
    title: "Peti Kadal Purba Leher Rumbai",
    category: "fauna",
    categoryLabel: "Fauna & Akuatik",
    tagline: "Bikin jantungan malaikat maut dengan leher rumbai mengembang 2,7 meter.",
    image: "cof/Picture/WhatsApp%20Image%202026-11-27%20at%2016.24.21.jpeg",
    price: "18.000 / bln",
    rawPrice: 650000,
    shortDesc: "Ukiran reptil prasejarah sepanjang 2,7 meter dengan mulut menganga, sisik bertekstur alami, tirai sutra emas matahari, dan baskom rebahan busa merah empuk.",
    dimensions: "270cm x 110cm x 90cm",
    lining: "Sutra Emas Matahari & Bantalan Beludru Merah",
    aerodynamics: "Leher rumbai pertahanan intimidasi akhirat",
    perks: "Kaki cakar penopang kokoh, dijamin bikin kaget penggali kubur"
  },
  {
    id: "leopard",
    title: "Peti Macan Tutul Lampu Neon Dugem",
    category: "camp",
    categoryLabel: "Glamour & Centil",
    tagline: "Bukan istirahat tenang, ini waktunya istirahat party bergengsi.",
    image: "cof/Picture/WhatsApp%20Image%202026-11-27%20at%2016.24.30.jpeg",
    price: "13.600 / bln",
    rawPrice: 490000,
    shortDesc: "Peti dibalut bulu macan tutul / cheetah berkelas, dilengkapi lampu neon kolong bawah 360 derajat dan pegangan batang akrilik kristal bening ala bos kasino.",
    dimensions: "215cm x 75cm x 60cm",
    lining: "Mikrofiber Quilted Warna Sampanye Lembut",
    aerodynamics: "Lampu neon kolong 12V menyala terang di dalam liang",
    perks: "Pegangan akrilik kristal mewah, bulu halus gampang dilap"
  },
  {
    id: "coke",
    title: "Peti Botol Kaca Coca-Cola Jadul",
    category: "subversive",
    categoryLabel: "Liar & Nyeleneh",
    tagline: "Buka kesegaran abadi. 0 kalori, dingin segar selamanya.",
    image: "cof/Picture/WhatsApp%20Image%202026-11-27%20at%2016.26.43.jpeg",
    price: "9.500 / bln",
    rawPrice: 340000,
    shortDesc: "Replika raksasa botol kaca Coca-Cola 2,5 meter dengan pintu samping engsel ayun, alur kaca timbul klasik, dan sandaran kepala tutup botol mahkota.",
    dimensions: "250cm x 85cm (Keliling lingkaran)",
    lining: "Rak Kayu Internal dengan Busa Merah Khas Minuman Segar",
    aerodynamics: "Tutup botol mahkota kedap udara",
    perks: "Grafis spanduk merah legendaris, nostalgia minuman abadi"
  },
  {
    id: "car",
    title: "Peti Mobil Sedan Ditimbun Beko",
    category: "aviation",
    categoryLabel: "Pesawat & Kecepatan",
    tagline: "Gak usah beli kotak kayu. Langsung kubur mobil sedan perak Anda.",
    image: "cof/Picture/WhatsApp%20Image%202026-11-27%20at%2016.27.23.jpeg",
    price: "7.800 / bln",
    rawPrice: 280000,
    shortDesc: "Layanan derek excavator CAT 320 langsung ke bunker liang lahat bawah tanah. Mobil sedan 4 pintu lengkap dengan plat nomor resmi. Hemat biaya parkir selamanya.",
    dimensions: "380cm x 165cm x 145cm",
    lining: "Jok Mobil Reclining Asli Pabrikan",
    aerodynamics: "Power steering, radio FM disetel lagu tembang kenangan 24 jam",
    perks: "Dua cup holder depan, laci dashboard, AC dingin semilir"
  },
  {
    id: "testdrive-vessel",
    title: "Peti Minimalis Uji Coba Bersertifikat",
    category: "subversive",
    categoryLabel: "Liar & Nyeleneh",
    tagline: "Diuji langsung di lapangan oleh teknisi berseragam rompi oranye.",
    image: "cof/Picture/WhatsApp%20Image%202026-11-27%20at%2016.29.39.jpeg",
    price: "6.500 / bln",
    rawPrice: 230000,
    shortDesc: "Model kotak kayu putih terbuka yang diuji coba langsung oleh spesialis ergonomi kami di atas bak truk di depan warga. Penopang pinggang teruji klinis.",
    dimensions: "205cm x 70cm x 55cm",
    lining: "Kayu Lapis Alami dan Kain Linen Bersih",
    aerodynamics: "Dek atas terbuka untuk ventilasi udara maksimal",
    perks: "Sertifikat lolos uji rompi oranye Dishub, bebas jamur"
  }
];

// State
let currentFilter = "all";
let currentSearch = "";
let audioCtx = null;

// DOM Elements
const casketGrid = document.getElementById("casketGrid");
const casketSearch = document.getElementById("casketSearch");
const filterBtns = document.querySelectorAll(".filter-btn");
const emptyCatalogState = document.getElementById("emptyCatalogState");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const catalogStatus = document.getElementById("catalogStatus");
const themeSelect = document.getElementById("themeSelect");

// Sparkle Elements
const sparkleBlastBtn = document.getElementById("sparkleBlastBtn");
const heroSparkleBtn = document.getElementById("heroSparkleBtn");
const barbieSparkleAudioBtn = document.getElementById("barbieSparkleAudioBtn");
const sparkleCanvas = document.getElementById("sparkleCanvas");
let sparkleParticles = [];
let sparkleAnimId = null;

// Modal Elements
const casketModal = document.getElementById("casketModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalCloseSecondaryBtn = document.getElementById("modalCloseSecondaryBtn");
const modalCasketImg = document.getElementById("modalCasketImg");
const modalCasketTitle = document.getElementById("modalCasketTitle");
const modalCategory = document.getElementById("modalCategory");
const modalPrice = document.getElementById("modalPrice");
const modalDescription = document.getElementById("modalDescription");
const specDimensions = document.getElementById("specDimensions");
const specLining = document.getElementById("specLining");
const specAero = document.getElementById("specAero");
const specPerks = document.getElementById("specPerks");
const modalCasketCaption = document.getElementById("modalCasketCaption");
const modalBookBtn = document.getElementById("modalBookBtn");
let lastFocusedElement = null;

// Soundboard Elements
const soundCards = document.querySelectorAll(".sound-card");

// Trade-In Elements
const tradeItem = document.getElementById("tradeItem");
const tradeCondition = document.getElementById("tradeCondition");
const targetVessel = document.getElementById("targetVessel");
const appraiseBtn = document.getElementById("appraiseBtn");
const tradeInResult = document.getElementById("tradeInResult");
const appraisalTitle = document.getElementById("appraisalTitle");
const appraisalText = document.getElementById("appraisalText");
const appraisalCode = document.getElementById("appraisalCode");

// Epitaph Generator Elements
const epitaphName = document.getElementById("epitaphName");
const epitaphStyle = document.getElementById("epitaphStyle");
const generateEpitaphBtn = document.getElementById("generateEpitaphBtn");
const tombstonesGrid = document.getElementById("tombstonesGrid");

// Quiz Elements
const quizContainer = document.getElementById("quizContainer");
const quizSteps = document.querySelectorAll(".quiz-step");
const quizResultView = document.getElementById("quizResultView");
const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");
const resultCardPreview = document.getElementById("resultCardPreview");
const retakeQuizBtn = document.getElementById("retakeQuizBtn");
const viewMatchedCasketBtn = document.getElementById("viewMatchedCasketBtn");
const calculateQuizBtn = document.getElementById("calculateQuizBtn");
let matchedCasketId = "barbie";

// Calculator Elements
const calcVessel = document.getElementById("calcVessel");
const calcMonths = document.getElementById("calcMonths");
const calcMonthsValue = document.getElementById("calcMonthsValue");
const addonCheckboxes = document.querySelectorAll(".addon-checkbox");
const calcMonthlyResult = document.getElementById("calcMonthlyResult");
const summaryBasePrice = document.getElementById("summaryBasePrice");
const summaryAddonsPrice = document.getElementById("summaryAddonsPrice");
const summaryTerm = document.getElementById("summaryTerm");
const summaryTotalPrice = document.getElementById("summaryTotalPrice");
const lockTermsBtn = document.getElementById("lockTermsBtn");

// Test Drive Form Elements
const testDriveForm = document.getElementById("testDriveForm");
const formSuccessToast = document.getElementById("formSuccessToast");
const toastMessage = document.getElementById("toastMessage");

/**
 * Inisialisasi Web Audio Context pada interaksi pengguna
 */
function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Generator Efek Suara Synthesizer
 */
const SoundEffects = {
  klm() {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const playTone = (freq, time, dur) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.12, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + dur);
    };
    playTone(659.25, now, 0.6);        // E5
    playTone(523.25, now + 0.35, 1.0);  // C5
  },

  sparkle() {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
    notes.forEach((freq, idx) => {
      const time = now + (idx * 0.08);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.08, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + 0.4);
    });
  },

  fish() {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    for (let i = 0; i < 4; i++) {
      const time = now + (i * 0.12);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      const startFreq = 220 + (i * 60);
      osc.frequency.setValueAtTime(startFreq, time);
      osc.frequency.exponentialRampToValueAtTime(startFreq * 2.5, time + 0.09);
      gain.gain.setValueAtTime(0.15, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + 0.1);
    }
  },

  excavator() {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    for (let i = 0; i < 3; i++) {
      const time = now + (i * 0.35);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(950, time);
      gain.gain.setValueAtTime(0.06, time);
      gain.gain.setValueAtTime(0.06, time + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + 0.22);
    }
  },

  leopard() {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.8);
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.9);
  },

  flatline() {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const beep = (time) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, time);
      gain.gain.setValueAtTime(0.1, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + 0.12);
    };
    beep(now);
    beep(now + 0.4);

    const chordTime = now + 0.8;
    const chordNotes = [220, 261.63, 329.63]; // A minor
    chordNotes.forEach(freq => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, chordTime);
      gain.gain.setValueAtTime(0.04, chordTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, chordTime + 1.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(chordTime);
      osc.stop(chordTime + 1.4);
    });
  }
};

/**
 * Sistem Partikel Kerlap-Kerlip Barbie di Kanvas
 */
function initSparkleCanvas() {
  if (!sparkleCanvas) return;
  sparkleCanvas.width = window.innerWidth;
  sparkleCanvas.height = window.innerHeight;

  window.addEventListener("resize", () => {
    sparkleCanvas.width = window.innerWidth;
    sparkleCanvas.height = window.innerHeight;
  });
}

function triggerSparkleBlast() {
  if (!sparkleCanvas) return;
  const ctx = sparkleCanvas.getContext("2d");
  const width = sparkleCanvas.width;
  const height = sparkleCanvas.height;

  try { SoundEffects.sparkle(); } catch (_) {}

  const colors = ["#ec4899", "#f43f5e", "#fbbf24", "#ffffff", "#f472b6", "#a855f7"];
  const count = 90;

  for (let i = 0; i < count; i++) {
    sparkleParticles.push({
      x: width / 2 + (Math.random() - 0.5) * 200,
      y: height / 3 + (Math.random() - 0.5) * 150,
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 0.5) * 16 - 3,
      size: Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      decay: Math.random() * 0.02 + 0.012,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.2
    });
  }

  if (!sparkleAnimId) {
    animateSparkles(ctx, width, height);
  }
}

function animateSparkles(ctx, width, height) {
  ctx.clearRect(0, 0, width, height);

  for (let i = sparkleParticles.length - 1; i >= 0; i--) {
    const p = sparkleParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.25;
    p.alpha -= p.decay;
    p.rotation += p.vRot;

    if (p.alpha <= 0) {
      sparkleParticles.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;

    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.lineTo(p.size * 0.25, -p.size * 0.25);
    ctx.lineTo(p.size, 0);
    ctx.lineTo(p.size * 0.25, p.size * 0.25);
    ctx.lineTo(0, p.size);
    ctx.lineTo(-p.size * 0.25, p.size * 0.25);
    ctx.lineTo(-p.size, 0);
    ctx.lineTo(-p.size * 0.25, -p.size * 0.25);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  if (sparkleParticles.length > 0) {
    sparkleAnimId = requestAnimationFrame(() => animateSparkles(ctx, width, height));
  } else {
    sparkleAnimId = null;
    ctx.clearRect(0, 0, width, height);
  }
}

/**
 * Render Kartu Koleksi Peti
 */
function renderCatalog() {
  const query = currentSearch.trim().toLowerCase();

  const filtered = CASKET_INVENTORY.filter(item => {
    const matchesFilter = currentFilter === "all" || item.category === currentFilter;
    const matchesSearch = query === "" || 
      item.title.toLowerCase().includes(query) || 
      item.shortDesc.toLowerCase().includes(query) ||
      item.tagline.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });

  if (filtered.length === 0) {
    casketGrid.innerHTML = "";
    emptyCatalogState.classList.remove("hidden");
    catalogStatus.textContent = "Tidak ada peti yang cocok dengan pencarian Anda.";
    return;
  }

  emptyCatalogState.classList.add("hidden");
  catalogStatus.textContent = `Menampilkan ${filtered.length} armada peti`;

  casketGrid.innerHTML = filtered.map(item => `
    <article class="casket-card" data-id="${item.id}">
      <div class="card-media">
        <span class="card-category-badge">${item.categoryLabel}</span>
        <img 
          src="${item.image}" 
          alt="${item.title}: ${item.tagline}" 
          class="card-img" 
          width="400" 
          height="240" 
          loading="lazy"
        >
      </div>
      <div class="card-body">
        <div class="card-header-line">
          <h3 class="card-title">${item.title}</h3>
          <span class="card-price">${item.price}</span>
        </div>
        <p class="card-tagline">${item.tagline}</p>
        <p class="card-description">${item.shortDesc}</p>
        <div class="card-footer">
          <button type="button" class="btn btn-secondary btn-block inspect-btn" data-id="${item.id}">
            Bongkar Cetak Biru
          </button>
        </div>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".inspect-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      openCasketModal(btn.getAttribute("data-id"));
    });
  });
}

/**
 * Buka Modal Detail Spesifikasi Peti
 */
function openCasketModal(casketId) {
  const item = CASKET_INVENTORY.find(c => c.id === casketId);
  if (!item) return;

  lastFocusedElement = document.activeElement;

  modalCasketImg.src = item.image;
  modalCasketImg.alt = item.title;
  modalCasketCaption.textContent = item.tagline;
  modalCasketTitle.textContent = item.title;
  modalCategory.textContent = item.categoryLabel;
  modalPrice.textContent = item.price;
  modalDescription.textContent = item.shortDesc;
  specDimensions.textContent = item.dimensions;
  specLining.textContent = item.lining;
  specAero.textContent = item.aerodynamics;
  specPerks.textContent = item.perks;

  modalBookBtn.setAttribute("data-id", item.id);

  if (item.id === "barbie") {
    triggerSparkleBlast();
  }

  casketModal.showModal();
  closeModalBtn.focus();
}

/**
 * Tutup Modal
 */
function closeCasketModal() {
  if (casketModal.open) {
    casketModal.close();
    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }
}

/**
 * Generator Batu Nisan Kocak
 */
const EPITAPH_TEMPLATES = {
  barbie: [
    "Mati sesuai gaya hidup: wajib bertabur 8.500 kristal pink dan pantang kucel.",
    "Jangan diganggu. Sedang touch-up lip gloss sebelum masuk pintu surga.",
    "Tolong jangan ketuk kaca pink: Saya lagi bobo cantik bareng boneka Barbie."
  ],
  practical: [
    "Akhirnya dapat parkir gratis selamanya. Gak ada tukang parkir liar di dalam tanah.",
    "Kan udah kubilang dari dulu: kubur sekalian mobil Hondanya.",
    "Gak usah tabur bunga, tolong isiin air wiper mobil saya aja."
  ],
  marine: [
    "45 tahun hobi mancing di empang. Sekarang gantian saya yang dipancing ikan.",
    "Jangan menangis: sirip punggung ikan ini tahan bocor dan anti rembes.",
    "Tidur nyenyak bersama ikan mas gurame raksasa."
  ],
  goth: [
    "Gendong ransel peti mati ini di KRL, penumpangnya langsung pada minggir semua.",
    "Dijahit benang merah darah: jangan bangunkan saya sebelum kiamat.",
    "Rebahan tenang di dalam 666 paku heksagonal kedap suara."
  ]
};

function generateEpitaphs() {
  const rawName = epitaphName.value.trim() || "Gusti";
  const style = epitaphStyle.value || "barbie";
  const templates = EPITAPH_TEMPLATES[style] || EPITAPH_TEMPLATES.barbie;

  tombstonesGrid.innerHTML = templates.map((text) => `
    <div class="tombstone-card">
      <div class="tombstone-head">R. I. P.</div>
      <h3 class="tombstone-name">${rawName}</h3>
      <span class="tombstone-years">1990 - 2026</span>
      <p class="tombstone-quote">"${text}"</p>
      <button type="button" class="tombstone-copy-btn" data-quote="${encodeURIComponent(text)}">
        Salin Pesan Nisan
      </button>
    </div>
  `).join("");

  document.querySelectorAll(".tombstone-copy-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const q = decodeURIComponent(btn.getAttribute("data-quote"));
      navigator.clipboard.writeText(`"${q}" - ${rawName}`).then(() => {
        const orig = btn.textContent;
        btn.textContent = "Tersalin ke Clipboard!";
        setTimeout(() => { btn.textContent = orig; }, 1800);
      });
    });
  });

  try { SoundEffects.flatline(); } catch (_) {}
}

/**
 * Kalkulator Tukar Tambah Barang Fana
 */
function calculateTradeIn() {
  const baseValue = parseFloat(tradeItem.value) || 0;
  const mult = parseFloat(tradeCondition.value) || 1.0;
  const target = targetVessel.value;

  const tradeCredit = Math.round(baseValue * mult);
  const itemText = tradeItem.options[tradeItem.selectedIndex].text;
  const vesselText = targetVessel.options[targetVessel.selectedIndex].text;

  appraisalTitle.textContent = `Diskon Rp ${tradeCredit.toLocaleString('id-ID')} Disetujui!`;
  appraisalText.textContent = `Penilai barang rongsokan fana kami telah menaksir "${itemText}". Setelah Anda menyerahkan barang ini, potongan saldo sebesar Rp ${tradeCredit.toLocaleString('id-ID')} langsung dipotong dari biaya pelunasan "${vesselText}".`;
  appraisalCode.textContent = `KODE DISKON: TUKAR-${target.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

  tradeInResult.classList.remove("hidden");
  try { SoundEffects.leopard(); } catch (_) {}
}

/**
 * Logika Kuis Jodoh Peti
 */
function setupQuiz() {
  quizSteps.forEach(step => {
    const radios = step.querySelectorAll('input[type="radio"]');
    const nextBtn = step.querySelector(".next-step-btn");
    const prevBtn = step.querySelector(".prev-step-btn");

    radios.forEach(radio => {
      radio.addEventListener("change", () => {
        if (nextBtn) nextBtn.disabled = false;
        if (calculateQuizBtn && step.getAttribute("data-step") === "3") {
          calculateQuizBtn.disabled = false;
        }
      });
    });

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const currentStepNum = parseInt(step.getAttribute("data-step"), 10);
        const nextStep = document.querySelector(`.quiz-step[data-step="${currentStepNum + 1}"]`);
        if (nextStep) {
          step.classList.remove("active");
          nextStep.classList.add("active");
          try { SoundEffects.klm(); } catch (_) {}
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const currentStepNum = parseInt(step.getAttribute("data-step"), 10);
        const prevStep = document.querySelector(`.quiz-step[data-step="${currentStepNum - 1}"]`);
        if (prevStep) {
          step.classList.remove("active");
          prevStep.classList.add("active");
        }
      });
    }
  });

  if (calculateQuizBtn) {
    calculateQuizBtn.addEventListener("click", () => {
      const q1 = document.querySelector('input[name="q1"]:checked')?.value || "barbie";
      const q2 = document.querySelector('input[name="q2"]:checked')?.value || "leopard";

      if (q1 === "barbie") {
        matchedCasketId = "barbie";
      } else if (q1 === "jet") {
        matchedCasketId = "jet";
      } else if (q1 === "fish") {
        matchedCasketId = "fish";
      } else if (q1 === "car") {
        matchedCasketId = "car";
      } else if (q2 === "lizard") {
        matchedCasketId = "lizard";
      } else if (q2 === "leopard") {
        matchedCasketId = "leopard";
      } else if (q2 === "coke") {
        matchedCasketId = "coke";
      } else {
        matchedCasketId = "goth";
      }

      const casket = CASKET_INVENTORY.find(c => c.id === matchedCasketId);

      resultTitle.textContent = casket.title;
      resultText.textContent = `Berdasarkan selera Anda yang unik untuk "${casket.tagline}", peti ini dijamin bikin arwah Anda masuk alam baka dengan gengsi dan kemewahan tak tertandingi!`;

      resultCardPreview.innerHTML = `
        <img src="${casket.image}" alt="${casket.title}" class="result-preview-img" width="200" height="160">
        <div class="result-preview-info">
          <h4>${casket.title}</h4>
          <p>${casket.shortDesc}</p>
          <span style="font-weight:700; color:var(--accent); display:block; margin-top:8px;">Estimasi Cicilan: ${casket.price}</span>
        </div>
      `;

      quizSteps.forEach(s => s.classList.remove("active"));
      quizResultView.classList.remove("hidden");

      if (matchedCasketId === "barbie") {
        triggerSparkleBlast();
      } else {
        try { SoundEffects.sparkle(); } catch (_) {}
      }
    });
  }

  if (retakeQuizBtn) {
    retakeQuizBtn.addEventListener("click", () => {
      quizResultView.classList.add("hidden");
      document.querySelectorAll('.quiz-card input[type="radio"]').forEach(r => r.checked = false);
      document.querySelectorAll(".next-step-btn").forEach(b => b.disabled = true);
      if (calculateQuizBtn) calculateQuizBtn.disabled = true;

      const firstStep = document.querySelector('.quiz-step[data-step="1"]');
      if (firstStep) firstStep.classList.add("active");
    });
  }

  if (viewMatchedCasketBtn) {
    viewMatchedCasketBtn.addEventListener("click", () => {
      openCasketModal(matchedCasketId);
    });
  }
}

/**
 * Logika Kalkulator Cicilan
 */
function updateFinancingCalculator() {
  const basePrice = parseInt(calcVessel.value, 10) || 540000;
  const months = parseInt(calcMonths.value, 10) || 36;
  
  calcMonthsValue.textContent = `${months} Bulan`;
  summaryTerm.textContent = `${months} Bulan`;

  let addonsTotal = 0;
  addonCheckboxes.forEach(cb => {
    if (cb.checked) {
      addonsTotal += parseInt(cb.value, 10);
    }
  });

  const grandTotal = basePrice + addonsTotal;
  const monthly = Math.round(grandTotal / months);

  summaryBasePrice.textContent = basePrice.toLocaleString('id-ID');
  summaryAddonsPrice.textContent = addonsTotal.toLocaleString('id-ID');
  summaryTotalPrice.textContent = grandTotal.toLocaleString('id-ID');
  calcMonthlyResult.textContent = monthly.toLocaleString('id-ID');
}

/**
 * Inisialisasi Event Listener
 */
document.addEventListener("DOMContentLoaded", () => {
  initSparkleCanvas();
  renderCatalog();
  generateEpitaphs();

  let searchTimeout;
  casketSearch.addEventListener("input", (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      currentSearch = e.target.value;
      renderCatalog();
    }, 150);
  });

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-filter");
      renderCatalog();
    });
  });

  resetFiltersBtn.addEventListener("click", () => {
    currentFilter = "all";
    currentSearch = "";
    casketSearch.value = "";
    filterBtns.forEach(b => b.classList.toggle("active", b.getAttribute("data-filter") === "all"));
    renderCatalog();
  });

  sparkleBlastBtn.addEventListener("click", triggerSparkleBlast);
  if (heroSparkleBtn) heroSparkleBtn.addEventListener("click", triggerSparkleBlast);
  if (barbieSparkleAudioBtn) barbieSparkleAudioBtn.addEventListener("click", triggerSparkleBlast);

  soundCards.forEach(card => {
    card.addEventListener("click", () => {
      const sound = card.getAttribute("data-sound");
      if (SoundEffects[sound]) {
        SoundEffects[sound]();
      }
    });
  });

  if (generateEpitaphBtn) {
    generateEpitaphBtn.addEventListener("click", generateEpitaphs);
  }

  if (appraiseBtn) {
    appraiseBtn.addEventListener("click", calculateTradeIn);
  }

  themeSelect.addEventListener("change", (e) => {
    const selected = e.target.value;
    document.body.setAttribute("data-theme", selected);
    try {
      localStorage.setItem("lastRideTheme", selected);
    } catch (_) {}
    if (selected === "barbie") {
      triggerSparkleBlast();
    }
  });

  try {
    const savedTheme = localStorage.getItem("lastRideTheme");
    if (savedTheme) {
      document.body.setAttribute("data-theme", savedTheme);
      themeSelect.value = savedTheme;
    }
  } catch (_) {}

  closeModalBtn.addEventListener("click", closeCasketModal);
  modalCloseSecondaryBtn.addEventListener("click", closeCasketModal);
  casketModal.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeCasketModal();
  });

  casketModal.addEventListener("click", (e) => {
    const rect = casketModal.getBoundingClientRect();
    const isInDialog = (
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width
    );
    if (!isInDialog) {
      closeCasketModal();
    }
  });

  modalBookBtn.addEventListener("click", () => {
    const id = modalBookBtn.getAttribute("data-id");
    closeCasketModal();
    const tdSelect = document.getElementById("tdModel");
    if (tdSelect) {
      tdSelect.value = id;
    }
    const testDriveSection = document.getElementById("testdrive");
    if (testDriveSection) {
      testDriveSection.scrollIntoView({ behavior: "smooth" });
    }
  });

  document.querySelectorAll('[data-action="open-modal"]').forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      openCasketModal(id);
    });
  });

  setupQuiz();

  calcVessel.addEventListener("change", updateFinancingCalculator);
  calcMonths.addEventListener("input", updateFinancingCalculator);
  addonCheckboxes.forEach(cb => cb.addEventListener("change", updateFinancingCalculator));
  updateFinancingCalculator();

  lockTermsBtn.addEventListener("click", () => {
    const selectedName = calcVessel.options[calcVessel.selectedIndex].getAttribute("data-name");
    const monthly = calcMonthlyResult.textContent;
    alert(`Simulasi cicilan dikunci untuk ${selectedName}! Estimasi alokasi tabungan Anda adalah Rp ${monthly} selama ${calcMonths.value} bulan. Petugas loket liang lahat kami telah mencatat data Anda.`);
    try { SoundEffects.klm(); } catch (_) {}
  });

  testDriveForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("tdName");
    const emailInput = document.getElementById("tdEmail");
    const modelInput = document.getElementById("tdModel");
    const vestCheckbox = document.getElementById("tdVest");

    let isValid = true;

    if (!nameInput.value.trim()) {
      nameInput.classList.add("invalid");
      isValid = false;
    } else {
      nameInput.classList.remove("invalid");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      emailInput.classList.add("invalid");
      isValid = false;
    } else {
      emailInput.classList.remove("invalid");
    }

    if (!isValid) return;

    const vesselTitle = modelInput.options[modelInput.selectedIndex].text;
    const vestNotice = vestCheckbox.checked ? "Rompi oranye proyek keselamatan kerja K3 steril sudah disiapkan untuk Anda." : "Rompi keselamatan ditolak atas risiko gengsi pribadi pelanggan.";

    toastMessage.textContent = `Jadwal tes rebahan berhasil dipesan untuk ${nameInput.value.trim()} di ${vesselTitle}. Konfirmasi terkirim ke ${emailInput.value.trim()}. ${vestNotice}`;
    formSuccessToast.classList.remove("hidden");
    testDriveForm.reset();

    try { SoundEffects.excavator(); } catch (_) {}

    setTimeout(() => {
      formSuccessToast.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 100);
  });
});
