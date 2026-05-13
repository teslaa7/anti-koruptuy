const chapters = [
  {
    id: "novel",
    chapter: "Chapter 1",
    name: "Novel Baswedan",
    title: "Berani Menjaga Kebenaran",
    trait: "Berani, teliti, pantang menyerah",
    piece: "Pecahan Keberanian",
    color: "#2f7d68",
    accent: "#c9584a",
    bio: [
      "Novel Baswedan dikenal sebagai mantan penyidik KPK yang gigih menangani perkara korupsi. Dari kisahnya, kita belajar bahwa keberanian harus berjalan bersama ketelitian.",
      "Dalam chapter ini, kamu tidak diminta menjadi paling keras. Kamu diminta berani menyampaikan kebenaran dengan bukti dan cara yang aman."
    ],
    mission: "Pergi ke ruang guru dan perhatikan kejadian yang kamu temukan.",
    scene: {
      eyewitness: "Di dekat lemari ruang guru, kamu melihat amplop dana kegiatan kelas dipindahkan ke tas pribadi. Di meja ada catatan pengeluaran yang belum ditandatangani.",
      prompt: "Apa sikap yang paling sesuai dengan keberanian Novel Baswedan?",
      choices: [
        {
          label: "Catat bukti, ajak wali kelas lain sebagai saksi, lalu laporkan lewat jalur sekolah.",
          correct: true,
          feedback: "Kamu berani, tapi tetap teliti dan aman. Laporanmu bisa ditindaklanjuti tanpa asal menuduh."
        },
        {
          label: "Diam saja karena takut urusanmu jadi panjang.",
          correct: false,
          feedback: "Diam membuat masalah sulit dihentikan. Keberanian bisa dimulai dari melapor dengan cara yang tepat."
        },
        {
          label: "Langsung berteriak di koridor tanpa bukti yang jelas.",
          correct: false,
          feedback: "Niatmu baik, tetapi tuduhan tanpa bukti bisa merusak proses. Kumpulkan fakta dulu."
        }
      ]
    }
  },
  {
    id: "artidjo",
    chapter: "Chapter 2",
    name: "Artidjo Alkostar",
    title: "Tegas dan Adil pada Aturan",
    trait: "Tegas, adil, tidak mudah ditekan",
    piece: "Pecahan Keadilan",
    color: "#3b6e8f",
    accent: "#d6a938",
    bio: [
      "Artidjo Alkostar adalah hakim agung yang dikenal berintegritas dan tegas dalam perkara korupsi. Ia mengingatkan bahwa aturan harus melindungi keadilan, bukan menjadi alat tawar-menawar.",
      "Dalam chapter ini, kamu belajar bersikap adil walau ada teman yang meminta pengecualian."
    ],
    mission: "Temui ketua kelas di lorong dekat ruang piket.",
    scene: {
      eyewitness: "Ketua kelas meminta kamu menghapus nama temannya dari daftar piket yang bolos. Katanya, kalau kamu menolak, kelompok belajarmu tidak akan diajak lomba.",
      prompt: "Apa sikap yang paling sesuai dengan ketegasan Artidjo Alkostar?",
      choices: [
        {
          label: "Tolak dengan tenang, simpan daftar asli, lalu ajak guru piket menyelesaikan secara adil.",
          correct: true,
          feedback: "Kamu menjaga aturan tanpa mempermalukan orang. Tegas bukan berarti kasar."
        },
        {
          label: "Ikuti permintaannya supaya kelompokmu tetap aman.",
          correct: false,
          feedback: "Tekanan kecil bisa membuka pintu ketidakadilan. Aturan perlu dijaga saat situasinya tidak nyaman."
        },
        {
          label: "Balas mengancam agar dia takut kepadamu.",
          correct: false,
          feedback: "Ancaman mengganti satu tekanan dengan tekanan lain. Sikap adil butuh ketegasan yang terkendali."
        }
      ]
    }
  },
  {
    id: "hatta",
    chapter: "Chapter 3",
    name: "Mohammad Hatta",
    title: "Jujur dan Sederhana",
    trait: "Jujur, amanah, hidup sederhana",
    piece: "Pecahan Amanah",
    color: "#d6a938",
    accent: "#2f7d68",
    bio: [
      "Mohammad Hatta, Bung Hatta, adalah proklamator dan Wakil Presiden pertama Indonesia. Ia dikenang karena kejujuran, kesederhanaan, dan sikap memisahkan kepentingan pribadi dari amanah jabatan.",
      "Dalam chapter ini, kamu belajar bahwa antikorupsi juga hidup dalam keputusan sehari-hari yang terlihat kecil."
    ],
    mission: "Ambil laporan bendahara kelas di perpustakaan.",
    scene: {
      eyewitness: "Saat mengecek laporan, kamu menemukan sisa uang kas untuk kegiatan kelas. Tidak ada yang memperhatikan, dan kamu sedang ingin membeli barang baru.",
      prompt: "Apa sikap yang paling sesuai dengan teladan Bung Hatta?",
      choices: [
        {
          label: "Kembalikan sisa uang ke bendahara dan minta dicatat terbuka di laporan kelas.",
          correct: true,
          feedback: "Kamu menjaga amanah. Kejujuran terasa sederhana, tapi dampaknya besar untuk kepercayaan."
        },
        {
          label: "Pinjam dulu tanpa bilang karena nanti akan diganti.",
          correct: false,
          feedback: "Uang bersama tetap harus jelas penggunaannya. Amanah tidak menunggu orang lain mengawasi."
        },
        {
          label: "Bagi uangnya diam-diam dengan teman dekat.",
          correct: false,
          feedback: "Berbagi tidak membuat penyalahgunaan jadi benar. Dana kelas harus kembali ke kepentingan kelas."
        }
      ]
    }
  }
];

