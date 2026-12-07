/* Onglet « Ramadan » : récits, pensée, invocations.
   Source : Sa'îd Ibn 'Alî Al-Qahtany, « La situation des pieux prédécesseurs pendant Ramadan » (livret Almadrassa).
   Textes en français, résumés ou extraits courts, avec référence. */
(function () {
  const LIVRE = "Sa'îd Al-Qahtany, « La situation des pieux prédécesseurs pendant Ramadan »";

  const RECITS = [
    { theme: "Coran", titre: "Réviser le Coran la nuit",
      texte: "Jibrîl exposait le Coran au Prophète ﷺ chaque année pendant Ramadan, et deux fois la dernière année de sa vie. La nuit, le cœur est libre pour la lecture et la méditation du Coran.",
      verset: { s: 2, v: 185, label: "Al-Baqara 185 : le mois de Ramadan où le Coran a été descendu" } },
    { theme: "Prière", titre: "La prière de la nuit",
      texte: "Les savants expliquent que la prière de la nuit est plus propice à la récitation : les occupations s'arrêtent et le cœur se tourne vers le Coran.",
      verset: { s: 73, v: 6, label: "Al-Muzzammil 6 : la prière de la nuit est plus efficace pour la récitation" } },
    { theme: "Invocation", titre: "Demander à atteindre Ramadan",
      texte: "Les Salafs invoquaient Allah six mois pour qu'Il leur fasse atteindre Ramadan, puis six mois pour qu'Il accepte leurs œuvres.",
      verset: null },
    { theme: "Prière", titre: "Suivre l'imam jusqu'à la fin",
      texte: "Le meilleur est de prier avec l'imam jusqu'à ce qu'il parte. Le livret rapporte que certains priaient ainsi toute la nuit, par souci de la récompense.",
      verset: null },
    { theme: "Générosité", titre: "Donner comme le Prophète ﷺ",
      texte: "Le Messager d'Allah ﷺ était le plus généreux des hommes, et il l'était davantage pendant Ramadan. Les Salafs suivaient cet exemple.",
      verset: null },
    { theme: "Piété", titre: "Ne pas négliger les dernières nuits",
      texte: "Les Salafs redoublaient d'efforts pendant les dix derniers jours, en espérant la Nuit du Destin, qui vaut mille mois.",
      verset: null }
  ];

  const PENSEES = [
    { texte: "Ressemblez aux nobles, si vous ne leur êtes pas semblables… Ressembler aux nobles est [synonyme de] réussite.", source: "Vers cité dans le livret" },
    { texte: "Les meilleurs gens sont ceux de mon siècle, puis ceux qui viennent après, puis ceux qui viennent après.", source: "Hadith du Prophète ﷺ, cité dans le livret" },
    { texte: "Tu ne sais pas, il se peut que tu ne l'atteignes pas l'année suivante.", source: LIVRE }
  ];

  const DUAS = [
    { titre: "Ô Allah, préserve-nous jusqu'à Ramadan", texte: "« Ô Allah ! Préserve-nous jusqu'à Ramadan, préserve-nous Ramadan et accepte-le de nous. »", source: "Yahyâ Ibn Abî Kathîr, cité dans le livret" },
    { titre: "Invoquer six mois avant Ramadan", texte: "« Ils invoquaient Allah six mois afin qu'Il leur fasse atteindre Ramadan. Ensuite, ils L'invoquaient six mois afin qu'Il accepte d'eux. »", source: "Ma'la Ibn al-Fadl, cité dans le livret" }
  ];

  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

  function parler(txt) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(txt);
    u.lang = "fr-FR";
    u.rate = 0.95;
    speechSynthesis.speak(u);
  }

  function bouton(label, onClick) {
    const b = el("button", "chip rounded-full px-3 py-1.5 text-sm", label);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }

  /* Pensée du jour (Ramadan) */
  let penseeIdx = Math.floor(Math.random() * PENSEES.length);
  function afficherPensee() {
    const p = PENSEES[penseeIdx];
    const carte = $("#ramadanPensee");
    if (!carte) return;
    carte.querySelector("[data-texte]").textContent = p.texte;
    carte.querySelector("[data-source]").textContent = p.source;
  }

  /* Récits */
  let themeActif = "Tous";
  function rendreRecits() {
    const grille = $("#gridRamadan");
    if (!grille) return;
    grille.replaceChildren();
    const liste = RECITS.filter((r) => themeActif === "Tous" || r.theme === themeActif);
    liste.forEach((r, i) => {
      const carte = el("article", "card rounded-2xl p-5");
      const haut = el("div", "flex justify-between items-center gap-3 mb-2");
      haut.append(el("span", "text-xs muted", r.theme), el("span", "text-xs muted num", `${i + 1} / ${liste.length}`));
      carte.append(haut, el("h3", "font-semibold mb-2", r.titre), el("p", "leading-relaxed", r.texte));
      if (r.verset) {
        const lien = el("a", "text-sm underline mt-3 inline-block", "Lire le verset : " + r.verset.label);
        lien.href = `https://quran.com/${r.verset.s}/${r.verset.v}`;
        lien.target = "_blank";
        lien.rel = "noopener";
        carte.append(lien);
      }
      const pied = el("div", "flex justify-between items-center gap-3 mt-4");
      pied.append(el("span", "muted text-xs", LIVRE));
      pied.append(bouton("▶ Écouter", () => parler(r.titre + ". " + r.texte)));
      carte.append(pied);
      grille.append(carte);
    });
    $("#emptyRamadan").hidden = liste.length > 0;
  }

  function rendreThemes() {
    const zone = $("#themesRamadan");
    if (!zone) return;
    const themes = ["Tous", ...new Set(RECITS.map((r) => r.theme))];
    zone.replaceChildren();
    themes.forEach((t) => {
      const b = bouton(t, () => {
        themeActif = t;
        zone.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x.textContent === t)));
        rendreRecits();
      });
      b.setAttribute("aria-pressed", String(t === themeActif));
      zone.append(b);
    });
  }

  /* Invocations */
  function rendreDuas() {
    const grille = $("#gridRamadanDuas");
    if (!grille) return;
    grille.replaceChildren();
    DUAS.forEach((d) => {
      const carte = el("article", "card rounded-2xl p-5");
      carte.append(el("h3", "font-semibold mb-2", d.titre), el("p", "leading-relaxed", d.texte));
      const pied = el("div", "flex justify-between items-center gap-3 mt-4");
      pied.append(el("span", "muted text-xs", d.source));
      pied.append(bouton("▶ Écouter", () => parler(d.titre + ". " + d.texte)));
      carte.append(pied);
      grille.append(carte);
    });
  }

  function init() {
    const autre = $("#ramadanPensee [data-autre]");
    if (autre) autre.addEventListener("click", () => {
      let n;
      do { n = Math.floor(Math.random() * PENSEES.length); } while (n === penseeIdx && PENSEES.length > 1);
      penseeIdx = n;
      afficherPensee();
    });
    afficherPensee();
    rendreThemes();
    rendreRecits();
    rendreDuas();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
