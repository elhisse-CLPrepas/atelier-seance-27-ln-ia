"""Consigner des repères éditoriaux issus d'une ASR imparfaite, sans toucher aux sources.

Les frontières sont proposées après rapprochement avec le script, pas détectées
avec une précision garantie. Toutes les sorties sont créées exclusivement.
"""
from pathlib import Path
import csv
import hashlib
import json
import re

DOSSIER = Path(__file__).resolve().parent
RACINE = DOSSIER.parent


def lire_json(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def empreinte(path):
    with path.open("rb") as flux:
        return hashlib.file_digest(flux, "sha256").hexdigest()


def horloge_arrondie(secondes):
    valeur = int(secondes + 0.5)
    return f"{valeur // 60:02}:{valeur % 60:02}"


meta = lire_json(DOSSIER / "source.json")
evenements = [json.loads(ligne) for ligne in
              (DOSSIER / "transcription-continue.jsonl").read_text(encoding="utf-8-sig").splitlines()]
termine = [e for e in evenements if e["kind"] == "completed"]
assert len(termine) == 1 and termine[0]["input_stream_ended"]
assert not termine[0]["cancelled"] and termine[0]["error"] is None
segments = [e for e in evenements if e["kind"] == "recognized"]
par_debut = {round(e["start_seconds"], 2): e for e in segments}

# Le début de chaque segment existe dans la sortie ASR continue.
# La dernière borne conserve la fin complète du dernier segment reconnu.
bornes = [5.28, 39.90, 89.52, 144.28, 199.39, 252.33, 301.08]
for borne in bornes[:-1]:
    assert borne in par_debut
dernier = par_debut[294.66]
assert abs(dernier["start_seconds"] + dernier["duration_seconds"] - bornes[-1]) < 0.001
noms = ["Activité ou sujet", "Besoin traité", "Production principale",
        "Progression avant/après", "Méthode avec l’IA", "Prochaine étape"]
cibles_v2 = [40, 40, 40, 55, 50, 45]
cibles_v3 = [40, 35, 35, 50, 50, 45]
fenetres = [[0, 11], [38, 46], [87, 101], [141, 151], [197, 205], [249, 258]]
motifs = [
    "Salutation du script repérée à 5,28 s. Les 5,28 premières secondes restent hors découpage du texte.",
    "Transition vers le besoin à 39,90 s, formulation mal reconnue. Le corps 'les participants' est repéré vers 42,40 s. Frontière particulièrement provisoire.",
    "Annonce 'production' repérée dans deux segments, à 89,52 puis 94,10 s. Le corps 'je vous présente' commence vers 98,55 s. La préparation du bloc est incluse.",
    "Annonce avant/après, suivie de la description de la palette. Le titre est inclus dans le bloc.",
    "Annonce méthode avec l’IA, puis répartition des rôles. Le titre est inclus dans le bloc.",
    "Annonce prochaine étape. Fin conservatrice à la fin du dernier segment ASR, et non au dernier phonème confirmé."
]
blocs = []
for i, nom in enumerate(noms):
    debut, fin = bornes[i:i+2]
    blocs.append({
        "bloc": i + 1, "intitule": nom,
        "debut_video_secondes_propose": debut, "fin_video_secondes_proposee": fin,
        "duree_secondes_estimee": round(fin - debut, 2),
        "debut_video_arrondi": horloge_arrondie(debut), "fin_video_arrondie": horloge_arrondie(fin),
        "duree_par_bornes_arrondies_secondes": int(fin + 0.5) - int(debut + 0.5),
        "cible_v2_secondes": cibles_v2[i], "cible_v3_secondes": cibles_v3[i],
        "ecart_cible_v2_secondes_estime": round(fin - debut - cibles_v2[i], 2),
        "fenetre_ecoute_humaine_secondes": fenetres[i],
        "justification_du_repere": motifs[i], "validation_humaine": False
    })
comptages = {}
for version in ["v2", "v3"]:
    path = RACINE / "livrables-s27" / f"pitch-progression-automne-{version}.md"
    texte = path.read_text(encoding="utf-8-sig")
    comptes = []
    for n in range(1, 7):
        matches = re.findall(fr"<!-- oral-bloc-{n}-debut -->(.*?)<!-- oral-bloc-{n}-fin -->", texte, re.S)
        assert len(matches) == 1
        comptes.append(len(re.findall(r"\w+(?:[’'-]\w+)*", matches[0])))
    comptages[version] = {"mots_par_bloc": comptes, "mots_total": sum(comptes), "sha256": empreinte(path)}

controle_sources = lire_json(RACINE / "docs/01-controle-sources-pitch-automne-v2.json")
sources_modifiees = []
for entree in controle_sources["sources"]:
    path = RACINE / entree["chemin_depuis_racine_s27"]
    if not path.is_file() or empreinte(path) != entree["sha256"]:
        sources_modifiees.append(entree["chemin_depuis_racine_s27"])
video_inchangee = empreinte(RACINE / meta["source"]) == meta["sha256"]
assert video_inchangee
assert not sources_modifiees
assert (RACINE / "docs/02-script-pitch-automne-v2.md").read_bytes() == (RACINE / "livrables-s27/pitch-progression-automne-v2.md").read_bytes()

resultat = {
    "schema": 1, "statut": "À COMPLÉTER", "date_essai_declaree_par_le_pilote": "2026-12-27",
    "source": meta["source"], "source_sha256": meta["sha256"],
    "duree_fichier_secondes_mesuree": meta["duration_seconds"],
    "methode": "Reconnaissance continue Windows fr-FR MS-1036-80-DESK ; rapprochement éditorial avec la V2 et les images échantillonnées. Aucune écoute directe par le modèle.",
    "nature_des_durees_par_bloc": "Estimations de chapitrage à confirmer à l’écoute humaine, pauses et annonces intermédiaires comprises. Les décimales servent à reproduire le calcul, pas à garantir la précision sémantique.",
    "convention": "Premier Bonjour du script ; annonce de chaque bloc suivant ; fin complète du dernier segment reconnu. Les pauses de transition restent dans le bloc qui précède.",
    "avant_texte_secondes": bornes[0],
    "pitch_secondes_estimees": round(bornes[-1] - bornes[0], 2),
    "apres_dernier_segment_secondes": round(meta["duration_seconds"] - bornes[-1], 6),
    "blocs": blocs, "fenetre_validation_fin_secondes": [294, meta["duration_seconds"]],
    "transcription_complete_techniquement": termine[0],
    "transcription_verbatim_validee": False,
    "comptage_script_non_comptage_parole": comptages,
    "reduction_mots_v3": comptages["v2"]["mots_total"] - comptages["v3"]["mots_total"],
    "reduction_mots_pourcentage": round(100 * (1 - comptages["v3"]["mots_total"] / comptages["v2"]["mots_total"]), 2),
    "v3_duree_cible_secondes": sum(cibles_v3), "v3_duree_observee": None,
    "controles": {"video_originale_inchangee": video_inchangee,
                  "sources_phase1_comparees": len(controle_sources["sources"]),
                  "sources_phase1_modifiees": sources_modifiees,
                  "exemplaires_v2_identiques": True}
}
assert abs(sum(b["duree_secondes_estimee"] for b in blocs) - resultat["pitch_secondes_estimees"]) < 0.001
for nom in ["chronometrage.json", "chronometrage.csv"]:
    if (DOSSIER / nom).exists():
        raise FileExistsError(f"Sortie existante préservée : {nom}")
with (DOSSIER / "chronometrage.json").open("x", encoding="utf-8") as fichier:
    json.dump(resultat, fichier, ensure_ascii=False, indent=2)
    fichier.write("\n")
with (DOSSIER / "chronometrage.csv").open("x", encoding="utf-8-sig", newline="") as fichier:
    colonnes = ["bloc", "intitule", "debut_video_arrondi", "fin_video_arrondie",
                "duree_secondes_estimee", "duree_par_bornes_arrondies_secondes",
                "cible_v2_secondes", "cible_v3_secondes", "validation_humaine"]
    writer = csv.DictWriter(fichier, fieldnames=colonnes, delimiter=";", extrasaction="ignore")
    writer.writeheader()
    writer.writerows(blocs)
print(json.dumps({"pitch_secondes_estimees": resultat["pitch_secondes_estimees"],
                  "mots": comptages, "controles": resultat["controles"]}, ensure_ascii=True))
