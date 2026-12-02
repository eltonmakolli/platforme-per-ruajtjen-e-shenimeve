const fields = [
  { name: "Inxhinieri Softuerike", icon: "⌘" },
  { name: "Programim dhe Inteligjencë Artificiale", icon: "✳" },
  { name: "Programim dhe Multimedia", icon: "◉" },
  { name: "Inteligjencë Artificiale dhe FinTech", icon: "↗" },
];

const starterNotes = [
  {
    id: "seed-1", title: "Rekursioni, shpjeguar thjesht", subject: "Algoritme dhe struktura të të dhënave",
    field: fields[0].name, year: 1, type: "Shpjegim i thjeshtë", author: "Arta K.", description: "Rekursioni është kur një funksion thërret vetveten për të zgjidhur një problem më të vogël. Mendoje si pasqyrat përballë njëra-tjetrës: çdo hap të afron te zgjidhja, derisa arrin rastin bazë dhe ndalon.\n\nPër çdo funksion rekursiv duhen dy pjesë: rasti bazë (kur ndalemi) dhe hapi rekursiv (si e zvogëlojmë problemin). Pa rastin bazë, funksioni vazhdon pa fund.",
  },
  {
    id: "seed-2", title: "Bazat e rrjeteve neurale", subject: "Hyrje në Inteligjencën Artificiale",
    field: fields[1].name, year: 2, type: "Përmbledhje", author: "Dion M.", description: "Një rrjet neural mëson nga shembujt. Të dhënat kalojnë nëpër shtresa neuronesh, dhe secila shtresë nxjerr veçori gjithnjë e më të dobishme.\n\nGjatë trajnimit, modeli krahason parashikimin me përgjigjen e saktë. Gabimi përdoret për të përditësuar peshat, proces që përsëritet derisa parashikimet përmirësohen.",
  },
  {
    id: "seed-3", title: "Ngjyrat RGB dhe hapësira e ngjyrave", subject: "Grafikë Kompjuterike",
    field: fields[2].name, year: 1, type: "Shpjegim i thjeshtë", author: "Elira B.", description: "Ekrani krijon ngjyra duke përzier dritën e kuqe (Red), të gjelbër (Green) dhe blu (Blue). Çdo kanal ka vlerë nga 0 deri në 255.\n\nPër shembull, rgb(255, 0, 0) është e kuqe e plotë, ndërsa rgb(255, 255, 255) i ka të tre kanalet në maksimum dhe duket e bardhë.",
  },
  {
    id: "seed-4", title: "Si funksionon një kontratë inteligjente", subject: "Blockchain dhe Aplikacione Financiare",
    field: fields[3].name, year: 3, type: "Përmbledhje", author: "Luan H.", description: "Kontrata inteligjente është program që ruhet në blockchain dhe ekzekutohet automatikisht kur plotësohen kushtet e përcaktuara.\n\nPër shembull: nëse pagesa konfirmohet, atëherë dërgohet tokeni. Kodi është i dukshëm për të gjithë dhe ekzekutimi regjistrohet, por duhet testuar me kujdes sepse gabimet mund të jenë të vështira për t'u ndryshuar.",
  },
  {
    id: "seed-5", title: "Git për punë në grup", subject: "Inxhinieri e Softuerit",
    field: fields[0].name, year: 2, type: "Ushtrime", author: "Mira S.", description: "Një rrjedhë e thjeshtë pune në Git:\n1. Krijo një degë me git switch -c emri-i-deges.\n2. Ruaj ndryshimet me git add dhe git commit.\n3. Dërgo degën me git push dhe hap një pull request.\n\nPuno në degë të veçanta që ndryshimet e ekipit të shqyrtohen para se të bashkohen.",
  },
  {
    id: "seed-6", title: "Si përgatiten të dhënat për modelin ML", subject: "Mësimi Makinerik",
    field: fields[1].name, year: 3, type: "Përmbledhje", author: "Blerim R.", description: "Cilësia e modelit varet shumë nga të dhënat. Fillimisht kontrollo vlerat që mungojnë dhe dublikatat, pastaj formato veçoritë në mënyrë të njëtrajtshme.\n\nNdaji të dhënat në grupe trajnimi dhe testimi para se të përshtatësh transformimet. Kjo shmang rrjedhjen e informacionit nga testi te trajnimi.",
  },
  {
    id: "seed-7", title: "Bazat e montazhit: ritmi dhe prerja", subject: "Produksion Video",
    field: fields[2].name, year: 2, type: "Shpjegim i thjeshtë", author: "Sara N.", description: "Një prerje e mirë e çon shikuesin te informacioni i radhës pa e shpërqendruar. Përdor veprimin në ekran si urë mes dy planeve dhe mbaj ritmin në përputhje me emocionin e skenës.\n\nProvo ta shikosh sekuencën pa zë: nëse kuptohet ende çfarë po ndodh, tregimi vizual po funksionon.",
  },
  {
    id: "seed-8", title: "Rreziku dhe diversifikimi në investime", subject: "Financa të Dhënash",
    field: fields[3].name, year: 2, type: "Shpjegim i thjeshtë", author: "Andi P.", description: "Diversifikimi do të thotë të mos i vendosësh të gjitha investimet në një aktiv të vetëm. Nëse një aktiv bie, të tjerat mund të ndikojnë ndryshe.\n\nNë modelet financiare, rreziku shpesh vlerësohet përmes luhatshmërisë së kthimeve. Kjo nuk e parashikon të ardhmen, por ndihmon në krahasimin e skenarëve dhe marrjen e vendimeve më të informuara.",
  },
];

