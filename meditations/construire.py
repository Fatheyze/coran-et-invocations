#!/usr/bin/env python3
"""Construit meditations/meditations.js à partir de meditations/meditations.json.

On écrit les méditations (résumés du livre) dans meditations.json, puis :
    python3 meditations/construire.py
Le script trie dans l'ordre du Coran et ajoute, pour le verset principal, le nom de la sourate,
le texte arabe et la traduction Hamidullah tirés de alphabet/coran/NNN.json.
"""
import json, pathlib

ici = pathlib.Path(__file__).resolve().parent
coran = ici.parent / "alphabet" / "coran"
meds = json.loads((ici / "meditations.json").read_text(encoding="utf-8"))
cache = {}
def sourate(s):
    if s not in cache:
        cache[s] = json.loads((coran / f"{s:03d}.json").read_text(encoding="utf-8"))
    return cache[s]
assert len({m["id"] for m in meds}) == len(meds), "identifiants en double"
meds.sort(key=lambda m: (m["s"], m["v"]))
for m in meds:
    d = sourate(m["s"])
    v = d["v"][m["v"] - 1]
    m["nom"] = d["nom"]
    m["sens"] = d["sens"]
    m["ar"] = " ".join(x[0] for x in v["m"])
    m["trad"] = v["fr"].strip()
    m["autres"] = [{"ref": r, "nom": sourate(int(r.split(":")[0]))["nom"]} for r in m.get("autres", [])]
sortie = "/* Généré par meditations/construire.py à partir de meditations.json : ne pas modifier à la main. */\n"
sortie += "const MEDITATIONS = [\n" + ",\n".join(json.dumps(m, ensure_ascii=False) for m in meds) + "\n];\n"
(ici / "meditations.js").write_text(sortie, encoding="utf-8")
print(len(meds), "méditations,", len({m["s"] for m in meds}), "sourates")
