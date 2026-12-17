const gods = {
  Aphrodite: { color: "#e58da1", mark: "♡", name: "Afrodyta" },
  Ares: { color: "#dd7164", mark: "⚔", name: "Ares" },
  Artemis: { color: "#82a973", mark: "⌁", name: "Artemida" },
  Athena: { color: "#ddc96f", mark: "◈", name: "Atena" },
  Demeter: { color: "#91c9d5", mark: "❄", name: "Demeter" },
  Dionysus: { color: "#c28ec6", mark: "♜", name: "Dionizos" },
  Poseidon: { color: "#6eaed1", mark: "♆", name: "Posejdon" },
  Zeus: { color: "#e7c55e", mark: "ϟ", name: "Zeus" }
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
      `<button class="god-filter" data-god="${id}"><span style="--god-color:${god.color}">${god.mark}</span>${god.name}</button>`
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
          `<span class="deity-badge" style="--god-color:${gods[id].color}" title="${gods[id].name}" role="img" aria-label="${gods[id].name}">${gods[id].mark}</span>`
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