const yearOptions = Array.from({ length: 6 }, (_, index) => index + 1);
const savedKey = "fletore-saved";
let notes = [...starterNotes];
let savedNotes = new Set(JSON.parse(localStorage.getItem(savedKey) || "[]"));
let toastTimeout;

const fieldFilter = document.querySelector("#field-filter");
const yearFilter = document.querySelector("#year-filter");
const searchInput = document.querySelector("#search-input");
const notesGrid = document.querySelector("#notes-grid");
const resultCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const clearFilters = document.querySelector("#clear-filters");
const shareModal = document.querySelector("#share-modal");
const detailModal = document.querySelector("#detail-modal");

function setupSelects() {
  fields.forEach(({ name }) => {
    fieldFilter.add(new Option(name, name));
    document.querySelector('[name="field"]').add(new Option(name, name));
  });
  yearOptions.forEach((year) => {
    yearFilter.add(new Option(`Viti ${year}`, String(year)));
    document.querySelector('[name="year"]').add(new Option(`Viti ${year}`, String(year)));
  });
}

function normalize(value) {
  return value.toLocaleLowerCase("sq").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function getVisibleNotes() {
  const query = normalize(searchInput.value.trim());
  return notes.filter((note) => {
    const matchesField = !fieldFilter.value || note.field === fieldFilter.value;
    const matchesYear = !yearFilter.value || note.year === Number(yearFilter.value);
    const matchesQuery = !query || normalize(`${note.title} ${note.subject} ${note.description} ${note.field} ${note.author}`).includes(query);
    return matchesField && matchesYear && matchesQuery;
  });
}

function renderFields() {
  const grid = document.querySelector("#field-grid");
  grid.innerHTML = "";
  fields.forEach(({ name, icon }) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `field-card${fieldFilter.value === name ? " selected" : ""}`;
    card.innerHTML = `<span class="field-icon" aria-hidden="true">${icon}</span><span><h3>${name}</h3><p>Vitet 1–6 · Shënime &amp; shpjegime</p></span><span class="field-arrow" aria-hidden="true">↗</span>`;
    card.addEventListener("click", () => {
      fieldFilter.value = fieldFilter.value === name ? "" : name;
      render();
      document.querySelector("#materialet").scrollIntoView({ behavior: "smooth" });
    });
    grid.append(card);
  });
}

