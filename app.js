const weapons = [
  {
    id: "blade",
    name: "Stygian Blade",
    short: "Sztygia",
    mark: "S",
    kicker: "OSTRY KONIEC KONFLIKTU",
    subtitle: "Stygian Blade",
    description: "Miecz Zagreusa, oręż zbalansowany pomiędzy szybkim przeładowaniem a potężnym atakiem specjalnym. Najlepiej uderza w szerokim łuku i dobrze radzi sobie z dowolnym stylem gry.",
    stats: [["Styl", "Zbalansowany"], ["Zasięg", "Średni"], ["Tempo", "Szybki"]],
    art: "blade",
    builds: [
      { name: "Ciosy Arturiana", level: "Meta", difficulty: "meta", desc: "Artykułowany przebój z potężnymi podrywami.", boons: [["Ares","Ares"],["D","Demeter"],["Z","Zeus"]], aspect: "Aspect of Arthur", keep: "Stygian Blade", hammer: "Super Nova", core: "Blade Rift / Urgent Retreat", tips: "Celuj atakiem w przeciwników za łukiem, a Cast zostaw na kontrolowanie grupy." },
      { name: "Boski Płomień", level: "Łatwy", difficulty: "easy", desc: "Niezawodne obrażenia od efektów i podpaleń.", boons: [["A","Artemis"],["D","Demeter"],["P","Poseidon"]], aspect: "Aspect of Zagreus", keep: "Myrmidon Bracer", hammer: "Flurry Jab", core: "Wave of Ice / Heartbreak Strike", tips: "Trzymaj dystans i korzystaj z szybkiego specjalnego, gdy znajdziesz się w tłumie." },
      { name: "Kręt Uch", level: "Zaawansowany", difficulty: "meta", desc: "Wirujący cast i potężne obrażenia obszarowe.", boons: [["Z","Zeus"],["P","Poseidon"],["Ares","Ares"]], aspect: "Aspect of Gilgamesh", keep: "Keepsake of Megaera", hammer: "Charged Skewer", core: "Lightning / Vortex", tips: "Uderzaj serią normalnych ataków, by gromadzić Doom i Lightning w jednej strefie." }
    ]
  },
  {
    id: "bow",
    name: "Heart-Seeking Bow",
    short: "Łuk",
    mark: "B",
    kicker: "DZIEWIĘĆ SERC NA OGNIU",
    subtitle: "Heart-Seeking Bow",
    description: "Coronacht pozwala walczyć z pełnego dystansu i zatrzymywać ataki bez ryzyka. W odpowiednich rękach Cast i Deadly Strike zamieniają łuk w precyzyjną maszynę.",
    stats: [["Styl", "Dystansowy"], ["Zasięg", "Duży"], ["Tempo", "Kontrolowany"]],
    art: "bow",
    builds: [
      { name: "Strzały Artemidy", level: "Meta", difficulty: "meta", desc: "Wysoki crit, odcinanie dystansu i szybkie kille.", boons: [["A","Artemis"],["D","Demeter"],["H","Hermes"]], aspect: "Aspect of Artemis", keep: "Blood-Filled Vial", hammer: "Twin Shot", core: "Deadly Strike / Exit Wounds", tips: "Ładuj strzały maksymalnie i unikaj walki w zwarciu dzięki doskonałemu zasięgowi." },
      { name: "Burza Ateny", level: "Łatwy", difficulty: "easy", desc: "Główny atak łączy się z obszarowym efektem.", boons: [["Ath","Athena"],["Z","Zeus"],["D","Dionysus"]], aspect: "Aspect of Chiron", keep: "Lucky Tooth", hammer: "Chain Shot", core: "Lightning Reflex / Divine Strike", tips: "Strzały odbijają się po trafieniu; ustaw ich trajektorię tak, by przechodziły przez wielu przeciwników." },
      { name: "Ukąszenie Dioda", level: "Kampanijny", difficulty: "meta", desc: "Cast zadaje obrażenia i skupia tłumy.", boons: [["P","Poseidon"],["D","Dionysus"],["H","Hermes"]], aspect: "Aspect of Rama", keep: "Chthonic Coin Purse", hammer: "Sniper Shot", core: "Flood Shot / Hangover", tips: "Zostaw Casty przed szybkim ładowaniem strzał. Emanacje synergia z Rama dostrzega krytyki." }
    ]
  },
  {
    id: "spear",
    name: "Eternal Spear",
    short: "Włócznia",
    mark: "E",
    kicker: "RZUCANA TWIERDZA",
    subtitle: "Eternal Spear",
    description: "Varatha oferuje wyjątkową elastyczność — serię trafień, rzut na dystans i natychmiastowy powrót. Idealna do precyzyjnych ataków i kontroli pola.",
    stats: [["Styl", "Wszechstronny"], ["Zasięg", "Duży"], ["Tempo", "Rzuty"]],
    art: "spear",
    builds: [
      { name: "Gromowa Lanca", level: "Meta", difficulty: "meta", desc: "Rzuty osadzają się w łożysku, a Zeus dominuje.", boons: [["Z","Zeus"],["A","Ares"],["H","Hermes"]], aspect: "Aspect of Guan Yu", keep: "Cosmic Egg", hammer: "Charged Skewer", core: "Thunder Rush / Lightning Reflex", tips: "Rzuć włócznię i natychmiast się od niej oddalaj, by keep ją aktywną bez ryzyka." },
      { name: "Wir Posejdona", level: "Łatwy", difficulty: "easy", desc: "Odpychanie przeciwników i obszarowe Knockback.", boons: [["P","Poseidon"],["D","Demeter"],["A","Ares"]], aspect: "Aspect of Achilles", keep: "Chthonic Coin Purse", hammer: "Flurry Jab", core: "Tidal Dash / Freezing Vortex", tips: "Wyrzucaj przeciwników na ściany i w Cast, wykorzystując Knockback do izolacji." },
      { name: "Krysztalowy Sułtan", level: "Kontrola", difficulty: "easy", desc: "Freeze i wybuchy pomagają ocalić zdrowie.", boons: [["D","Demeter"],["A","Ares"],["P","Poseidon"]], aspect: "Aspect of Hades", keep: "Eternal Rose", hammer: "Chain Skewer", core: "Ice Strike / Crystal Clarity", tips: "Specjal może mrozić rozproszonych przeciwników, podczas gdy normalne ataki ściągają Cast." }
    ]
  },
  {
    id: "shield",
    name: "Shield of Chaos",
    short: "Tarcza",
    nameFull: "Shield of Chaos",
    mark: "C",
    kicker: "NIEUSTĘPLIWA OBRONA",
    subtitle: "Shield of Chaos",
    description: "Aegis oferuje potężne Charge Attacks i taktykę wykorzystującą rzut tarczą. Jej solidna obrona pozwala agresywnie budować koło, Dash i Cast.",
    stats: [["Styl", "Tankowy"], ["Zasięg", "Średni"], ["Tempo", "Mocny"]],
    art: "shield",
    builds: [
      { name: "Beast Kill Shot", level: "Meta", difficulty: "meta", desc: "Wgrywający ładunek w Cast i szybkie przełamania.", boons: [["A","Ares"],["D","Dionysus"],["Z","Zeus"]], aspect: "Aspect of Beowulf", keep: "Lucky Tooth", hammer: "Charged Shot", core: "Doom / Curse", tips: "Trzymaj tarczę przy sobie i wystrzeliwuj ją dopiero, gdy przeciwnicy są zgrupowani." },
      { name: "Posejdoński Dach", level: "Łatwy", difficulty: "easy", desc: "Knockback robi sobie miejsce i niszczy osłony.", boons: [["P","Poseidon"],["Z","Zeus"],["H","Hermes"]], aspect: "Aspect of Zeus", keep: "Myrmidon Bracer", hammer: "Dashing Wallop", core: "Flood Tide / Thunder Dash", tips: "Ładuj atak podczas biegu i odpychaj przeciwników w kierunku Castu lub ściany." },
      { name: "Zimowy Młyn", level: "Kontrola", difficulty: "easy", desc: "Demeter i Dionizos tworzą długi, kontrolowany run.", boons: [["D","Demeter"],["Dio","Dionysus"],["H","Hermes"]], aspect: "Aspect of Chaos", keep: "Skeletal Lute", hammer: "Ferocious Guard", core: "Ice Strike / Hangover", tips: "Używaj specjalnego ataku do zamrażania, a tarczy do wyczyszczenia wyższych fal." }
    ]
  },
  {
    id: "rail",
    name: "Adamant Rail",
    short: "Rewolwer",
    mark: "R",
    kicker: "PIERWSZA FALA",
    subtitle: "Adamant Rail",
    description: "Ergonomia i tempo Adamant Rail pozwalają opanować tłumy bez względu na to, w którym miejscu Areny się znajdujesz. Wymaga pamięci o przeładowaniu.",
    stats: [["Styl", "Szybkostrzelny"], ["Zasięg", "Średni"], ["Tempo", "Intensywny"]],
    art: "rail",
    builds: [
      { name: "Promieniowanie Erisa", level: "Meta", difficulty: "meta", desc: "Wybuchy i cast tworzą obszarową burzę.", boons: [["Ares","Ares"],["Z","Zeus"],["H","Hermes"]], aspect: "Aspect of Eris", keep: "Shattered Shackle", hammer: "Rocket Bomb", core: "Crushing / Blitz", tips: "Strzelaj seriami w Vortex i szykuj specjalny na wyjście przeciwników z tłumu." },
      { name: "Burza Hestii", level: "Łatwy", difficulty: "easy", desc: "Łatwa synchro z Castem i szybkim strzelaniem.", boons: [["Z","Zeus"],["A","Artemis"],["D","Demeter"]], aspect: "Aspect of Hestia", keep: "Black Shawl", hammer: "Hazard Bomb", core: "Lightning / Deadly", tips: "Traktuj każdy Reload jako moment na Dash i zmianę pozycji." },
      { name: "Fala Charonu", level: "Finansowy", difficulty: "meta", desc: "Kupowanie dróg i dodatki z obszaru Castu.", boons: [["P","Poseidon"],["D","Dionysus"],["H","Hermes"]], aspect: "Aspect of Lucifer", keep: "Chthonic Coin Purse", hammer: "Explosive Fire", core: "Flood / Hangover", tips: "Planuj Casty w punktach przecięcia fal i wykorzystuj Cast jako stacjonarną obronę." }
    ]
  },
  {
    id: "fists",
    name: "Twin Fists",
    short: "Pięści",
    mark: "F",
    kicker: "BLIŻSZY POJEDYNEK",
    subtitle: "Twin Fists of Malphon",
    description: "Błyskawiczne uderzenia, liczne ucieczki i potężne ataki specjalne. Wymaga przewidywania, ale nagradza agresję i bliski dystans.",
    stats: [["Styl", "Agresywny"], ["Zasięg", "Krótki"], ["Tempo", "Bardzo szybki"]],
    art: "fists",
    builds: [
      { name: "Pięść Talosu", level: "Meta", difficulty: "meta", desc: "Potężny special i Dash wykorzystują atak wokół osi.", boons: [["Z","Zeus"],["Ares","Ares"],["H","Hermes"]], aspect: "Aspect of Talos", keep: "Blood-Filled Vial", hammer: "Rolling Knuckle", core: "Lightning Reflex / Vortex", tips: "Magnes specjalny przyciąga przeciwników do ciebie — używaj go po strzale Cast." },
      { name: "Gniew Artemidy", level: "Łatwy", difficulty: "easy", desc: "Crit od pięści i Deadly Strike utrzymują tempo.", boons: [["A","Artemis"],["D","Dionysus"],["H","Hermes"]], aspect: "Aspect of Demeter", keep: "Skeletal Lute", hammer: "Quake Cutter", core: "Deadly Strike / Hangover", tips: "Atakuj z boku i szybciej zmieniaj cele, by liczba Critów rosła bez przerw." },
      { name: "Mroźny Młyn", level: "Kontrola", difficulty: "meta", desc: "Demeter i Cast tworzą zamrożenie i Doom.", boons: [["D","Demeter"],["Ares","Ares"],["P","Poseidon"]], aspect: "Aspect of Zagreus", keep: "Luck Tooth", hammer: "Flying Cutter", core: "Frost Strike / Crystal", tips: "Łącz biegły Special z Castem, a normalne ataki używaj, by utrzymać Freeze na bossach." }
    ]
  }
];

