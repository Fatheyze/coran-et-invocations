/* Onglet « Omra » : le voyage d'Ibn Battûta (1325-1354), raconté étape par étape.
   Résumé rédigé à partir de : Ibn Battûta, « Voyages » (Tuhfat an-Nuzzâr), trad. C. Defrémery et B. R. Sanguinetti (1853-1858) ;
   Ross E. Dunn, « The Adventures of Ibn Battuta » (1986) ; Encyclopædia Britannica, article « Ibn Battuta ».
   Les dates sont celles retenues par les historiens ; quand elles sont discutées, c'est indiqué. */
(function () {
  const PARTIES = [
    { id: "depart", nom: "Le départ" },
    { id: "mecque", nom: "Vers La Mecque" },
    { id: "monde", nom: "Le grand voyage" },
    { id: "retour", nom: "Retour et Rihla" }
  ];

  const ETAPES = [
    { id: "naissance", partie: "depart", date: "1304", lieu: "Tanger", titre: "Un jeune juriste de Tanger",
      texte: "Abû 'Abdallah Muhammad Ibn Battûta naît le 24 février 1304 (703 de l'Hégire) à Tanger, dans une famille berbère de juges et de savants. Il étudie le droit musulman selon l'école malikite, comme on le fait alors au Maghreb." },
    { id: "tanger", partie: "depart", date: "14 juin 1325", lieu: "Tanger", titre: "Partir seul pour la Maison d'Allah",
      texte: "Le 2 rajab 725, à 21 ans, il quitte Tanger seul pour accomplir le pèlerinage et visiter la tombe du Prophète ﷺ. Il raconte avoir laissé ses proches comme l'oiseau quitte son nid, le cœur serré. Ses parents sont encore en vie : il ne reverra pas sa mère." },
    { id: "maghreb", partie: "depart", date: "1325", lieu: "Tlemcen, Béjaïa, Tunis", titre: "La traversée du Maghreb",
      texte: "Il longe la côte avec des caravanes de marchands et de pèlerins : Tlemcen, Béjaïa, Tunis (où il reste environ deux mois), Sfax, Tripoli. Malade de fièvre, il s'attache à sa monture pour ne pas tomber et continue la route." },
    { id: "alexandrie", partie: "depart", date: "Printemps 1326", lieu: "Alexandrie", titre: "Deux saints hommes annoncent son destin",
      texte: "À Alexandrie, le pieux Burhân ad-Dîn al-A'raj lui dit : « Tu aimes voyager. Salue de ma part mes frères en Inde, au Sind et en Chine. » Peu après, le cheikh al-Murshidî interprète un de ses rêves : il parcourra le monde. Des années plus tard, Ibn Battûta rencontrera réellement ces frères." },
    { id: "caire", partie: "depart", date: "1326", lieu: "Le Caire, 'Aydhâb", titre: "Une route coupée",
      texte: "Il visite Le Caire, la plus grande ville de son temps, puis remonte le Nil pour traverser la mer Rouge depuis le port d'Aydhâb. Une révolte locale bloque le passage : il doit revenir. On lui avait prédit qu'il n'atteindrait La Mecque que par la Syrie." },
    { id: "damas", partie: "mecque", date: "9 août 1326", lieu: "Damas", titre: "Ramadan à Damas",
      texte: "Il arrive à Damas, où il passe le mois de Ramadan à étudier auprès des savants de la ville. Puis il rejoint la grande caravane syrienne du pèlerinage, qui descend vers le Hedjaz à travers le désert." },
    { id: "medine", partie: "mecque", date: "Automne 1326", lieu: "Médine", titre: "Quatre jours à Médine",
      texte: "La caravane fait halte à Médine. Il passe quatre jours dans la mosquée du Prophète ﷺ, à prier et à rendre visite à sa tombe et à celles de ses compagnons.",
      omra: { vers: "lieuxOmra", label: "Voir les lieux de Médine" } },
    { id: "ihram", partie: "mecque", date: "1326", lieu: "Dhû l-Hulayfa", titre: "L'ihram au miqât des gens de Médine",
      texte: "En quittant Médine, la caravane s'arrête à Dhû l-Hulayfa, le miqât de ceux qui viennent de Médine. Il y retire ses vêtements cousus, fait ses ablutions, revêt les deux pièces de l'ihram et commence la talbiya, qu'il répète jusqu'à La Mecque.",
      omra: { rite: "ihram", label: "Voir le rite 1 : Al-Ihram" } },
    { id: "kaaba", partie: "mecque", date: "1326", lieu: "La Mecque", titre: "Devant la Ka'ba",
      texte: "Entré à La Mecque, il accomplit les rites décrits dans cet onglet : les sept tours autour de la Ka'ba en commençant par la Pierre noire, la prière derrière le Maqâm Ibrâhîm, l'eau de Zamzam, puis les sept trajets entre Safa et Marwa. Sa Rihla décrit longuement la Ka'ba, la Mosquée sacrée et ses portes.",
      omra: { rite: "tawaf", label: "Voir le rite 2 : At-Tawaf et le sa'y" } },
    { id: "hajj", partie: "mecque", date: "Novembre 1326", lieu: "'Arafat, Minâ", titre: "Son premier pèlerinage",
      texte: "Il accomplit le Hajj avec la station à 'Arafat, la nuit à Muzdalifa et les jours de Minâ. Le but de son voyage est atteint : il a 22 ans. Mais il ne rentre pas : il part avec la caravane d'Irak.",
      omra: { vers: "lieuxHajj", label: "Voir les lieux du Hajj" } },
    { id: "perse", partie: "monde", date: "1326-1327", lieu: "Irak et Perse", titre: "Bagdad, Ispahan, Chiraz",
      texte: "Il traverse l'Irak (Najaf, Bassora, Bagdad) et la Perse (Ispahan, Chiraz, Tabriz), puis revient à La Mecque pour un deuxième pèlerinage en 1327." },
    { id: "sejour", partie: "monde", date: "1327-1330", lieu: "La Mecque", titre: "Vivre près de la Maison sacrée",
      texte: "Il reste à La Mecque pour étudier et adorer près de la Ka'ba. La Rihla parle d'environ trois ans ; certains historiens pensent qu'il est reparti plus tôt, après le pèlerinage de 1328." },
    { id: "afrique", partie: "monde", date: "Vers 1330", lieu: "Yémen, Afrique de l'Est", titre: "Le long de l'océan Indien",
      texte: "Il passe par le Yémen et Aden, descend la côte africaine jusqu'à Mogadiscio, Mombasa et Kilwa, puis remonte par Oman et le golfe Persique." },
    { id: "steppes", partie: "monde", date: "1330-1333", lieu: "Anatolie, Crimée, Asie centrale", titre: "Des steppes à Constantinople",
      texte: "Il traverse l'Anatolie, la mer Noire et les steppes de la Horde d'Or, accompagne une princesse jusqu'à Constantinople, puis passe par Boukhara et l'Afghanistan avant de franchir l'Hindou Kouch." },
    { id: "inde", partie: "monde", date: "1333-1341", lieu: "Delhi", titre: "Juge du sultan de Delhi",
      texte: "Il atteint l'Indus en septembre 1333. À Delhi, le sultan Muhammad ibn Tughluq le nomme cadi (juge). Il y reste environ huit ans, entre faveurs et disgrâces, avant d'être envoyé comme ambassadeur en Chine." },
    { id: "maldives", partie: "monde", date: "1341-1345", lieu: "Maldives, Ceylan, Chine", titre: "Naufrage, îles et Chine",
      texte: "L'ambassade fait naufrage. Il devient cadi aux Maldives pendant neuf mois, monte au pic d'Adam à Ceylan, passe par le Bengale et Sumatra, puis arrive en Chine, au port de Quanzhou, en 1345." },
    { id: "peste", partie: "retour", date: "1348", lieu: "Damas, La Mecque", titre: "La peste noire et un dernier pèlerinage",
      texte: "Sur le chemin du retour, il traverse la Syrie en pleine peste noire : à Damas, des milliers de morts par jour. Il fait un dernier pèlerinage à La Mecque à la fin de 1348." },
    { id: "fes", partie: "retour", date: "1349", lieu: "Fès, Tanger", titre: "Le retour au pays",
      texte: "Il rentre au Maroc après 24 ans d'absence et apprend que sa mère est morte quelques mois plus tôt, de la peste." },
    { id: "mali", partie: "retour", date: "1350-1354", lieu: "Grenade, Mali", titre: "L'Andalousie et l'empire du Mali",
      texte: "Il se rend à Grenade en 1350, puis traverse le Sahara en 1352 jusqu'à l'empire du Mali, à la cour du mansa Sulaymân, et visite Tombouctou et Gao. Il revient au Maroc au début de 1354." },
    { id: "rihla", partie: "retour", date: "1354-1355", lieu: "Fès", titre: "La Rihla est dictée",
      texte: "Le sultan Abû 'Inân lui demande de raconter ses voyages au lettré Ibn Juzayy, qui les met par écrit. Le livre, achevé en 1355, s'intitule « Tuhfat an-Nuzzâr fî Gharâ'ib al-Amsâr » (Présent à ceux qui contemplent les merveilles des villes). Environ 117 000 km parcourus en 29 ans." },
    { id: "fin", partie: "retour", date: "1368 ou 1369", lieu: "Maroc", titre: "La fin d'un voyageur",
      texte: "Il finit sa vie comme cadi au Maroc. Parti pour un seul pèlerinage, il a fait de la route vers la Maison d'Allah le point de départ du plus long voyage de son siècle." }
  ];

  window.BATTUTA = ETAPES;

  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

  function parler(btn, txt) {
    if (!("speechSynthesis" in window)) return;
    const enCours = btn.dataset.lecture === "1";
    speechSynthesis.cancel();
    document.querySelectorAll("#battuta [data-lecture='1']").forEach((b) => { b.dataset.lecture = "0"; b.textContent = "▶ Écouter"; });
    if (enCours) return;
    const u = new SpeechSynthesisUtterance(txt);
    u.lang = "fr-FR";
    u.rate = 0.95;
    u.onend = () => { btn.dataset.lecture = "0"; btn.textContent = "▶ Écouter"; };
    btn.dataset.lecture = "1";
    btn.textContent = "■ Arrêter";
    speechSynthesis.speak(u);
  }

  function bouton(label, onClick) {
    const b = el("button", "chip rounded-full px-3 py-1.5 text-sm", label);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }

  let partieActive = "toutes";

  function rendreEtapes() {
    const liste = $("#battutaListe");
    liste.replaceChildren();
    ETAPES.filter((e) => partieActive === "toutes" || e.partie === partieActive).forEach((e) => {
      const li = el("li", "bt-etape");
      li.dataset.fiche = "battuta-" + e.id;
      const carte = el("article", "card rounded-2xl p-5 min-w-0");
      const haut = el("div", "flex flex-wrap items-center gap-x-3 gap-y-1 mb-2");
      haut.append(el("span", "bt-date", e.date), el("span", "theme-tag", e.lieu));
      carte.append(haut, el("h3", "font-semibold mb-2", e.titre), el("p", "leading-relaxed", e.texte));
      const pied = el("div", "flex flex-wrap justify-end items-center gap-2 mt-4");
      if (e.omra) {
        pied.append(bouton("🕋 " + e.omra.label, () => {
          (e.omra.vers ? document.getElementById(e.omra.vers) : document.querySelector(`#gridOmra [data-fiche="${e.omra.rite}"]`))?.scrollIntoView({ block: "start", behavior: "smooth" });
        }));
      }
      pied.append(bouton("▶ Écouter", (ev) => parler(ev.currentTarget, e.titre + ". " + e.texte)));
      carte.append(pied);
      li.append(carte);
      liste.append(li);
    });
  }

  function rendreParties() {
    const zone = $("#battutaParties");
    zone.replaceChildren();
    [{ id: "toutes", nom: "Tout le voyage" }, ...PARTIES].forEach((p) => {
      const b = bouton(p.nom, () => {
        partieActive = p.id;
        zone.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        rendreEtapes();
      });
      b.setAttribute("aria-pressed", String(p.id === partieActive));
      zone.append(b);
    });
  }

  function init() {
    const vue = $("#vueOmra main");
    if (!vue) return;
    const sec = el("section", "mt-12");
    sec.id = "battuta";
    sec.innerHTML = `
      <p class="theme-tag">Récit · 1325-1354</p>
      <h2 class="dua-titre mt-1 mb-2">Sur les pas d'Ibn Battûta</h2>
      <p class="muted max-w-3xl mb-4">Parti de Tanger à 21 ans pour faire son pèlerinage, Ibn Battûta a accompli les mêmes rites que vous avant de devenir le plus grand voyageur de son époque. Voici son voyage en étapes, résumé d'après sa Rihla et les travaux des historiens.</p>
      <div class="bt-chiffres mb-5">
        <div class="card rounded-2xl"><b>1325</b><span>départ de Tanger</span></div>
        <div class="card rounded-2xl"><b>29 ans</b><span>de voyage</span></div>
        <div class="card rounded-2xl"><b>117 000 km</b><span>parcourus environ</span></div>
        <div class="card rounded-2xl"><b>Plusieurs</b><span>pèlerinages à La Mecque</span></div>
      </div>
      <div id="battutaParties" class="flex flex-wrap gap-2 mb-5" role="group" aria-label="Parties du voyage"></div>
      <ol id="battutaListe" class="bt-ligne"></ol>
      <p class="muted text-xs mt-8 max-w-3xl">Sources : Ibn Battûta, « Voyages », trad. C. Defrémery et B. R. Sanguinetti (1853-1858) ; Ross E. Dunn, « The Adventures of Ibn Battuta » (1986) ; Encyclopædia Britannica. Les textes sont des résumés, pas des citations exactes. Le bouton ▶ lit le texte avec la synthèse vocale du navigateur.</p>`;
    vue.append(sec);

    const lien = el("button", "chip rounded-full px-3 py-1.5 text-sm", "🧭 Le voyage d'Ibn Battûta");
    lien.type = "button";
    lien.addEventListener("click", () => sec.scrollIntoView({ block: "start", behavior: "smooth" }));
    $("#sommaireOmra")?.append(lien);

    rendreParties();
    rendreEtapes();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
