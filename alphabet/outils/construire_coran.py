#!/usr/bin/env python3
"""Construit les données du « Coran mot à mot » de Harfi (dossier alphabet/coran/).

Sources libres :
- Découpage en mots, segments et nature des mots : Quranic Arabic Corpus v0.4
  (corpus.quran.com, GNU GPL), via la version corrigée github.com/mustafa0x/quran-morphology.
- Traduction du sens : Muhammad Hamidullah, via github.com/fawazahmed0/quran-api.
- Noms arabes des sourates et juz : même dépôt (info.json).
- Sens des mots en français : alphabet/outils/lexique.tsv (écrit pour Harfi, une ligne par lemme).

Usage : python3 alphabet/outils/construire_coran.py
Pour ajouter un sens manquant : ajoute une ligne « clé<TAB>sens » dans lexique.tsv,
puis relance le script. Les clés manquantes sont listées dans outils/manquants.tsv.
"""
import json, os, sys, unicodedata, urllib.request, collections

ICI = os.path.dirname(os.path.abspath(__file__))
SORTIE = os.path.join(ICI, '..', 'coran')
CACHE = os.environ.get('CORAN_CACHE', '/tmp/coran-sources')
URLS = {
    'morph.txt': 'https://raw.githubusercontent.com/mustafa0x/quran-morphology/master/quran-morphology.txt',
    'fr.json': 'https://raw.githubusercontent.com/fawazahmed0/quran-api/1/editions/fra-muhammadhamidul.json',
    'info.json': 'https://raw.githubusercontent.com/fawazahmed0/quran-api/1/info.json',
}

NOMS_FR = """Al-Fâtiha|Al-Baqara|Âl 'Imrân|An-Nisâ'|Al-Mâ'ida|Al-An'âm|Al-A'râf|Al-Anfâl|At-Tawba|Yûnus|Hûd|Yûsuf|Ar-Ra'd|Ibrâhîm|Al-Hijr|An-Nahl|Al-Isrâ'|Al-Kahf|Maryam|Tâ-Hâ|Al-Anbiyâ'|Al-Hajj|Al-Mu'minûn|An-Nûr|Al-Furqân|Ach-Chu'arâ'|An-Naml|Al-Qasas|Al-'Ankabût|Ar-Rûm|Luqmân|As-Sajda|Al-Ahzâb|Saba'|Fâtir|Yâ-Sîn|As-Sâffât|Sâd|Az-Zumar|Ghâfir|Fussilat|Ach-Chûrâ|Az-Zukhruf|Ad-Dukhân|Al-Jâthiya|Al-Ahqâf|Muhammad|Al-Fath|Al-Hujurât|Qâf|Adh-Dhâriyât|At-Tûr|An-Najm|Al-Qamar|Ar-Rahmân|Al-Wâqi'a|Al-Hadîd|Al-Mujâdala|Al-Hachr|Al-Mumtahana|As-Saff|Al-Jumu'a|Al-Munâfiqûn|At-Taghâbun|At-Talâq|At-Tahrîm|Al-Mulk|Al-Qalam|Al-Hâqqa|Al-Ma'ârij|Nûh|Al-Jinn|Al-Muzzammil|Al-Muddaththir|Al-Qiyâma|Al-Insân|Al-Mursalât|An-Naba'|An-Nâzi'ât|'Abasa|At-Takwîr|Al-Infitâr|Al-Mutaffifîn|Al-Inchiqâq|Al-Burûj|At-Târiq|Al-A'lâ|Al-Ghâchiya|Al-Fajr|Al-Balad|Ach-Chams|Al-Layl|Ad-Duhâ|Ach-Charh|At-Tîn|Al-'Alaq|Al-Qadr|Al-Bayyina|Az-Zalzala|Al-'Âdiyât|Al-Qâri'a|At-Takâthur|Al-'Asr|Al-Humaza|Al-Fîl|Quraych|Al-Mâ'ûn|Al-Kawthar|Al-Kâfirûn|An-Nasr|Al-Masad|Al-Ikhlâs|Al-Falaq|An-Nâs""".split('|')