const canvas = document.querySelector("#gameCanvas");
const ctx = canvas.getContext("2d");

const elements = {
  screens: {
    start: document.querySelector("#startScreen"),
    bio: document.querySelector("#bioScreen"),
    game: document.querySelector("#gameScreen"),
    result: document.querySelector("#resultScreen")
  },
  chapterGrid: document.querySelector("#chapterGrid"),
  medalPreview: document.querySelector("#medalPreview .medal-core"),
  fragments: document.querySelectorAll(".fragment"),
  homeButton: document.querySelector("#homeButton"),
  resetButton: document.querySelector("#resetButton"),
  backToMenuButton: document.querySelector("#backToMenuButton"),
  startChapterButton: document.querySelector("#startChapterButton"),
  bioChapter: document.querySelector("#bioChapter"),
  bioName: document.querySelector("#bioName"),
  bioValue: document.querySelector("#bioValue"),
  bioText: document.querySelector("#bioText"),
  bioPortrait: document.querySelector("#bioPortrait"),
  gameChapterLabel: document.querySelector("#gameChapterLabel"),
  gameChapterTitle: document.querySelector("#gameChapterTitle"),
  missionText: document.querySelector("#missionText"),
  traitText: document.querySelector("#traitText"),
  miniMedal: document.querySelector("#miniMedal"),
  interactionPrompt: document.querySelector("#interactionPrompt"),
  choiceModal: document.querySelector("#choiceModal"),
  choiceEyebrow: document.querySelector("#choiceEyebrow"),
  choiceTitle: document.querySelector("#choiceTitle"),
  choiceStory: document.querySelector("#choiceStory"),
  choiceList: document.querySelector("#choiceList"),
  resultEyebrow: document.querySelector("#resultEyebrow"),
  resultTitle: document.querySelector("#resultTitle"),
  resultText: document.querySelector("#resultText"),
  resultMedal: document.querySelector("#resultMedal > div"),
  continueButton: document.querySelector("#continueButton"),
  resultMenuButton: document.querySelector("#resultMenuButton"),
  mobilePad: document.querySelector("#mobilePad")
};

const state = {
  selectedChapterId: chapters[0].id,
  currentChapter: null,
  activeScreen: "start",
  completed: loadProgress(),
  player: { x: 160, y: 455, radius: 17, speed: 185 },
  keys: new Set(),
  holdDirection: null,
  nearScenario: false,
  modalOpen: false,
  lastTime: performance.now(),
  markerPhase: 0
};

