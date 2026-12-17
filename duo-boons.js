const gods = {
  Aphrodite: {
    color: "#e58da1", name: "Afrodyta",
    art: `<path d="M32 12c-4 7-14 12-14 23a14 14 0 0 0 28 0C46 24 36 19 32 12Z"/><path d="M32 18v30M24 25c5 7 5 15 0 22m16-22c-5 7-5 15 0 22M21 39h22"/>`
  },
  Ares: {
    color: "#dd7164", name: "Ares",
    art: `<path d="M18 37c0-12 6-21 14-26 8 5 14 14 14 26l-8 9H26l-8-9Z"/><path d="M18 34h28M25 46l7 7 7-7M32 11V5m-8 12-5-5m21 5 5-5"/>`
  },
  Artemis: {
    color: "#82a973", name: "Artemida",
    art: `<path d="M22 10c17 7 17 37 0 44M22 10c-4 15 3 29 0 44M22 32l23-15m-9 24 9 6m-9-6 4 10"/>`
  },
  Athena: {
    color: "#ddc96f", name: "Atena",
    art: `<path d="M15 27c4-8 10-12 17-12s13 4 17 12v13c-5 6-11 9-17 9s-12-3-17-9V27Z"/><circle cx="24" cy="31" r="4"/><circle cx="40" cy="31" r="4"/><path d="m29 40 3-4 3 4-3 3-3-3ZM20 16l2-8 10 5 10-5 2 8"/>`
  },
  Demeter: {
    color: "#91c9d5", name: "Demeter",
    art: `<path d="M32 52V12m0 13c-8 0-13-5-14-12 8 0 13 5 14 12Zm0 10c8 0 13-5 14-12-8 0-13 5-14 12Zm0-1c-8 0-13-5-14-12 8 0 13 5 14 12Zm0 11c8 0 13-5 14-12-8 0-13 5-14 12Z"/>`
  },
  Dionysus: {
    color: "#c28ec6", name: "Dionizos",
    art: `<path d="M31 17c-5-8 2-12 9-9-1 6-4 9-9 9Zm0 0c-5-5-12-3-13 3 4 4 9 4 13-3Zm0 0c5-5 12-3 13 3-4 4-9 4-13-3Z"/><circle cx="23" cy="28" r="6"/><circle cx="40" cy="28" r="6"/><circle cx="32" cy="35" r="6"/><circle cx="24" cy="42" r="6"/><circle cx="40" cy="42" r="6"/><circle cx="32" cy="49" r="6"/>`
  },
  Poseidon: {
    color: "#6eaed1", name: "Posejdon",
    art: `<path d="M32 50V12m0 14c-2-9-8-13-15-13 0 9 5 14 15 14m0-1c2-9 8-13 15-13 0 9-5 14-15 14M17 49c5-4 10-4 15 0s10 4 15 0"/>`
  },
  Zeus: {
    color: "#e7c55e", name: "Zeus",
    art: `<path d="M37 8 19 34h12l-4 22 18-27H33l4-21Z"/><path d="M13 18h8m22 27h8"/>`
  }
};