SENS_FR = """L'Ouverture|La Vache|La Famille d'Imran|Les Femmes|La Table servie|Les Bestiaux|Al-A'râf|Le Butin|Le Repentir|Jonas|Hoûd|Joseph|Le Tonnerre|Abraham|Al-Hijr|Les Abeilles|Le Voyage nocturne|La Caverne|Marie|Tâ-Hâ|Les Prophètes|Le Pèlerinage|Les Croyants|La Lumière|Le Discernement|Les Poètes|Les Fourmis|Le Récit|L'Araignée|Les Romains|Luqmân|La Prosternation|Les Coalisés|Saba|Le Créateur|Yâ-Sîn|Les Rangés|Sâd|Les Groupes|Le Pardonneur|Les Versets détaillés|La Consultation|L'Ornement|La Fumée|L'Agenouillée|Al-Ahqâf|Muhammad|La Victoire éclatante|Les Appartements|Qâf|Qui éparpillent|At-Tûr|L'Étoile|La Lune|Le Tout Miséricordieux|L'Événement|Le Fer|La Discussion|L'Exode|L'Éprouvée|Le Rang|Le Vendredi|Les Hypocrites|La Grande Perte|Le Divorce|L'Interdiction|La Royauté|La Plume|Celle qui montre la vérité|Les Voies d'ascension|Noé|Les Djinns|L'Enveloppé|Le Revêtu d'un manteau|La Résurrection|L'Homme|Les Envoyés|La Nouvelle|Les Anges qui arrachent les âmes|Il s'est renfrogné|L'Obscurcissement|La Rupture|Les Fraudeurs|La Déchirure|Les Constellations|L'Astre nocturne|Le Très-Haut|L'Enveloppante|L'Aube|La Cité|Le Soleil|La Nuit|Le Jour montant|L'Ouverture de la poitrine|Le Figuier|L'Adhérence|La Nuit du Destin|La Preuve|La Secousse|Les Coursiers|Le Fracas|La Course aux richesses|Le Temps|Les Calomniateurs|L'Éléphant|Quraych|L'Ustensile|L'Abondance|Les Infidèles|Le Secours|Les Fibres|Le Monothéisme pur|L'Aube naissante|Les Hommes""".split('|')

def telecharger():
    os.makedirs(CACHE, exist_ok=True)
    for nom, url in URLS.items():
        p = os.path.join(CACHE, nom)
        if not os.path.exists(p):
            print('téléchargement', url)
            urllib.request.urlretrieve(url, p)
    return {k: os.path.join(CACHE, k) for k in URLS}

def norm(s):
    """Range les signes (voyelles, shadda) dans un ordre fixe pour comparer les clés."""
    out, run = [], []
    for ch in s:
        if unicodedata.combining(ch): run.append(ch)
        else: out += sorted(run); run = []; out.append(ch)
    return ''.join(out + sorted(run))

CLE_TAG = {'REL', 'PRON', 'DEM', 'INTG', 'COND', 'T'}
PETITS = {'PRON', 'DEM', 'REL', 'INTG', 'COND', 'T', 'LOC'}
PERS = {'1S': 'je', '1P': 'nous', '2MS': 'tu', '2FS': 'tu (f.)', '2D': 'vous deux', '2MD': 'vous deux',
        '2FD': 'vous deux', '2MP': 'vous', '2FP': 'vous (f.)', '3MS': 'il', '3FS': 'elle', '3D': 'eux deux',
        '3MD': 'eux deux', '3FD': 'elles deux', '3MP': 'ils', '3FP': 'elles'}
# pronom collé : [après un nom (possessif), après un verbe (complément), après un petit mot]
SUFF = {'1S': ['mon, ma', 'me', 'moi'], '1P': ['notre', 'nous', 'nous'], '2MS': ['ton, ta', 'te', 'toi'],
        '2FS': ['ton, ta (f.)', 'te (f.)', 'toi (f.)'], '2D': ['votre (à deux)', 'vous deux', 'vous deux'],
        '2MP': ['votre', 'vous', 'vous'], '2FP': ['votre (f.)', 'vous (f.)', 'vous (f.)'],
        '3MS': ['son, sa (à lui)', 'le, lui', 'lui'], '3FS': ['son, sa (à elle)', 'la, lui (f.)', 'elle'],
        '3D': ['leur (à deux)', 'les deux', 'eux deux'], '3MD': ['leur (à deux)', 'les deux', 'eux deux'],
        '3FD': ['leur (à deux)', 'les deux', 'elles deux'], '3MP': ['leur', 'les, leur', 'eux'],
        '3FP': ['leur (f.)', 'les, leur (f.)', 'elles']}
# pronom isolé (هُوَ, أَنتَ…)
SEUL = {'1S': 'moi, je', '1P': 'nous', '2MS': 'toi, tu', '2FS': 'toi, tu (f.)', '2D': 'vous deux', '2MP': 'vous',
        '2FP': 'vous (f.)', '3MS': 'lui, il', '3FS': 'elle', '3D': 'eux deux', '3MD': 'eux deux', '3FD': 'elles deux',
        '3MP': 'eux, ils', '3FP': 'elles'}
TEMPS = {'PERF': 'passé', 'IMPF': 'présent', 'IMPV': 'ordre'}

def lire_morph(p):
    mots = collections.OrderedDict()
    for ligne in open(p, encoding='utf8'):
        c = ligne.rstrip('\n').split('\t')
        if len(c) < 4 or ':' not in c[0]: continue
        s, v, w, _ = map(int, c[0].split(':'))
        fs = c[3].split('|'); f = {}
        for x in fs:
            if ':' in x: a, b = x.split(':', 1); f[a] = b
            else: f[x] = True
        lem = f.get('LEM')
        if lem is None: cle = None
        elif c[2] == 'P' or (c[2] == 'N' and fs[0] in CLE_TAG): cle = c[2] + '|' + lem + '|' + fs[0]
        else: cle = c[2] + '|' + lem
        mots.setdefault((s, v, w), []).append(dict(t=c[1], pos=c[2], tag=fs[0], f=f, cle=cle))
    return mots

