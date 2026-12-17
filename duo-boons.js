const gods = {
  Aphrodite: {
    color: "#e58da1", name: "Afrodyta",
    art: `<path d="M8 62c3-12 13-18 24-18s21 6 24 18Z" fill="#6d4054"/><path d="M24 43h16v13H24z" fill="#e7ae9c"/><path d="M17 25c0-14 8-20 17-20 10 0 16 8 15 20l-3 19-9 10H26l-8-12Z" fill="#68445b"/><path d="M20 24c1-10 7-16 15-16 8 0 13 5 14 14-4-1-8-4-10-9-4 6-10 9-19 11Z" fill="#d8ae68"/><path d="M21 25c-2 8-1 18 5 25l5 4-6-14 1-13Zm26 0c2 8 1 18-5 25l-5 4 6-14-1-13Z" fill="#d8ae68"/><path d="M25 29h7m8 0h6m-15 0 2 2m9-2-2 2m-5 4 2 5 2-5m-6 10c3 2 6 2 9 0" fill="none" stroke="#573747" stroke-width="1.5" stroke-linecap="round"/><circle cx="32" cy="14" r="2" fill="#f3d9a1"/><circle cx="26" cy="12" r="1.5" fill="#f3d9a1"/><circle cx="38" cy="12" r="1.5" fill="#f3d9a1"/>`
  },
  Ares: {
    color: "#dd7164", name: "Ares",
    art: `<path d="M7 63c3-13 13-19 25-19s22 6 25 19Z" fill="#59404a"/><path d="M25 42h14v14H25z" fill="#bd8266"/><path d="M18 25c0-11 6-18 14-18s14 7 14 18l-3 15-7 12H27l-7-12Z" fill="#bd8266"/><path d="M13 25c0-15 8-22 19-22s19 8 19 22l-7-7-5-9-7 9-11 6-2 12Z" fill="#6b7371" stroke="#dfbd79" stroke-width="2"/><path d="m13 24 19-7 19 7m-20-7V5m-8 24h7m8 0h7m-14 2 2 2m8-2-2 2m-9 10c5 5 11 5 16 0m-16-2v9m8-9v11m8-11v9" fill="none" stroke="#45383b" stroke-width="1.7" stroke-linecap="round"/><path d="M19 54h26l9 9H10Z" fill="#81545a"/>`
  },
  Artemis: {
    color: "#82a973", name: "Artemida",
    art: `<path d="M7 63c3-13 13-19 25-19s22 6 25 19Z" fill="#49614e"/><path d="M25 43h14v13H25z" fill="#c99573"/><path d="M18 25c0-12 6-19 14-19s14 7 14 19l-3 17-7 10H28l-7-10Z" fill="#c99573"/><path d="M17 24C17 10 24 4 33 4c10 0 16 8 15 21-4-4-7-9-8-15-5 7-12 11-23 14Z" fill="#513f36"/><path d="M20 25c0 12 3 21 9 27l-5-15 1-12Zm26 0c0 12-3 21-9 27l5-15-1-12Z" fill="#513f36"/><path d="M24 29h7m9 0h6m-14 1 2 2m8-2-2 2m-8 5 2 5 2-5m-6 9c3 2 6 2 9 0" fill="none" stroke="#65483d" stroke-width="1.5" stroke-linecap="round"/><path d="M23 13c6-6 14-6 20 0" fill="none" stroke="#d8c17a" stroke-width="2"/><path d="M43 10a6 6 0 1 0 7 8 7 7 0 0 1-7-8Z" fill="#eddaa1"/>`
  },
  Athena: {
    color: "#ddc96f", name: "Atena",
    art: `<path d="M7 63c3-13 13-19 25-19s22 6 25 19Z" fill="#66706d"/><path d="M25 42h14v14H25z" fill="#e0b895"/><path d="M18 25c0-12 6-19 14-19s14 7 14 19l-3 17-7 10H28l-7-10Z" fill="#e0b895"/><path d="M13 27 16 9l8 5 8-8 8 8 8-5 3 18-8-8-5-9-6 8-11 4Z" fill="#c5a85f" stroke="#e9d691" stroke-width="1.5"/><path d="M22 18c6-10 18-12 26-1" fill="none" stroke="#f0dfa0" stroke-width="2"/><path d="M24 30h7m9 0h6m-14 1 2 2m8-2-2 2m-8 5 2 4 2-4m-6 8c3 2 6 2 9 0" fill="none" stroke="#735d4d" stroke-width="1.5" stroke-linecap="round"/><path d="M20 54h24l10 9H10Z" fill="#8a7753"/>`
  },
  Demeter: {
    color: "#91c9d5", name: "Demeter",
    art: `<path d="M7 63c3-13 13-19 25-19s22 6 25 19Z" fill="#688d91"/><path d="M25 42h14v14H25z" fill="#d6b398"/><path d="M17 26c0-13 7-20 16-20s16 7 16 20l-4 17-7 10H28l-7-10Z" fill="#d6b398"/><path d="M16 28c-1-17 6-24 17-24s18 8 16 25l-7-9-3-9-7 9-11 5Z" fill="#e5e0d1"/><path d="M21 28c0 13 3 21 10 27l-5-16V26Zm23 0c0 13-3 21-10 27l5-16V26Z" fill="#e5e0d1"/><path d="M23 31h7m10 0h6m-14 1 2 2m8-2-2 2m-8 5 2 4 2-4m-7 8c4 2 8 2 12 0" fill="none" stroke="#79675b" stroke-width="1.5" stroke-linecap="round"/><path d="M18 17c5-7 9-9 14-9m14 9c-5-7-9-9-14-9" fill="none" stroke="#c1a961" stroke-width="2"/><path d="M24 54h16l14 9H10Z" fill="#8eaa8b"/>`
  },
  Dionysus: {
    color: "#c28ec6", name: "Dionizos",
    art: `<path d="M7 63c3-13 13-19 25-19s22 6 25 19Z" fill="#69516f"/><path d="M25 42h14v14H25z" fill="#dcae8c"/><path d="M18 25c0-12 6-19 14-19s14 7 14 19l-3 17-7 10H28l-7-10Z" fill="#dcae8c"/><path d="M18 25c-1-13 5-21 14-21 9 0 16 8 14 21l-7-8-7-9-6 10Z" fill="#5a4160"/><path d="M21 24c2-7 4-11 8-14m-5 17c2 9 5 13 8 17m10-20c-2 9-5 13-8 17" fill="none" stroke="#8f6c91" stroke-width="3" stroke-linecap="round"/><path d="M24 30h7m9 0h6m-14 1 2 2m8-2-2 2m-8 5 2 4 2-4m-6 8c3 2 6 2 9 0" fill="none" stroke="#765448" stroke-width="1.5" stroke-linecap="round"/><circle cx="18" cy="16" r="3" fill="#aa5272"/><circle cx="47" cy="13" r="3" fill="#aa5272"/><circle cx="32" cy="10" r="3" fill="#aa5272"/><path d="M17 15c3-4 7-6 11-6m8 0c4 0 8 2 11 6" fill="none" stroke="#91a96d" stroke-width="2"/>`
  },
  Poseidon: {
    color: "#6eaed1", name: "Posejdon",
    art: `<path d="M6 63c3-12 13-18 26-18s23 6 26 18Z" fill="#446c83"/><path d="M25 42h14v13H25z" fill="#bb9276"/><path d="M17 24c0-12 6-19 15-19s15 7 15 19l-4 18-7 11H28l-7-11Z" fill="#bb9276"/><path d="M18 26c-2-14 3-22 14-22s17 8 14 22l-8-11-6-8-7 9Z" fill="#e0dfd1"/><path d="M21 28c0 14 5 22 11 26 6-4 11-12 11-26l-5-6-6 7-6-7Z" fill="#d5d3c7"/><path d="M22 31h7m11 0h6m-14 1 2 2m8-2-2 2m-9 5 3 3 3-3m-12 4 5 7m15-7-5 7" fill="none" stroke="#6e5347" stroke-width="1.7" stroke-linecap="round"/><path d="M11 16V4m0 5C8 5 5 5 3 6c1 4 4 5 8 5m0-2c2-4 5-5 8-4-1 4-4 6-8 6" fill="none" stroke="#a9d8e2" stroke-width="2"/>`
  },
  Zeus: {
    color: "#e7c55e", name: "Zeus",
    art: `<path d="M6 63c3-13 13-19 26-19s23 6 26 19Z" fill="#686879"/><path d="M25 41h14v15H25z" fill="#d8b695"/><path d="M17 23c0-13 6-20 15-20s15 7 15 20l-4 16-7 14H28L21 39Z" fill="#d8b695"/><path d="M17 24C14 9 21 3 32 3s18 6 15 21l-8-10-7-7-7 9Z" fill="#ded8ca"/><path d="M20 29c0 12 4 23 12 28 8-5 12-16 12-28l-6-5-6 6-6-6Z" fill="#ded8ca"/><path d="M22 31h7m11 0h6m-14 1 2 2m8-2-2 2m-9 5 3 3 3-3m-13 4 6 10m17-10-6 10" fill="none" stroke="#756052" stroke-width="1.6" stroke-linecap="round"/><path d="m44 8-7 9h6l-4 8 10-12h-6l3-5Z" fill="#efcf72"/>`
  },
  Hermes: {
    color: "#e2a966", name: "Hermes",
    art: `<path d="M7 63c3-13 13-19 25-19s22 6 25 19Z" fill="#58756c"/><path d="M25 42h14v14H25z" fill="#d7a982"/><path d="M18 25c0-12 6-19 14-19s14 7 14 19l-3 17-7 10H28l-7-10Z" fill="#d7a982"/><path d="M18 23c0-12 5-18 14-18s14 6 14 18l-7-6-7-9-7 9Z" fill="#704f3c"/><path d="M20 15 13 8l2 12m29-5 7-7-2 12" fill="none" stroke="#e2c36d" stroke-width="2"/><path d="M23 30h7m10 0h6m-14 1 2 2m8-2-2 2m-8 5 2 4 2-4m-6 8c3 2 6 2 9 0" fill="none" stroke="#725445" stroke-width="1.5" stroke-linecap="round"/>`
  }
};