const map = {
  width: 960,
  height: 600,
  triggers: {
    novel: { x: 640, y: 140, w: 220, h: 145, prompt: "Periksa kejadian di ruang guru" },
    artidjo: { x: 365, y: 262, w: 235, h: 86, prompt: "Dengarkan percakapan ketua kelas" },
    hatta: { x: 52, y: 360, w: 255, h: 160, prompt: "Cek laporan bendahara kelas" }
  },
  startByChapter: {
    novel: { x: 160, y: 315 },
    artidjo: { x: 300, y: 315 },
    hatta: { x: 320, y: 455 }
  },
  areas: [
    { x: 52, y: 70, w: 235, h: 170, label: "Kelas 8A", fill: "#f8efe1" },
    { x: 348, y: 70, w: 220, h: 170, label: "Ruang Piket", fill: "#e6f0f2" },
    { x: 640, y: 70, w: 240, h: 215, label: "Ruang Guru", fill: "#f7e7dd" },
    { x: 52, y: 360, w: 255, h: 160, label: "Perpustakaan", fill: "#e8eddf" },
    { x: 365, y: 360, w: 235, h: 160, label: "Lorong", fill: "#e9eee4" },
    { x: 670, y: 385, w: 205, h: 135, label: "Taman", fill: "#dcebd3" }
  ],
  obstacles: [
    { x: 88, y: 110, w: 72, h: 28 },
    { x: 180, y: 110, w: 72, h: 28 },
    { x: 88, y: 164, w: 72, h: 28 },
    { x: 180, y: 164, w: 72, h: 28 },
    { x: 390, y: 112, w: 138, h: 36 },
    { x: 392, y: 180, w: 64, h: 34 },
    { x: 495, y: 180, w: 42, h: 34 },
    { x: 690, y: 112, w: 138, h: 40 },
    { x: 708, y: 200, w: 42, h: 42 },
    { x: 778, y: 200, w: 42, h: 42 },
    { x: 88, y: 400, w: 178, h: 28 },
    { x: 88, y: 455, w: 178, h: 28 },
    { x: 700, y: 430, w: 40, h: 40 },
    { x: 775, y: 450, w: 42, h: 42 }
  ]
};

function loadProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem("antiKorupsiMedal") || "[]");
    return new Set(stored.filter((id) => chapters.some((chapter) => chapter.id === id)));
  } catch {
    return new Set();
  }
}

function saveProgress() {
  localStorage.setItem("antiKorupsiMedal", JSON.stringify([...state.completed]));
}

function showScreen(name) {
  state.activeScreen = name;
  Object.entries(elements.screens).forEach(([screenName, node]) => {
    node.classList.toggle("is-active", screenName === name);
  });
}

