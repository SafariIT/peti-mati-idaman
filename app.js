/**
 * LAST RIDE LUXURY - SCRIPT APLIKASI UTAMA (EDISI INDONESIA)
 * Mengelola katalog peti nyeleneh, pencarian & filter, soundboard akhirat (Web Audio API),
 * kanvas mercon kilau Barbie, generator tulisan nisan kocak,
 * kalkulator cicilan 15.000/bln, dan aksesibilitas modal.
 * Standar anti-slop: Tanpa em dash, interaksi nyata, fokus keyboard terjaga.
 */

// Data Koleksi Peti dari folder cof/Picture
const CASKET_INVENTORY = [
  {
    id: "barbie",
    title: "Paket Barbie Edisi Peti Gacor",
    category: "camp",
    categoryLabel: "Glamour & Centil",
    tagline: "Ayo Barbie, torang party di alam baka selamanya!",
    image: "cof/Picture/Limited%20edtion.jpeg",
    price: "15.000 / bln",
    rawPrice: 540000,
    shortDesc: "Paket terbatas resmi Peti Gacor Funeral Services Manado. Rangka peti bertabur 8.500 kristal pink bling-bling, logo Barbie resmi, karangan bunga boneka, guci abu mawar keramik, deng gaun malam putri duyung.",
    dimensions: "210cm x 75cm x 65cm",
    lining: "Sutra Pink Berlian Jahitan Timbul",
    aerodynamics: "Indeks Kilau Kristal: 9.8 (Biking silau tukang gali kubur)",
    perks: "Pajangan boneka Barbie bargaun, lilin mawar kembar, garansi glowing abadi"
  },
  {
    id: "jet",
    title: "Peti Pesawat Jet KLM Langit Ketujuh",
    category: "aviation",
    categoryLabel: "Pesawat & Kecepatan",
    tagline: "Penerbangan kelas bisnis langsung ka surga nda pake transit.",
    image: "cof/Picture/WhatsApp%20Image%202026-11-27%20at%2016.21.18.jpeg",
    price: "20.000 / bln",
    rawPrice: 720000,
    shortDesc: "Peti rupa badan pesawat jet trijet warna biru KLM, sayap aerodinamis, roda pendaratan, deng kabin penumpang lapis sutra empuk. Nda usah taku bagasi lebe kilo.",
    dimensions: "285cm x 160cm (bentang sayap) x 80cm",
    lining: "Sutra Kerut Mewah Kelas Satu",
    aerodynamics: "Kecepatan jelajah Mach 0.85 langsung tembus pintu surga",
    perks: "Bebas biaya bagasi dosa, pasti dapa tampa dudu dakat jendela"
  },
  {
    id: "fish",
    title: "Peti Ikang Goropa Mas Abadi",
    category: "fauna",
    categoryLabel: "Fauna & Akuatik",
    tagline: "Tidor nyenyak dalang karya seni pahat pesisir Ghana paling unik.",
    image: "cof/Picture/WhatsApp%20Image%202026-11-27%20at%2016.22.14.jpeg",
    price: "10.500 / bln",
    rawPrice: 380000,
    shortDesc: "Peti kayu ukir ikang goropa mas kuning khas pesisir Ghana deng bukaan sirip balakang, interior beludru satin merah darah, deng tatakan kayu pajangan.",
    dimensions: "240cm x 70cm x 85cm",
    lining: "Satin Merah Darah Kerajaan",
    aerodynamics: "Kedap aek hidrodinamis (Dijamin biking bingung penyelam Bunaken)",
    perks: "Pintu engsel sirip atas, lapisan cat pernis tahan ujang deng panas"
  },
  {
    id: "goth",
    title: "Ransel Peti Taktis Sekte 666",
    category: "subversive",
    categoryLabel: "Liar & Nyeleneh",
    tagline: "Khusus for anak emo penguasa malam yang suka nae mikro.",
    image: "cof/Picture/WhatsApp%20Image%202026-11-27%20at%2016.22.46.jpeg",
    price: "5.200 / bln",
    rawPrice: 190000,
    shortDesc: "Peti ransel taktis bahan kulit sintetis hitam pekat, jahitan banang merah kontras, medali bintang pentagram timbul, deng nomor keramat 666.",
    dimensions: "60cm x 35cm x 22cm (Bole dipake harian)",
    lining: "Bantalan Beludru Ergonomis deng Slot Laptop Ganda",
    aerodynamics: "Desain ramping pas for ba'desak di mikro Paal Dua",
    perks: "Ritsleting industri krom tebal, biking bingung satpam X-Ray bandara Sam Ratulangi"
  },
  {
    id: "lizard",
    title: "Peti Kadal Purba Leher Rumbai",
    category: "fauna",
    categoryLabel: "Fauna & Akuatik",
    tagline: "Biking kaget malaikat maut deng leher rumbai mangembang 2,7 meter.",
    image: "cof/Picture/WhatsApp%20Image%202026-11-27%20at%2016.24.21.jpeg",
    price: "18.000 / bln",
    rawPrice: 650000,
    shortDesc: "Ukiran reptil prasejarah 2,7 meter deng mulu manganga, sisik tekstur alami, tirai sutra amos kuning, deng bantalan busa merah empuk.",
    dimensions: "270cm x 110cm x 90cm",
    lining: "Sutra Emas Matahari & Bantalan Beludru Merah",
    aerodynamics: "Leher rumbai pertahanan intimidasi alam baka",
    perks: "Kaki cakar panyangga kokoh, biking tataria tukang gali kubur"
  },
  {
    id: "leopard",
    title: "Peti Macan Tutul Lampu Neon Dugem",
    category: "camp",
    categoryLabel: "Glamour & Centil",
    tagline: "Bukan istirahat tenang, ini waktunya disko tanah dugem bergengsi.",
    image: "cof/Picture/WhatsApp%20Image%202026-11-27%20at%2016.24.30.jpeg",
    price: "13.600 / bln",
    rawPrice: 490000,
    shortDesc: "Peti balut bulu macan tutul/cheetah berkelas, ada lampu neon kolong 360 derajat deng pegangan batang akrilik kristal bening ala bos kasino.",
    dimensions: "215cm x 75cm x 60cm",
    lining: "Mikrofiber Quilted Warna Sampanye Lembut",
    aerodynamics: "Lampu neon kolong 12V manyala tarang di dalang lubang kubur",
    perks: "Pegangan akrilik kristal mewah, bulu halus gampang dilap"
  },
  {
    id: "coke",
    title: "Peti Botol Kaca Coca-Cola Jadul",
    category: "subversive",
    categoryLabel: "Liar & Nyeleneh",
    tagline: "Buka kasegaran abadi. Dingin segar deng nikmat selamanya.",
    image: "cof/Picture/WhatsApp%20Image%202026-11-27%20at%2016.26.43.jpeg",
    price: "9.500 / bln",
    rawPrice: 340000,
    shortDesc: "Replika raksasa botol kaca Coca-Cola 2,5 meter deng pintu samping engsel ayun, alur kaca timbul klasik, deng sandaran kapala tutup botol mahkota.",
    dimensions: "250cm x 85cm (Keliling lingkaran)",
    lining: "Rak Kayu Internal deng Busa Merah",
    aerodynamics: "Tutup botol mahkota kedap udara",
    perks: "Grafis spanduk merah legendaris, kesegaran abadi sepanjang masa"
  },
  {
    id: "car",
    title: "Peti Oto Sedan Ditimbun Beko",
    category: "aviation",
    categoryLabel: "Pesawat & Kecepatan",
    tagline: "Nda usah beli kotak kayu. Langsung kubur oto sedan kesayangan ngana.",
    image: "cof/Picture/WhatsApp%20Image%202026-11-27%20at%2016.27.23.jpeg",
    price: "7.800 / bln",
    rawPrice: 280000,
    shortDesc: "Layanan derek excavator CAT 320 langsung kase turun oto sedan ka lubang kubur. Lengkap deng plat nomor resmi. Bebas biaya parkir di Megamas seumor hidop.",
    dimensions: "380cm x 165cm x 145cm",
    lining: "Jok Mobil Reclining Asli Pabrikan",
    aerodynamics: "Power steering, radio FM disetel lagu tembang kenangan Manado 24 jam",
    perks: "Dua cup holder kopi di muka, laci dashboard, AC dingin semilir"
  },
  {
    id: "testdrive-vessel",
    title: "Peti Minimalis Uji Coba Bersertifikat",
    category: "subversive",
    categoryLabel: "Liar & Nyeleneh",
    tagline: "Dites langsung di lapangan oleh teknisi pake rompi oranye proyek.",
    image: "cof/Picture/WhatsApp%20Image%202026-11-27%20at%2016.29.39.jpeg",
    price: "6.500 / bln",
    rawPrice: 230000,
    shortDesc: "Model kotak kayu putih terbuka yang dapa uji coba langsung oleh spesialis ergonomi di atas bak oto pikap di muka warga. Bantal pinggang teruji nyaman skali.",
    dimensions: "205cm x 70cm x 55cm",
    lining: "Kayu Lapis Alami dan Kain Linen Bersih",
    aerodynamics: "Dek atas terbuka for ventilasi udara lancar",
    perks: "Sertifikat lolos uji rompi oranye proyek K3, bebas jamur"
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

// Epitaph Generator Elements
const epitaphName = document.getElementById("epitaphName");
const epitaphStyle = document.getElementById("epitaphStyle");
const generateEpitaphBtn = document.getElementById("generateEpitaphBtn");
const tombstonesGrid = document.getElementById("tombstonesGrid");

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

// Disko Tanah Music Elements
const diskoTanahAudio = document.getElementById("diskoTanahAudio");
const diskoPlayerWidget = document.getElementById("diskoPlayerWidget");
const diskoPlayBtn = document.getElementById("diskoPlayBtn");
const diskoPlayIcon = document.getElementById("diskoPlayIcon");
const diskoBadgeText = document.getElementById("diskoBadgeText");
const diskoMinimizeBtn = document.getElementById("diskoMinimizeBtn");
const headerMusicBtn = document.getElementById("headerMusicBtn");
const heroMusicBtn = document.getElementById("heroMusicBtn");

// Mobile Navigation Drawer Elements
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNavDrawer = document.getElementById("mobileNavDrawer");
const closeMobileNavBtn = document.getElementById("closeMobileNavBtn");
const mobileNavBackdrop = document.getElementById("mobileNavBackdrop");
const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

function openMobileNav() {
  if (!mobileNavDrawer) return;
  mobileNavDrawer.removeAttribute("hidden");
  if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
  if (closeMobileNavBtn) closeMobileNavBtn.focus();
}

function closeMobileNav() {
  if (!mobileNavDrawer) return;
  mobileNavDrawer.setAttribute("hidden", "");
  if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

/**
 * Kontrol Pemutar Musik Disko Tanah (Tian Storm - KEKER)
 */
function toggleDiskoTanahMusic() {
  if (!diskoTanahAudio) return;

  if (diskoTanahAudio.paused) {
    diskoTanahAudio.play().then(() => {
      updateDiskoMusicUI(true);
    }).catch(err => {
      console.warn("Autoplay ditahan oleh browser:", err);
    });
  } else {
    diskoTanahAudio.pause();
    updateDiskoMusicUI(false);
  }
}

function updateDiskoMusicUI(isPlaying) {
  if (diskoPlayerWidget) {
    diskoPlayerWidget.classList.toggle("is-playing", isPlaying);
    if (isPlaying) {
      diskoPlayerWidget.classList.remove("waiting-autoplay");
    }
  }
  if (headerMusicBtn) {
    headerMusicBtn.classList.toggle("is-active", isPlaying);
  }
  if (heroMusicBtn) {
    heroMusicBtn.classList.toggle("is-active", isPlaying);
    heroMusicBtn.innerHTML = isPlaying ? "&#9208; Jeda Disko Tanah" : "&#127925; Putar Disko Tanah";
  }
  if (diskoPlayIcon) {
    diskoPlayIcon.innerHTML = isPlaying ? "&#10074;&#10074;" : "&#9658;";
  }
  if (diskoBadgeText) {
    diskoBadgeText.textContent = isPlaying ? "LIVE DISKO" : "DISKO TANAH";
  }
}

/**
 * Logika Autoplay Otomatis Saat Website Dibuka
 * 1. Mencoba langsung play audio otomatis.
 * 2. Jika browser menahan autoplay unmuted, pasang listener satu kali ke seluruh window
 *    sehingga interaksi pertama apa pun (klik, sentuh, scroll, ketik) langsung menyalakan lagu!
 */
function attemptAutoplay() {
  if (!diskoTanahAudio) return;

  const playPromise = diskoTanahAudio.play();
  if (playPromise !== undefined) {
    playPromise.then(() => {
      updateDiskoMusicUI(true);
    }).catch(() => {
      // Browser menahan autoplay unmuted sebelum ada interaksi pengguna
      if (diskoPlayerWidget) {
        diskoPlayerWidget.classList.add("waiting-autoplay");
      }
      if (diskoBadgeText) {
        diskoBadgeText.textContent = "KLIK FOR PLAY";
      }
      setupFirstInteractionAutoplay();
    });
  }
}

function setupFirstInteractionAutoplay() {
  const triggerEvents = ["click", "touchstart", "keydown", "scroll", "pointerdown"];

  const handleFirstInteraction = () => {
    if (diskoTanahAudio && diskoTanahAudio.paused) {
      diskoTanahAudio.play().then(() => {
        updateDiskoMusicUI(true);
      }).catch(() => {});
    }
    triggerEvents.forEach(evt => {
      window.removeEventListener(evt, handleFirstInteraction, { capture: true });
    });
  };

  triggerEvents.forEach(evt => {
    window.addEventListener(evt, handleFirstInteraction, { capture: true, once: true });
  });
}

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
  diskotanah() {
    toggleDiskoTanahMusic();
  },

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
  const count = 80;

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
    "Mati sesuai gaya hidup: wajib 8.500 kristal pink deng pantang kucel.",
    "Jangan dusu akang: Da touch-up lip gloss dulu sabalom maso pintu surga.",
    "Jangan kotto depe kaca: Kita da bobo cantik deng boneka Barbie."
  ],
  practical: [
    "Akhirnya dapa parkir gratis selamanya. Nda ada tukang parkir liar di dalang kubur.",
    "Kan so bilang dari dulu: kubur sakalian deng depe oto sedan!",
    "Nda usah siram aek mawar, tolong kase maso aek wiper jo di tangki oto."
  ],
  marine: [
    "40 taong mangael di Bunaken nda pernah dapa ikang se basar ini. Skarang ikang yang polo pa kita.",
    "Jangan manangis: depe sirip ikang tahan bocor deng anti rembes aek ujang.",
    "Tidor nyenyak dalang poro ikang goropa mas raksasa."
  ],
  goth: [
    "Bawa ransel peti ini nae mikro, samua penumpang langsung kase lapang jalan.",
    "Batahe deng benang merah: jangan kase bangun sabalom trompet malaikat babunyi.",
    "Rebahan santai dalang 666 paku heksagonal kedap suara."
  ]
};

function generateEpitaphs() {
  const rawName = epitaphName ? (epitaphName.value.trim() || "Nyo Manado") : "Nyo Manado";
  const style = epitaphStyle ? (epitaphStyle.value || "barbie") : "barbie";
  const templates = EPITAPH_TEMPLATES[style] || EPITAPH_TEMPLATES.barbie;

  if (tombstonesGrid) {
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
  }

  try { SoundEffects.flatline(); } catch (_) {}
}

/**
 * Logika Kalkulator Cicilan
 */
function updateFinancingCalculator() {
  if (!calcVessel || !calcMonths) return;
  const basePrice = parseInt(calcVessel.value, 10) || 540000;
  const months = parseInt(calcMonths.value, 10) || 36;
  
  if (calcMonthsValue) calcMonthsValue.textContent = `${months} Bulan`;
  if (summaryTerm) summaryTerm.textContent = `${months} Bulan`;

  let addonsTotal = 0;
  addonCheckboxes.forEach(cb => {
    if (cb.checked) {
      addonsTotal += parseInt(cb.value, 10);
    }
  });

  const grandTotal = basePrice + addonsTotal;
  const monthly = Math.round(grandTotal / months);

  if (summaryBasePrice) summaryBasePrice.textContent = basePrice.toLocaleString('id-ID');
  if (summaryAddonsPrice) summaryAddonsPrice.textContent = addonsTotal.toLocaleString('id-ID');
  if (summaryTotalPrice) summaryTotalPrice.textContent = grandTotal.toLocaleString('id-ID');
  if (calcMonthlyResult) calcMonthlyResult.textContent = monthly.toLocaleString('id-ID');
}

/**
 * Inisialisasi Event Listener
 */
document.addEventListener("DOMContentLoaded", () => {
  initSparkleCanvas();
  renderCatalog();
  generateEpitaphs();
  attemptAutoplay();

  let searchTimeout;
  if (casketSearch) {
    casketSearch.addEventListener("input", (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        currentSearch = e.target.value;
        renderCatalog();
      }, 150);
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-filter");
      renderCatalog();
    });
  });

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
      currentFilter = "all";
      currentSearch = "";
      if (casketSearch) casketSearch.value = "";
      filterBtns.forEach(b => b.classList.toggle("active", b.getAttribute("data-filter") === "all"));
      renderCatalog();
    });
  }

  if (sparkleBlastBtn) sparkleBlastBtn.addEventListener("click", triggerSparkleBlast);
  if (heroSparkleBtn) heroSparkleBtn.addEventListener("click", triggerSparkleBlast);
  if (barbieSparkleAudioBtn) barbieSparkleAudioBtn.addEventListener("click", triggerSparkleBlast);

  // Event Listeners Musik Disko Tanah
  if (diskoPlayBtn) diskoPlayBtn.addEventListener("click", toggleDiskoTanahMusic);
  if (headerMusicBtn) headerMusicBtn.addEventListener("click", toggleDiskoTanahMusic);
  if (heroMusicBtn) heroMusicBtn.addEventListener("click", toggleDiskoTanahMusic);

  if (diskoMinimizeBtn) {
    diskoMinimizeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (diskoPlayerWidget) {
        diskoPlayerWidget.classList.toggle("is-minimized");
        const isMin = diskoPlayerWidget.classList.contains("is-minimized");
        diskoMinimizeBtn.innerHTML = isMin ? "&#43;" : "&minus;";
        diskoMinimizeBtn.setAttribute("aria-label", isMin ? "Perbesar pemutar musik" : "Perkecil pemutar musik");
      }
    });
  }

  if (diskoPlayerWidget) {
    diskoPlayerWidget.addEventListener("click", (e) => {
      if (diskoPlayerWidget.classList.contains("is-minimized")) {
        diskoPlayerWidget.classList.remove("is-minimized");
        if (diskoMinimizeBtn) {
          diskoMinimizeBtn.innerHTML = "&minus;";
          diskoMinimizeBtn.setAttribute("aria-label", "Perkecil pemutar musik");
        }
      }
    });
  }

  if (diskoTanahAudio) {
    diskoTanahAudio.addEventListener("play", () => updateDiskoMusicUI(true));
    diskoTanahAudio.addEventListener("pause", () => updateDiskoMusicUI(false));
    diskoTanahAudio.addEventListener("ended", () => updateDiskoMusicUI(false));
  }

  // Event Listeners Menu Navigasi Mobile
  if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", openMobileNav);
  if (closeMobileNavBtn) closeMobileNavBtn.addEventListener("click", closeMobileNav);
  if (mobileNavBackdrop) mobileNavBackdrop.addEventListener("click", closeMobileNav);

  mobileNavLinks.forEach(link => {
    link.addEventListener("click", () => {
      closeMobileNav();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileNavDrawer && !mobileNavDrawer.hasAttribute("hidden")) {
      closeMobileNav();
      if (mobileMenuBtn) mobileMenuBtn.focus();
    }
  });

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

  if (themeSelect) {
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
  }

  try {
    const savedTheme = localStorage.getItem("lastRideTheme");
    if (savedTheme && themeSelect) {
      document.body.setAttribute("data-theme", savedTheme);
      themeSelect.value = savedTheme;
    }
  } catch (_) {}

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeCasketModal);
  if (modalCloseSecondaryBtn) modalCloseSecondaryBtn.addEventListener("click", closeCasketModal);
  if (casketModal) {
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
  }

  if (modalBookBtn) {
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
  }

  document.querySelectorAll('[data-action="open-modal"]').forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      openCasketModal(id);
    });
  });

  if (calcVessel) calcVessel.addEventListener("change", updateFinancingCalculator);
  if (calcMonths) calcMonths.addEventListener("input", updateFinancingCalculator);
  addonCheckboxes.forEach(cb => cb.addEventListener("change", updateFinancingCalculator));
  updateFinancingCalculator();

  if (lockTermsBtn) {
    lockTermsBtn.addEventListener("click", () => {
      const selectedName = calcVessel.options[calcVessel.selectedIndex].getAttribute("data-name");
      const monthly = calcMonthlyResult ? calcMonthlyResult.textContent : "15.000";
      alert(`Simulasi cicilan dikunci for ${selectedName}! Estimasi alokasi tabungan Rp ${monthly} per bulan. Petugas loket liang lahat so catat ngana pe data.`);
      try { SoundEffects.klm(); } catch (_) {}
    });
  }

  if (testDriveForm) {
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
      const vestNotice = vestCheckbox.checked ? "Rompi oranye proyek keselamatan kerja K3 steril so disiapkan." : "Rompi keselamatan ditolak atas risiko gengsi pribadi.";

      toastMessage.textContent = `Jadwal tes rebahan berhasil dipesan for ${nameInput.value.trim()} di ${vesselTitle}. Konfirmasi terkirim ka ${emailInput.value.trim()}. ${vestNotice}`;
      formSuccessToast.classList.remove("hidden");
      testDriveForm.reset();

      try { SoundEffects.excavator(); } catch (_) {}

      setTimeout(() => {
        formSuccessToast.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 100);
    });
  }
});