const icons = {
  blade: `<svg viewBox="0 0 180 180" fill="none"><path d="M86 150 76 135l8-91 7-15 7 15 8 91-10 15Z" fill="#9da89b" opacity=".9"/><path d="m91 29 5 104M84 44l-7 88m19-88 7 88" stroke="#d8cba6" stroke-width="2"/><path d="M62 139c13-5 45-5 58 0l-5 8H67Z" fill="#b99b54"/><circle cx="91" cy="120" r="7" fill="#1b2a24" stroke="#d0b264"/></svg>`,
  bow: `<svg viewBox="0 0 180 180" fill="none"><path d="M55 18c82 38 82 106 0 144" stroke="#bdad79" stroke-width="7"/><path d="M57 19c-15 45 5 91-3 142" stroke="#4c5d50" stroke-width="3"/><path d="M55 20 125 90 54 160" stroke="#d8c994" stroke-width="2"/><path  d="m121 90 14-14v28Z" fill="#b99b54"/><circle cx="55" cy="90" r="5" fill="#d8c994"/></svg>`,
  spear: `<svg viewBox="0 0 180 180" fill="none"><path d="M90 24 113 63 90 56 67 63Z" fill="#b4bba7"/><path d="M90 55v103" stroke="#cbbd8a" stroke-width="9"/><path d="M90 55v103" stroke="#728078" stroke-width="3"/><path  d="m67 63 23-39 23 39-23-10Z" stroke="#dfd2a5" stroke-width="2"/><circle cx="90" cy="137" r="7" fill="#1b2a24" stroke="#c5a958"/></svg>`,
  shield: `<svg viewBox="0 0 180 180" fill="none"><path d="M90 20c29 22 50 25 50 25v48c0 37-24 58-50 67-26-9-50-30-50-67V45c0 0 21-3 50-25Z" fill="#879689" opacity=".9"/><path d="M90 20c29 22 50 25 50 25v48c0 37-24 58-50 67-26-9-50-30-50-67V45c0 0 21-3 50-25Z" stroke="#d1bd7a" stroke-width="4"/><circle cx="90" cy="88" r="28" fill="#1b2a24" stroke="#b89d58" stroke-width="3"/><path d="m90 64 7 17 18 7-18 7-7 17-7-17-18-7 18-7Z" fill="#d0b760"/></svg>`,
  rail: `<svg viewBox="0 0 180 180" fill="none"><path d="M38 72h92l24 18-25 20H38Z" fill="#87958a" stroke="#d1bd7a" stroke-width="3"/><path d="m55 110 8 43h19l-2-43M122 72l12-27h12l-5 37" stroke="#b9b999" stroke-width="8"/><circle cx="92" cy="91" r="10" fill="#26372f" stroke="#ccb765" stroke-width="3"/><path d="M38 72H24v38h31" stroke="#9aa69a" stroke-width="5"/></svg>`,
  fists: `<svg viewBox="0 0 180 180" fill="none"><path d="M51 55c-13 3-20 15-17 28l8 43c3 14 20 20 30 11l11-11-10-67Z" fill="#8e9b90" stroke="#d1bd7a" stroke-width="3"/><path d="M129 55c13 3 20 15 17 28l-8 43c-3 14-20 20-30 11l-11-11 10-67Z" fill="#8e9b90" stroke="#d1bd7a" stroke-width="3"/><path d="M42 91h38m20 0h38M60 69l12 59m48-59-12 59" stroke="#5d6d62" stroke-width="3"/><circle cx="90" cy="90" r="13" fill="#26372f" stroke="#bfa757" stroke-width="3"/></svg>`
};