function portraitSvg(chapter, size = "card") {
  const isLarge = size === "large";
  const height = isLarge ? 460 : 170;
  const width = isLarge ? 360 : 310;
  const initials = chapter.id === "novel" ? "NB" : chapter.id === "artidjo" ? "AA" : "MH";
  const jacket = chapter.id === "hatta" ? "#2d312e" : chapter.color;
  const tie = chapter.accent;
  const face = chapter.id === "hatta" ? "#d8a66e" : "#c98f62";
  const cap = chapter.id === "hatta"
    ? `<rect x="${width / 2 - 65}" y="96" width="130" height="26" rx="6" fill="#111615"/>`
    : `<path d="M${width / 2 - 70} 122c16-48 110-52 136 0-19-20-112-19-136 0z" fill="#2a2e2d"/>`;

  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${chapter.name}">
      <rect width="${width}" height="${height}" rx="8" fill="#f2f5ee"/>
      <path d="M24 ${height - 38}C78 ${height - 118} 244 ${height - 125} ${width - 24} ${height - 44}V${height}H24z" fill="${chapter.color}" opacity=".16"/>
      <circle cx="${width / 2}" cy="104" r="78" fill="${chapter.color}" opacity=".15"/>
      ${cap}
      <circle cx="${width / 2}" cy="148" r="56" fill="${face}"/>
      <path d="M${width / 2 - 50} 151c24 18 76 18 100 0v45c-24 24-76 24-100 0z" fill="${face}"/>
      <path d="M${width / 2 - 34} 144c12 10 56 10 68 0" fill="none" stroke="#6a422f" stroke-width="6" stroke-linecap="round"/>
      <circle cx="${width / 2 - 20}" cy="136" r="5" fill="#2c201c"/>
      <circle cx="${width / 2 + 20}" cy="136" r="5" fill="#2c201c"/>
      <path d="M${width / 2 - 74} ${height - 26}c11-76 137-76 148 0z" fill="${jacket}"/>
      <path d="M${width / 2 - 26} ${height - 26}l26-72 26 72z" fill="#f6f8f3"/>
      <path d="M${width / 2 - 9} ${height - 88}h18l9 62h-36z" fill="${tie}"/>
      <circle cx="${width - 55}" cy="54" r="27" fill="#fff" stroke="${chapter.accent}" stroke-width="4"/>
      <text x="${width - 55}" y="63" text-anchor="middle" font-size="21" font-weight="800" fill="${chapter.accent}">${initials}</text>
    </svg>
  `;
}

function renderChapters() {
  elements.chapterGrid.innerHTML = chapters.map((chapter) => {
    const done = state.completed.has(chapter.id);
    return `
      <button class="chapter-card" type="button" data-chapter="${chapter.id}">
        ${portraitSvg(chapter)}
        <div>
          <p class="eyebrow">${chapter.chapter}</p>
          <h2>${chapter.name}</h2>
          <p>${chapter.title}</p>
        </div>
        <span class="status-pill ${done ? "is-done" : ""}">${done ? "Pecahan didapat" : "Belum dimainkan"}</span>
      </button>
    `;
  }).join("");

  document.querySelectorAll("[data-chapter]").forEach((button) => {
    button.addEventListener("click", () => openBiography(button.dataset.chapter));
  });
}

function medalGradient() {
  const gray = "#cbd4c8";
  const colors = chapters.map((chapter) => state.completed.has(chapter.id) ? chapter.color : gray);
  return `conic-gradient(${colors[0]} 0 33.33%, ${colors[1]} 33.33% 66.66%, ${colors[2]} 66.66% 100%)`;
}

function updateProgressUi() {
  elements.fragments.forEach((fragment) => {
    fragment.classList.toggle("is-earned", state.completed.has(fragment.dataset.fragment));
  });
  elements.medalPreview.style.background = medalGradient();
  elements.resultMedal.style.background = medalGradient();
  elements.miniMedal.style.background = medalGradient();
}

function openBiography(chapterId) {
  const chapter = chapters.find((item) => item.id === chapterId) || chapters[0];
  state.selectedChapterId = chapter.id;
  elements.bioChapter.textContent = chapter.chapter;
  elements.bioName.textContent = chapter.name;
  elements.bioValue.textContent = chapter.trait;
  elements.bioText.innerHTML = chapter.bio.map((paragraph) => `<p>${paragraph}</p>`).join("");
  elements.bioPortrait.innerHTML = portraitSvg(chapter, "large");
  showScreen("bio");
}

function startChapter() {
  const chapter = chapters.find((item) => item.id === state.selectedChapterId) || chapters[0];
  state.currentChapter = chapter;
  const start = map.startByChapter[chapter.id];
  state.player.x = start.x;
  state.player.y = start.y;
  state.nearScenario = false;
  state.modalOpen = false;
  elements.gameChapterLabel.textContent = chapter.chapter;
  elements.gameChapterTitle.textContent = chapter.title;
  elements.missionText.textContent = chapter.mission;
  elements.traitText.textContent = chapter.trait;
  elements.interactionPrompt.classList.remove("is-visible");
  showScreen("game");
}

function showChoiceModal() {
  if (!state.currentChapter || state.modalOpen) return;
  state.modalOpen = true;
  const chapter = state.currentChapter;
  elements.choiceEyebrow.textContent = chapter.name;
  elements.choiceTitle.textContent = chapter.scene.prompt;
  elements.choiceStory.textContent = chapter.scene.eyewitness;
  elements.choiceList.innerHTML = chapter.scene.choices.map((choice, index) => `
    <button class="choice-option" type="button" data-choice="${index}">${choice.label}</button>
  `).join("");
  elements.choiceList.querySelectorAll("[data-choice]").forEach((button) => {
    button.addEventListener("click", () => resolveChoice(Number(button.dataset.choice)));
  });
  elements.choiceModal.hidden = false;
}

function resolveChoice(index) {
  const chapter = state.currentChapter;
  const choice = chapter.scene.choices[index];
  elements.choiceModal.hidden = true;
  state.modalOpen = false;

  if (choice.correct) {
    state.completed.add(chapter.id);
    saveProgress();
    updateProgressUi();
    renderChapters();
    showResult({
      eyebrow: chapter.piece,
      title: "Pecahan medali berhasil didapat.",
      text: choice.feedback,
      complete: true
    });
    return;
  }

  showResult({
    eyebrow: "Coba lagi",
    title: "Keputusanmu belum tepat.",
    text: choice.feedback,
    complete: false
  });
}

function showResult(result) {
  const allDone = chapters.every((chapter) => state.completed.has(chapter.id));
  elements.resultEyebrow.textContent = result.complete && allDone ? "Medali lengkap" : result.eyebrow;
  elements.resultTitle.textContent = result.complete && allDone
    ? "Medali Antikorupsi sudah utuh."
    : result.title;
  elements.resultText.textContent = result.complete && allDone
    ? "Kamu menyelesaikan semua chapter: berani, adil, dan amanah. Tiga sifat itu membuat medali integritasmu lengkap."
    : result.text;
  elements.continueButton.textContent = result.complete ? "Pilih chapter lain" : "Ulangi situasi";
  elements.continueButton.onclick = result.complete ? showStart : startChapter;
  showScreen("result");
}

function showStart() {
  state.currentChapter = null;
  state.modalOpen = false;
  elements.choiceModal.hidden = true;
  renderChapters();
  updateProgressUi();
  showScreen("start");
}

function resetProgress() {
  state.completed.clear();
  saveProgress();
  renderChapters();
  updateProgressUi();
}

function drawMap(chapter) {
  ctx.clearRect(0, 0, map.width, map.height);
  ctx.fillStyle = "#dce6d7";
  ctx.fillRect(0, 0, map.width, map.height);

  drawGrid();
  map.areas.forEach(drawArea);
  drawHallway();
  drawSchoolDetails(chapter);
  drawMarker(chapter);
  drawPlayer();
}

function drawGrid() {
  ctx.strokeStyle = "rgba(23, 33, 30, 0.055)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= map.width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, map.height);
    ctx.stroke();
  }
  for (let y = 0; y <= map.height; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(map.width, y);
    ctx.stroke();
  }
}

function drawArea(area) {
  ctx.fillStyle = area.fill;
  ctx.strokeStyle = "#6f7a70";
  ctx.lineWidth = 3;
  ctx.fillRect(area.x, area.y, area.w, area.h);
  ctx.strokeRect(area.x, area.y, area.w, area.h);

  ctx.fillStyle = "#405048";
  ctx.font = "700 18px Segoe UI, sans-serif";
  ctx.fillText(area.label, area.x + 18, area.y + 32);
}

function drawHallway() {
  ctx.fillStyle = "#eef2ea";
  ctx.fillRect(0, 270, map.width, 74);
  ctx.fillRect(305, 70, 44, 450);
  ctx.strokeStyle = "#bac7ba";
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 270, map.width, 74);
  ctx.strokeRect(305, 70, 44, 450);

  ctx.fillStyle = "#9fb09f";
  for (let x = 36; x < map.width; x += 72) {
    ctx.fillRect(x, 300, 34, 8);
  }
}

function drawSchoolDetails(chapter) {
  map.obstacles.forEach((item) => {
    ctx.fillStyle = "#9f7f5b";
    ctx.fillRect(item.x, item.y, item.w, item.h);
    ctx.fillStyle = "rgba(255, 255, 255, 0.28)";
    ctx.fillRect(item.x + 4, item.y + 4, item.w - 8, 5);
  });

  drawNpc(742, 184, "#6e5d8f", "G");
  drawNpc(454, 292, chapter.color, "K");
  drawNpc(176, 318, "#c9584a", "S");
  drawNpc(226, 488, "#3b6e8f", "B");

  const trigger = getTrigger(chapter);
  ctx.fillStyle = "rgba(201, 88, 74, 0.16)";
  ctx.fillRect(trigger.x, trigger.y, trigger.w, trigger.h);
  ctx.strokeStyle = chapter.accent;
  ctx.setLineDash([8, 7]);
  ctx.strokeRect(trigger.x, trigger.y, trigger.w, trigger.h);
  ctx.setLineDash([]);
}

function drawNpc(x, y, color, label) {
  ctx.fillStyle = "rgba(23, 33, 30, 0.16)";
  ctx.beginPath();
  ctx.ellipse(x, y + 19, 18, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 17, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#fff";
  ctx.font = "800 13px Segoe UI, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x, y);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}

function drawMarker(chapter) {
  const trigger = getTrigger(chapter);
  const pulse = Math.sin(state.markerPhase) * 7;
  const x = trigger.x + trigger.w / 2;
  const y = trigger.y - 20 + pulse;
  ctx.fillStyle = "#c9584a";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x - 15, y - 28);
  ctx.lineTo(x + 15, y - 28);
  ctx.closePath();
  ctx.fill();
}

function getTrigger(chapter) {
  return map.triggers[chapter.id] || map.triggers.novel;
}

function drawPlayer() {
  const player = state.player;
  ctx.fillStyle = "rgba(23, 33, 30, 0.18)";
  ctx.beginPath();
  ctx.ellipse(player.x, player.y + 20, 21, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f2c38c";
  ctx.beginPath();
  ctx.arc(player.x, player.y - 14, 12, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#2f7d68";
  roundedRect(player.x - 15, player.y - 2, 30, 34, 8);
  ctx.fill();

  ctx.fillStyle = "#24312d";
  ctx.fillRect(player.x - 9, player.y - 28, 18, 10);
  ctx.fillStyle = "#fff";
  ctx.fillRect(player.x - 7, player.y + 8, 14, 4);
}

function roundedRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function updatePlayer(delta) {
  if (state.modalOpen || state.activeScreen !== "game") return;

  const movement = getMovement();
  if (movement.x === 0 && movement.y === 0) return;

  const length = Math.hypot(movement.x, movement.y) || 1;
  const dx = (movement.x / length) * state.player.speed * delta;
  const dy = (movement.y / length) * state.player.speed * delta;
  movePlayer(dx, dy);
}

function getMovement() {
  const movement = { x: 0, y: 0 };
  if (state.keys.has("ArrowLeft") || state.keys.has("a") || state.holdDirection === "left") movement.x -= 1;
  if (state.keys.has("ArrowRight") || state.keys.has("d") || state.holdDirection === "right") movement.x += 1;
  if (state.keys.has("ArrowUp") || state.keys.has("w") || state.holdDirection === "up") movement.y -= 1;
  if (state.keys.has("ArrowDown") || state.keys.has("s") || state.holdDirection === "down") movement.y += 1;
  return movement;
}

function movePlayer(dx, dy) {
  const nextX = clamp(state.player.x + dx, 24, map.width - 24);
  const nextY = clamp(state.player.y + dy, 36, map.height - 24);
  if (!collides(nextX, state.player.y)) state.player.x = nextX;
  if (!collides(state.player.x, nextY)) state.player.y = nextY;
}

function collides(x, y) {
  const r = state.player.radius;
  return map.obstacles.some((item) => (
    x + r > item.x &&
    x - r < item.x + item.w &&
    y + r > item.y &&
    y - r < item.y + item.h
  ));
}

function updateScenarioPrompt() {
  if (!state.currentChapter || state.activeScreen !== "game") return;
  const trigger = getTrigger(state.currentChapter);
  state.nearScenario = (
    state.player.x > trigger.x &&
    state.player.x < trigger.x + trigger.w &&
    state.player.y > trigger.y &&
    state.player.y < trigger.y + trigger.h
  );

  elements.interactionPrompt.textContent = state.nearScenario
    ? trigger.prompt
    : "";
  elements.interactionPrompt.classList.toggle("is-visible", state.nearScenario);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function loop(now) {
  const delta = Math.min(0.05, (now - state.lastTime) / 1000);
  state.lastTime = now;
  state.markerPhase += delta * 4;
  updatePlayer(delta);
  updateScenarioPrompt();

  if (state.activeScreen === "game" && state.currentChapter) {
    drawMap(state.currentChapter);
  }

  requestAnimationFrame(loop);
}

function onKeyDown(event) {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "w", "a", "s", "d"].includes(key)) {
    event.preventDefault();
    state.keys.add(key);
  }
  if ((key === "e" || key === "Enter") && state.nearScenario && state.activeScreen === "game") {
    event.preventDefault();
    showChoiceModal();
  }
  if (key === "Escape" && state.modalOpen) {
    elements.choiceModal.hidden = true;
    state.modalOpen = false;
  }
}

function onKeyUp(event) {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  state.keys.delete(key);
}

function bindMobilePad() {
  elements.mobilePad.querySelectorAll("[data-hold]").forEach((button) => {
    const start = (event) => {
      event.preventDefault();
      state.holdDirection = button.dataset.hold;
    };
    const end = () => {
      if (state.holdDirection === button.dataset.hold) {
        state.holdDirection = null;
      }
    };
    button.addEventListener("pointerdown", start);
    button.addEventListener("pointerup", end);
    button.addEventListener("pointercancel", end);
    button.addEventListener("pointerleave", end);
  });
}

elements.homeButton.addEventListener("click", showStart);
elements.backToMenuButton.addEventListener("click", showStart);
elements.startChapterButton.addEventListener("click", startChapter);
elements.resetButton.addEventListener("click", resetProgress);
elements.interactionPrompt.addEventListener("click", showChoiceModal);
elements.resultMenuButton.addEventListener("click", showStart);
window.addEventListener("keydown", onKeyDown);
window.addEventListener("keyup", onKeyUp);
bindMobilePad();
renderChapters();
updateProgressUi();
requestAnimationFrame(loop);
