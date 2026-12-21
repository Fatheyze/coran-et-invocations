#!/usr/bin/env python3
"""Génère la voix arabe d'Iqra avec Azure (ar-SA-HamedNeural et ar-SA-ZariyahNeural).

Usage :
  python3 generer_audio.py textes.txt                 voix homme   -> audio_iqra/
  python3 generer_audio.py textes.txt femme           voix femme   -> audio_iqra_femme/
  python3 generer_audio.py syllabes.txt les_deux lent  les deux voix, version lente
  - textes.txt : un texte arabe par ligne.
  - « lent » : voix plus posée, avec une courte pause après (pour les syllabes).
  - Les MP3 sont nommés d'après le texte (et « lent » s'il y a lieu).
  - Relancer la commande reprend là où elle s'est arrêtée : les fichiers déjà faits sont sautés.
Aucune installation : bibliothèque standard de Python 3.
"""
import concurrent.futures
import hashlib
import html
import os
import pathlib
import sys
import time
import urllib.error
import urllib.request

KEY = os.environ.get("AZURE_SPEECH_KEY", "").strip()
REGION = os.environ.get("AZURE_SPEECH_REGION", "swedencentral").strip()
VOIX = {
    "homme": ("ar-SA-HamedNeural", "audio_iqra"),
    "femme": ("ar-SA-ZariyahNeural", "audio_iqra_femme"),
}
URL = f"https://{REGION}.tts.speech.microsoft.com/cognitiveservices/v1"


def nom_fichier(texte, lent):
    cle = texte + "|lent" if lent else texte
    return hashlib.sha1(cle.encode("utf-8")).hexdigest()[:12] + ".mp3"


def corps_ssml(texte, voix, lent):
    contenu = html.escape(texte)
    if lent:
        contenu = f"<prosody rate='-25%'>{contenu}</prosody><break time='250ms'/>"
    return (
        "<speak version='1.0' xml:lang='ar-SA'>"
        f"<voice xml:lang='ar-SA' name='{voix}'>{contenu}</voice>"
        "</speak>"
    ).encode("utf-8")


def synthese(texte, voix, lent):
    ssml = corps_ssml(texte, voix, lent)
    for essai in range(4):
        requete = urllib.request.Request(URL, data=ssml, method="POST", headers={
            "Ocp-Apim-Subscription-Key": KEY,
            "Content-Type": "application/ssml+xml",
            "X-Microsoft-OutputFormat": "audio-24khz-96kbitrate-mono-mp3",
            "User-Agent": "iqra-audio",
        })
        try:
            with urllib.request.urlopen(requete) as reponse:
                return reponse.read()
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504) and essai < 3:
                time.sleep(2 * (essai + 1))
                continue
            raise RuntimeError(f"HTTP {e.code}")
    raise RuntimeError("échec après 4 essais")


def generer(textes, choix, lent):
    voix, dossier_nom = VOIX[choix]
    dossier = pathlib.Path(dossier_nom)
    dossier.mkdir(exist_ok=True)
    a_faire = [t for t in textes if not (dossier / nom_fichier(t, lent)).exists()]
    print(f"[{choix}{' lent' if lent else ''}] {len(textes)} textes, {len(a_faire)} à générer.")

    erreurs = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        futurs = {pool.submit(synthese, t, voix, lent): t for t in a_faire}
        for i, futur in enumerate(concurrent.futures.as_completed(futurs), 1):
            t = futurs[futur]
            try:
                (dossier / nom_fichier(t, lent)).write_bytes(futur.result())
            except Exception as e:
                erreurs.append((t, str(e)))
            if i % 100 == 0:
                print(f"  {i}/{len(a_faire)}")

    if not lent:
        with open(dossier / "correspondances.txt", "w", encoding="utf-8") as f:
            f.write("".join(f"{nom_fichier(t, False)}\t{t}\n" for t in textes))
    if erreurs:
        print(f"  {len(erreurs)} erreurs (ex. : {erreurs[0][0]} -> {erreurs[0][1]}).")
        return False
    print(f"  Terminé : {dossier.resolve()}")
    return True


def main():
    if not KEY:
        sys.exit("La clé est absente. Tape d'abord : export AZURE_SPEECH_KEY='ta_clé'")
    args = sys.argv[1:]
    if not args:
        sys.exit("Usage : python3 generer_audio.py textes.txt [homme|femme|les_deux] [lent]")
    lent = "lent" in args
    args = [a for a in args if a != "lent"]
    choix = args[1] if len(args) > 1 else "homme"
    if choix not in ("homme", "femme", "les_deux"):
        sys.exit("Choix possibles : homme, femme ou les_deux.")

    with open(args[0], encoding="utf-8") as f:
        textes = list(dict.fromkeys(l.strip() for l in f if l.strip()))

    voix_a_faire = ["homme", "femme"] if choix == "les_deux" else [choix]
    ok = all([generer(textes, v, lent) for v in voix_a_faire])
    if not ok:
        print("Relance exactement la même commande : elle reprend là où ça s'est arrêté.")
        sys.exit(1)


if __name__ == "__main__":
    main()