const boonGlyphs = {
  ares: `<path d="M7 17 17 7m-8 0h8v8M6 6l12 12"/>`,
  artemis: `<path d="M7 4c11 4 11 12 0 16M7 4c-2 5 1 11 0 16m0-10 11-5m-4 9 4 2m-4-2 2 4"/>`,
  athena: `<path d="M12 3 20 7v5c0 5-4 8-8 10-4-2-8-5-8-10V7l8-4Z"/><path d="M8 12c2-3 6-3 8 0-2 3-6 3-8 0Zm4 0h.01"/>`,
  demeter: `<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9 4l3 3 3-3m-6 16 3-3 3 3m5-12-4 1 1 4M4 16l4-1-1-4"/>`,
  dionysus: `<path d="M7 4h10l-1 5c0 2-2 3-4 3s-4-1-4-3L7 4Zm5 8v7m-4 2h8m-8-6 3-2 3 2"/>`,
  hermes: `<path d="M4 10c4-5 8-5 12 0l4 4c-4-1-7 0-9 4l-2-4-5-4Zm3-5 2-2 3 4m5 1 3-1-1 4"/>`,
  poseidon: `<path d="M12 3v14m-6-9c0 3 2 5 6 5s6-2 6-5M8 5l4-3 4 3M5 19c2-2 4-2 7 0s5 2 7 0"/>`,
  zeus: `<path d="M14 2 6 13h6l-2 9 8-12h-6l2-8Z"/>`
};