const duos = [
  ["Curse of Longing", "Aphrodite", "Ares", "Klątwa Aresa zadaje obrażenia co sekundę wrogom osłabionym przez Afrodytę."],
  ["Heart Rend", "Aphrodite", "Artemis", "Ataki przeciw osłabionym wrogom zadają większe obrażenia krytyczne."],
  ["Parting Shot", "Aphrodite", "Athena", "Rzut zadaje obrażenia od tyłu, jeśli trafia wrogów w plecy."],
  ["Cold Embrace", "Aphrodite", "Demeter", "Promień Kryształowego Promienia śledzi Zagreusa, zadając większe obrażenia."],
  ["Low Tolerance", "Aphrodite", "Dionysus", "Wrogowie mogą otrzymać więcej ładunków Zatrucia."],
  ["Sweet Nectar", "Aphrodite", "Poseidon", "Kamienie szlachetne zwiększają poziom wszystkich znalezionych darów."],
  ["Smoldering Air", "Aphrodite", "Zeus", "Wskaźnik Wsparcia napełnia się szybciej, ale zatrzymuje się na połowie."],
  ["Hunting Blades", "Ares", "Artemis", "Wir Ostrza Śmierci porusza się szybciej i namierza wrogów."],
  ["Merciful End", "Ares", "Athena", "Odbicie ataku Ateny natychmiast aktywuje Klątwę Zagłady."],
  ["Freezing Vortex", "Ares", "Demeter", "Wir Ostrza zadaje obrażenia częściej, a jego ofiary są spowolnione."],
  ["Curse of Nausea", "Ares", "Dionysus", "Zatrucie zadaje obrażenia częściej."],
  ["Vengeful Mood", "Ares", "Zeus", "Efekty zemsty aktywują się częściej i bez okresu odnowienia."],
  ["Deadly Reversal", "Artemis", "Athena", "Udane odbicie ataku daje krótką szansę na trafienie krytyczne."],
  ["Crystal Clarity", "Artemis", "Demeter", "Kryształowy Promień celuje dokładniej we wrogów i zadaje więcej obrażeń."],
  ["Splitting Headache", "Artemis", "Dionysus", "Każdy ładunek Zatrucia zwiększa szansę na trafienie krytyczne."],
  ["Mirage Shot", "Artemis", "Poseidon", "Rzut wystrzeliwuje dodatkowy pocisk zadający część obrażeń."],
  ["Lightning Rod", "Artemis", "Zeus", "Porzucone kamienie rzutu rażą pobliskich wrogów piorunami."],
  ["Stubborn Roots", "Athena", "Demeter", "Gdy nie masz ładunków Rzutu, stopniowo odzyskujesz zdrowie."],
  ["Lightning Phalanx", "Athena", "Zeus", "Rzut odbija się między wrogami i może trafić ich wielokrotnie."],
  ["Ice Wine", "Demeter", "Dionysus", "Rzut tworzy eksplodującą Chmurę Wina, a jego obrażenia wzrastają."],
  ["Blizzard Shot", "Demeter", "Poseidon", "Rzut porusza się wolniej, przebija wrogów i wywołuje serię wybuchów."],
  ["Cold Fusion", "Demeter", "Zeus", "Porażenie nie znika z wrogów, gdy aktywuje się jego obrażenia."],
  ["Exclusive Access", "Dionysus", "Poseidon", "Wszystkie zdobywane dary mają co najmniej rzadkość Epicką."],
  ["Scintillating Feast", "Dionysus", "Zeus", "Pioruny regularnie uderzają we wrogów wewnątrz Chmury Wina."],
  ["Sea Storm", "Poseidon", "Zeus", "Odrzucenie wroga przez dar Posejdona wywołuje uderzenie pioruna."]
].map(([name, first, second, effect]) => ({ name, first, second, effect }));

let activeGod = "";
const grid = document.getElementById("duoGrid");
const search = document.getElementById("duoSearch");
const filters = document.getElementById("godFilters");

function renderFilters() {
  filters.innerHTML = `<button class="god-filter active" data-god="">Wszyscy bogowie</button>` +
    Object.entries(gods).map(([id, god]) =>
      `<button class="god-filter" data-god="${id}"><span class="god-filter-icon" style="--god-color:${god.color}" aria-hidden="true"><svg viewBox="0 0 64 64">${god.art}</svg></span>${god.name}</button>`
    ).join("");

  filters.querySelectorAll(".god-filter").forEach(button => {
    button.addEventListener("click", () => {
      activeGod = button.dataset.god;
      filters.querySelectorAll(".god-filter").forEach(item => item.classList.toggle("active", item === button));
      renderDuos();
    });
  });
}

function renderDuos() {
  const term = search.value.trim().toLocaleLowerCase("pl");
  const visible = duos.filter(duo => {
    const godNames = `${gods[duo.first].name} ${gods[duo.second].name}`;
    const matchesGod = !activeGod || duo.first === activeGod || duo.second === activeGod;
    const matchesSearch = `${duo.name} ${duo.first} ${duo.second} ${godNames} ${duo.effect}`
      .toLocaleLowerCase("pl").includes(term);
    return matchesGod && matchesSearch;
  });

  document.getElementById("duoCount").textContent = `${visible.length} z ${duos.length} duo-boonów`;
  grid.innerHTML = visible.length ? visible.map(duo => `
    <article class="duo-card">
      <div class="duo-pair" aria-label="${gods[duo.first].name} i ${gods[duo.second].name}">
        ${[duo.first, duo.second].map(id =>
          `<span class="deity-badge" style="--god-color:${gods[id].color}" title="${gods[id].name}" role="img" aria-label="${gods[id].name}"><svg viewBox="0 0 64 64" aria-hidden="true">${gods[id].art}</svg></span>`
        ).join('<span class="pair-plus" aria-hidden="true">+</span>')}
      </div>
      <p class="duo-gods">${gods[duo.first].name} <span>×</span> ${gods[duo.second].name}</p>
      <h2>${duo.name}</h2>
      <p class="duo-effect">${duo.effect}</p>
      <span class="duo-tag">Duo boon</span>
    </article>
  `).join("") : `<p class="no-duos">Nie znaleziono duo-boonów dla tego wyszukiwania.</p>`;
}

search.addEventListener("input", renderDuos);
renderFilters();
renderDuos();