const duos = [
  ["Curse of Longing", "Aphrodite", "Ares", "Klątwa Aresa zadaje obrażenia co sekundę wrogom osłabionym przez Afrodytę."],
  ["Heart Rend", "Aphrodite", "Artemis", "Ataki przeciw osłabionym wrogom zadają większe obrażenia krytyczne."],
  ["Parting Shot", "Aphrodite", "Athena", "Rzut zadaje obrażenia od tyłu, jeśli trafia wrogów w plecy."],
  ["Cold Embrace", "Aphrodite", "Demeter", "Promień Kryształowego Promienia śledzi Zagreusa, zadając większe obrażenia."],
  ["Low Tolerance", "Aphrodite", "Dionysus", "Wrogowie mogą otrzymać więcej ładunków Zatrucia."],
  ["Sweet Nectar", "Aphrodite", "Poseidon", "Granaty Mocy skuteczniej podnoszą poziom zdobytych darów."],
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
  ["Sea Storm", "Poseidon", "Zeus", "Odrzucenie wroga przez dar Posejdona wywołuje uderzenie pioruna."],
  ["Unhealthy Fixation", "Aphrodite", "Hermes", "Osłabienie może zauroczyć przeciwnika na krótki czas."],
  ["Curse of Drowning", "Ares", "Poseidon", "Rzut Posejdona zamienia się w serię fal wokół Zagreusa."],
  ["Unshakable Mettle", "Athena", "Poseidon", "Nie można cię ogłuszyć, a bossowie zadają mniej obrażeń."],
  ["Calculated Risk", "Athena", "Hermes", "Pociski przeciwników poruszają się wolniej."],
  ["Huge Catch", "Poseidon", "Hermes", "Łowiska pojawiają się znacznie częściej."]
].map(([name, first, second, effect]) => ({ name, first, second, effect }));