function renderBoonIcon(name) {
  const deity = name.toLowerCase();
  const glyph = boonGlyphs[deity] || `<circle cx="12" cy="12" r="8"/><path d="M12 7v10m-5-5h10"/>`;
  return `<span class="boon-item"><span class="boon-icon ${deity}" role="img" aria-label="${name}"><svg viewBox="0 0 24 24" aria-hidden="true">${glyph}</svg></span><span class="boon-name">${name}</span></span>`;
}

let activeWeapon = weapons[0];
let activeDifficulty = "all";

const nav = document.getElementById("weaponNav");
const grid = document.getElementById("buildGrid");

function renderNav() {
  nav.innerHTML = weapons.map(w => `
    <button class="weapon-nav-item ${w.id === activeWeapon.id ? "active" : ""}" data-id="${w.id}" title="${w.name}">
      <span class="weapon-icon">${w.mark}</span><span>${w.short}</span>
    </button>
  `).join("");
  document.querySelectorAll(".weapon-nav-item").forEach(button => {
    button.addEventListener("click", () => selectWeapon(button.dataset.id));
  });
}

function selectWeapon(id) {
  activeWeapon = weapons.find(w => w.id === id);
  document.getElementById("pageTitle").textContent = activeWeapon.name;
  document.getElementById("weaponCrumb").textContent = activeWeapon.name;
  document.getElementById("weaponKicker").textContent = activeWeapon.kicker;
  document.getElementById("weaponSubtitle").textContent = activeWeapon.subtitle;
  document.getElementById("weaponDescription").textContent = activeWeapon.description;
  document.getElementById("weaponArt").innerHTML = icons[activeWeapon.art];
  document.getElementById("weaponStats").innerHTML = activeWeapon.stats.map(s =>
    `<div class="stat"><span>${s[0]}</span><strong><i></i>${s[1]}</strong></div>`
  ).join("");
  renderNav();
  renderBuilds();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderBuilds() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const builds = activeWeapon.builds.filter(build => {
    const matchesDifficulty = activeDifficulty === "all" || build.difficulty === activeDifficulty;
    const matchesQuery = !query || `${build.name} ${build.desc} ${build.aspect}`.toLowerCase().includes(query);
    return matchesDifficulty && matchesQuery;
  });

  grid.innerHTML = builds.length ? builds.map((build, index) => `
    <article class="build-card" data-index="${activeWeapon.builds.indexOf(build)}">
      <div class="card-top">
        <span class="tag">${build.level}</span>
        <span class="difficulty">${build.difficulty === "meta" ? "Meta" : "Przystępny"}<i></i></span>
      </div>
      <h4>${build.name}</h4>
      <p>${build.desc}</p>
      <div class="boon-row">
        ${build.boons.map(([, name]) => renderBoonIcon(name)).join("")}
      </div>
    </article>
  `).join("") : `<p style="color:#89968e;font-size:12px">Nie znaleziono buildów.</p>`;

  document.querySelectorAll(".build-card").forEach(card => {
    card.addEventListener("click", () => openBuild(Number(card.dataset.index)));
  });
}