function renderNotes() {
  const visibleNotes = getVisibleNotes();
  notesGrid.innerHTML = "";
  visibleNotes.forEach((note) => {
    const card = document.createElement("article");
    card.className = "note-card";
    const saved = savedNotes.has(note.id);
    card.innerHTML = `
      <div class="card-top"><span class="type-label">${escapeHtml(note.type)}</span>
        <button class="save-button${saved ? " saved" : ""}" type="button" aria-label="${saved ? "Hiq nga" : "Ruaj te"} të preferuarat" aria-pressed="${saved}" data-save="${escapeHtml(note.id)}">${saved ? "♥" : "♡"}</button>
      </div>
      <h3>${escapeHtml(note.title)}</h3><p class="note-subject">${escapeHtml(note.subject)}</p>
      <p class="note-excerpt">${escapeHtml(note.description)}</p>
      <div class="note-footer"><span class="note-meta"><strong>${escapeHtml(note.author)}</strong> · Viti ${note.year}</span>
        <button class="read-link" type="button" data-read="${escapeHtml(note.id)}">Lexo më shumë <span>↗</span></button>
      </div>`;
    notesGrid.append(card);
  });
  resultCount.textContent = `${visibleNotes.length} ${visibleNotes.length === 1 ? "material" : "materiale"}`;
  emptyState.hidden = visibleNotes.length > 0;
  notesGrid.hidden = visibleNotes.length === 0;
  const hasFilters = Boolean(searchInput.value || fieldFilter.value || yearFilter.value);
  clearFilters.hidden = !hasFilters;
  renderFields();
}

function render() {
  renderNotes();
}

async function loadSharedNotes() {
  try {
    const response = await fetch("/api/notes");
    if (!response.ok) throw new Error(`Serveri u përgjigj me kodin ${response.status}`);
    const sharedNotes = await response.json();
    if (!Array.isArray(sharedNotes)) throw new Error("Përgjigjja e serverit nuk është listë materialesh");
    notes = [...sharedNotes, ...starterNotes];
    render();
  } catch (error) {
    console.error("Materialet e përbashkëta nuk u ngarkuan:", error);
    showToast("Materialet e përbashkëta nuk u ngarkuan. Kontrollo lidhjen me serverin.");
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("visible"), 2600);
}

function resetFilters() {
  searchInput.value = "";
  fieldFilter.value = "";
  yearFilter.value = "";
  render();
}

function openDetail(id) {
  const note = notes.find((item) => item.id === id);
  if (!note) return;
  document.querySelector("#detail-content").innerHTML = `
    <h2 class="detail-title" id="detail-title">${escapeHtml(note.title)}</h2>
    <p class="detail-subject">${escapeHtml(note.subject)}</p>
    <div class="detail-tags"><span class="detail-tag">${escapeHtml(note.field)}</span><span class="detail-tag">Viti ${note.year}</span><span class="detail-tag">${escapeHtml(note.type)}</span></div>
    <div class="detail-description">${escapeHtml(note.description)}</div>
    <p class="detail-author">Ndarë nga <strong>${escapeHtml(note.author)}</strong></p>`;
  detailModal.showModal();
}

document.querySelectorAll("[data-open-share]").forEach((button) => button.addEventListener("click", () => shareModal.showModal()));
document.querySelectorAll("[data-close-modal]").forEach((button) => button.addEventListener("click", () => button.closest("dialog").close()));
fieldFilter.addEventListener("change", render);
yearFilter.addEventListener("change", render);
searchInput.addEventListener("input", render);
document.querySelector("#clear-filters").addEventListener("click", resetFilters);
document.querySelector("#empty-clear").addEventListener("click", resetFilters);

notesGrid.addEventListener("click", (event) => {
  const readButton = event.target.closest("[data-read]");
  const saveButton = event.target.closest("[data-save]");
  if (readButton) openDetail(readButton.dataset.read);
  if (saveButton) {
    const id = saveButton.dataset.save;
    if (savedNotes.has(id)) savedNotes.delete(id);
    else savedNotes.add(id);
    localStorage.setItem(savedKey, JSON.stringify([...savedNotes]));
    render();
  }
});

document.querySelector("#share-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const submitButton = form.querySelector('[type="submit"]');
  submitButton.disabled = true;
  const formData = new FormData(form);
  const note = {
    title: formData.get("title").trim(),
    subject: formData.get("subject").trim(),
    field: formData.get("field"),
    year: Number(formData.get("year")),
    type: formData.get("type"),
    description: formData.get("description").trim(),
  };
  try {
    const response = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(note),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || `Serveri u përgjigj me kodin ${response.status}`);
    notes.unshift(result);
    form.reset();
    shareModal.close();
    resetFilters();
    document.querySelector("#materialet").scrollIntoView({ behavior: "smooth" });
    showToast("Materiali yt u publikua. Faleminderit që ndave!");
  } catch (error) {
    console.error("Publikimi i materialit dështoi:", error);
    showToast("Materiali nuk u publikua. Kontrollo lidhjen me serverin dhe provo përsëri.");
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

setupSelects();
render();
loadSharedNotes();