const legendaryBoons = [
  ["Vicious Cycle", "Ares", "Wir Ostrza zadaje coraz większe obrażenia przy kolejnych trafieniach."],
  ["Fully Loaded", "Artemis", "Zwiększa liczbę dostępnych ładunków Rzutu."],
  ["Divine Protection", "Athena", "Otrzymujesz osłonę, która co jakiś czas niweluje trafienie."],
  ["Winter Harvest", "Demeter", "Silnie wychłodzeni przeciwnicy pękają przy niskim poziomie zdrowia."],
  ["Black Out", "Dionysus", "Zatruci w Chmurze Wina otrzymują dodatkowe obrażenia."],
  ["Splitting Bolt", "Zeus", "Błyskawice wywołują dodatkowe, odbijające się wyładowanie."],
  ["Greater Recall", "Hermes", "Kamienie Rzutu same wracają do Zagreusa."],
  ["Bad News", "Hermes", "Pierwsze trafienie wroga bez wbitego Kamienia Rzutu zadaje dodatkowe obrażenia."]
].map(([name, god, effect]) => ({ name, god, effect }));

const matrixOrder = ["Aphrodite", "Ares", "Artemis", "Athena", "Demeter", "Dionysus", "Poseidon", "Zeus", "Hermes"];
let activeGod = "";
const grid = document.getElementById("duoGrid");
const search = document.getElementById("duoSearch");
const filters = document.getElementById("godFilters");
const matrix = document.getElementById("duoMatrix");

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
      <span class="duo-tag">Dar łączony</span>
    </article>
  `).join("") : `<p class="no-duos">Nie znaleziono duo-boonów dla tego wyszukiwania.</p>`;
}

function godPortrait(id, small = false) {
  const god = gods[id];
  return `<span class="${small ? "matrix-portrait" : "deity-badge"}" style="--god-color:${god.color}" role="img" aria-label="${god.name}"><svg viewBox="0 0 64 64" aria-hidden="true">${god.art}</svg></span>`;
}

function renderMatrix() {
  const pairs = new Map(duos.map(duo => [[duo.first, duo.second].sort().join("|"), duo]));
  const legends = new Map();
  legendaryBoons.forEach(boon => {
    legends.set(boon.god, [...(legends.get(boon.god) || []), boon]);
  });
  const header = `<thead><tr><th scope="col">Bóg</th>${matrixOrder.map(id =>
    `<th scope="col"><span class="matrix-god">${godPortrait(id, true)}<span>${gods[id].name}</span></span></th>`
  ).join("")}</tr></thead>`;
  const rows = matrixOrder.map(rowGod => `
    <tr>
      <th scope="row"><span class="matrix-god">${godPortrait(rowGod, true)}<span>${gods[rowGod].name}</span></span></th>
      ${matrixOrder.map(columnGod => {
        const duo = pairs.get([rowGod, columnGod].sort().join("|"));
        const entries = [
          ...(duo ? [{ name: duo.name, effect: duo.effect, kind: "Duo" }] : []),
          ...(rowGod === columnGod ? (legends.get(rowGod) || []).map(boon => ({ ...boon, kind: "Legendarny" })) : [])
        ];
        return `<td>${entries.length ? entries.map(entry =>
          `<article class="matrix-entry"><span class="matrix-kind">${entry.kind}</span><strong>${entry.name}</strong><p>${entry.effect}</p></article>`
        ).join("") : `<span class="matrix-empty" aria-label="Brak specjalnego daru">—</span>`}</td>`;
      }).join("")}
    </tr>
  `).join("");
  matrix.innerHTML = `${header}<tbody>${rows}</tbody>`;
}

search.addEventListener("input", renderDuos);
renderFilters();
renderDuos();
renderMatrix();