function openBuild(index) {
  const build = activeWeapon.builds[index];
  const dialog = document.getElementById("buildDialog");
  document.getElementById("dialogContent").innerHTML = `
    <div class="dialog-content">
      <p class="dialog-kicker">${activeWeapon.name} / ${build.level}</p>
      <h2>${build.name}</h2>
      <p style="color:#98a69e;font-size:11px;line-height:1.7">${build.desc}</p>
      <div class="boon-row dialog-boons">${build.boons.map(([, name]) => renderBoonIcon(name)).join("")}</div>
      <div class="dialog-list">
        <div class="dialog-row"><strong>Aspekt</strong><span>${build.aspect}</span></div>
        <div class="dialog-row"><strong>Hammer</strong><span>${build.hammer}</span></div>
        <div class="dialog-row"><strong>Pamiątka</strong><span>${build.keep}</span></div>
        <div class="dialog-row"><strong>Core Boons</strong><span>${build.core}</span></div>
        <div class="dialog-row"><strong>Strategia</strong><span>${build.tips}</span></div>
      </div>
    </div>
  `;
  dialog.showModal();
}

document.getElementById("dialogClose").addEventListener("click", () => document.getElementById("buildDialog").close());
document.getElementById("buildDialog").addEventListener("click", event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});

document.querySelectorAll(".difficulty-tabs button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".difficulty-tabs button").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    activeDifficulty = button.dataset.difficulty;
    renderBuilds();
  });
});

document.getElementById("searchInput").addEventListener("input", renderBuilds);
document.getElementById("randomBuild").addEventListener("click", () => {
  const random = weapons[Math.floor(Math.random() * weapons.length)];
  selectWeapon(random.id);
  const build = random.builds[Math.floor(Math.random() * random.builds.length)];
  openBuild(random.builds.indexOf(build));
});
document.getElementById("themeButton").addEventListener("click", () => document.body.classList.toggle("light"));

selectWeapon("blade");