def main():
    src = telecharger()
    lex = {}
    for l in open(os.path.join(ICI, 'lexique.tsv'), encoding='utf8'):
        if '\t' in l:
            k, v = l.rstrip('\n').split('\t', 1); lex[norm(k)] = v
    mots = lire_morph(src['morph.txt'])
    fr = {(x['chapter'], x['verse']): x['text'] for x in json.load(open(src['fr.json'], encoding='utf8'))['quran']}
    info = json.load(open(src['info.json'], encoding='utf8'))['chapters']
    manq = collections.Counter(); total = trouves = 0

    sourates = collections.OrderedDict()
    for (s, v, w), segs in mots.items():
        sourates.setdefault(s, collections.OrderedDict()).setdefault(v, []).append(segs)

    os.makedirs(SORTIE, exist_ok=True)
    liste = []
    for s, versets in sourates.items():
        out = []
        for v, ws in versets.items():
            vmots = []
            for segs in ws:
                pre = [x for x in segs if 'PREF' in x['f']]
                suf = [x for x in segs if 'SUFF' in x['f']]
                tiges = [x for x in segs if 'PREF' not in x['f'] and 'SUFF' not in x['f']]
                tige = tiges[0] if tiges else segs[0]
                if tige['pos'] == 'V': nature = 'V'
                elif tige['pos'] == 'N' and tige['tag'] not in PETITS: nature = 'N'
                else: nature = 'P'
                def sens(x):
                    if x['cle']: return lex.get(norm(x['cle']))
                    if x['tag'] == 'PRON' and 'SUFF' not in x['f']:
                        return next((SEUL[k] for k in x['f'] if k in SEUL), None)
                    return None
                total += 1
                st = sens(tige)
                if st: trouves += 1
                elif tige['cle']: manq[tige['cle']] += 1
                else: manq['(sans lemme) ' + tige['t'] + ' ' + '|'.join(k for k in tige['f'])] += 1
                # étiquette de grammaire
                g = []
                if nature == 'V':
                    for k, lab in TEMPS.items():
                        if k in tige['f']: g.append(lab)
                    if 'PASS' in tige['f']: g.append('passif')
                    pers = next((PERS[k] for k in tige['f'] if k in PERS), None)
                    if pers: g.append(pers)
                elif nature == 'N':
                    if 'PN' in tige['f']: g.append('nom propre')
                    elif 'ADJ' in tige['f']: g.append('adjectif')
                    if 'MP' in tige['f'] or 'FP' in tige['f']: g.append('pluriel')
                    if any(k in tige['f'] for k in ('MD', 'FD')): g.append('duel')
                racine = tige['f'].get('ROOT', '')
                # décomposition : [texte, sens, rôle] rôle = d (début), m (mot), f (fin)
                parts = []
                hote = 0 if nature == 'N' else 1 if nature == 'V' else 2
                for x in segs:
                    if x in pre: role = 'd'
                    elif x in suf: role = 'f'
                    else: role = 'm'
                    if x['tag'] == 'ADDR':
                        gl = '(adressé à toi)'
                    elif role == 'f' and x['tag'] == 'PRON':
                        p = next((k for k in x['f'] if k in SUFF), None)
                        gl = SUFF[p][hote] if p else ''
                    else:
                        gl = sens(x) or ''
                    parts.append([x['t'], gl, role])
                texte = ''.join(x['t'] for x in segs)
                mot = [texte, nature, st or '', ' · '.join(g), racine]
                if len(segs) > 1: mot.append(parts)
                vmots.append(mot)
            out.append({'fr': fr.get((s, v), ''), 'm': vmots})
        ch = info[s - 1]
        juz = ch['verses'][0]['juz']
        nom_ar = ch['arabicname'].replace('سُوْرَةُ ', '').replace('سورة ', '')
        donnees = {'n': s, 'nom': NOMS_FR[s - 1], 'sens': SENS_FR[s - 1], 'ar': nom_ar,
                   'juz': juz, 'lieu': 'La Mecque' if ch['revelation'] == 'Mecca' else 'Médine', 'v': out}
        with open(os.path.join(SORTIE, '%03d.json' % s), 'w', encoding='utf8') as o:
            json.dump(donnees, o, ensure_ascii=False, separators=(',', ':'))
        liste.append([s, NOMS_FR[s - 1], SENS_FR[s - 1], nom_ar, len(out), juz, donnees['lieu']])

    with open(os.path.join(SORTIE, 'sourates.js'), 'w', encoding='utf8') as o:
        o.write('/* Généré par outils/construire_coran.py : [numéro, nom, sens du nom, nom arabe, versets, juz, révélation] */\n')
        o.write('const SOURATES = ' + json.dumps(liste, ensure_ascii=False) + ';\n')
    with open(os.path.join(ICI, 'manquants.tsv'), 'w', encoding='utf8') as o:
        for k, n in manq.most_common(): o.write(f'{k}\t{n}\n')
    print(f'{len(sourates)} sourates, {total} mots, sens trouvé pour {trouves} ({100 * trouves / total:.1f} %),'
          f' {len(manq)} lemmes sans sens (voir outils/manquants.tsv)')

if __name__ == '__main__':
    main()
