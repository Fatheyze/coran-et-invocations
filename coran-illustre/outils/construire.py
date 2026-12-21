#!/usr/bin/env python3
"""Construit coran-illustre/passages.js à partir de outils/passages.json.

On écrit les passages (textes du PDF) dans passages.json, puis :
    python3 coran-illustre/outils/construire.py
Le script ajoute, pour chaque verset mis en avant, le texte arabe et la traduction Hamidullah
tirés des données locales du Coran mot à mot (alphabet/coran/NNN.json).
"""
import json, pathlib

ici = pathlib.Path(__file__).resolve().parent
racine = ici.parent
coran = racine.parent / "alphabet" / "coran"
passages = json.loads((ici / "passages.json").read_text(encoding="utf-8"))
cache = {}
def debut(p):
    return int(p["versets"].split("-")[0])
# Identifiant stable (page × 10 + rang sur la page) : sert à garder la progression si l'on ajoute des fiches
vus = {}
for p in passages:
    vus[p["page"]] = vus.get(p["page"], -1) + 1
    p["id"] = p["page"] * 10 + vus[p["page"]]
# Ordre du Coran : sourate puis premier verset (quelques pages du PDF ne suivent pas cet ordre)
passages.sort(key=lambda p: (p["s"], debut(p)))
for i, p in enumerate(passages, 1):
    p["n"] = i
    v = p.get("verset")
    if v and v.get("s") and v.get("v"):
        s = v["s"]
        if s not in cache:
            cache[s] = json.loads((coran / f"{s:03d}.json").read_text(encoding="utf-8"))
        nums = range(v["v"], v.get("v2", v["v"]) + 1)
        vv = [cache[s]["v"][k - 1] for k in nums]
        v["ar"] = " ۝ ".join(" ".join(m[0] for m in x["m"]) for x in vv)
        v["trad"] = " ".join(x["fr"].strip() for x in vv)
        v["nom"] = cache[s]["nom"]
sortie = "/* Généré par coran-illustre/outils/construire.py à partir de passages.json : ne pas modifier à la main. */\n"
sortie += "const PASSAGES = [\n" + ",\n".join(json.dumps(p, ensure_ascii=False) for p in passages) + "\n];\n"
(racine / "passages.js").write_text(sortie, encoding="utf-8")
print(len(passages), "passages")
