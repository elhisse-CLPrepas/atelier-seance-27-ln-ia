"""Consigner des repères ASR proposés pour l'essai 2 et les comparer à l'essai 1.

Les bornes sont choisies par rapprochement éditorial avec la V3. Elles ne sont
pas des annotations confirmées par écoute humaine. Sortie en création exclusive.
"""
from pathlib import Path
import hashlib
import json

BASE = Path(__file__).resolve().parent
RACINE = BASE.parent


def lire(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def sha(path):
    with path.open("rb") as flux:
        return hashlib.file_digest(flux, "sha256").hexdigest()


def mmss(valeur):
    secondes = int(valeur + 0.5)
    return f"{secondes // 60:02}:{secondes % 60:02}"


meta = lire(BASE / "source.json")
ancien = lire(RACINE / "analyse-pitch-2026-12-27/chronometrage.json")
events = [json.loads(ligne) for ligne in (BASE / "transcription-continue.jsonl").read_text(encoding="utf-8").splitlines()]
completion = [e for e in events if e["kind"] == "completed"]
assert len(completion) == 1
assert completion[0]["input_stream_ended"] and not completion[0]["cancelled"] and completion[0]["error"] is None
segments = [e for e in events if e["kind"] == "recognized"]
par_debut = {round(e["start_seconds"], 2): e for e in segments}

# (début du segment ASR, position relative du mot choisi, texte brut reconnu)
ancrages = [(2.04, 0.00, "bonjour"), (22.48, 4.10, "les"),
            (33.49, 15.95, "ce"), (54.88, 19.58, "avant"),
            (97.13, 16.42, "est"), (148.21, 2.57, "après")]
bornes = []
preuves = []
for segment_debut, relatif, mot in ancrages:
    segment = par_debut[segment_debut]
    mots = [w for w in segment["words"] if abs(w["start_seconds"] - relatif) < 0.001]
    assert len(mots) == 1 and mots[0]["text"].lower() == mot
    bornes.append(round(segment_debut + relatif, 2))
    preuves.append({"segment_debut_secondes": segment_debut,
                    "mot_position_relative_secondes": relatif,
                    "mot_brut_non_valide": mots[0]["text"],
                    "position_video_secondes_proposee": bornes[-1]})
dernier = segments[-1]
fin = round(dernier["start_seconds"] + dernier["duration_seconds"], 2)
bornes.append(fin)
assert bornes == [2.04, 26.58, 49.44, 74.46, 113.55, 150.78, 187.08]
assert fin <= meta["audio_extrait"]["duree_pcm_secondes"]
fenetres = [[0, 8], [24, 31], [47, 54], [71, 80], [110, 119], [148, 160]]
motifs = [
    "Salutation initiale correspondant au début du script.",
    "Début de la phrase sur les participants et le formateur.",
    "Début de 'Ce support...' après la fin du besoin.",
    "Début de 'Avant...' après la transition vers le changement.",
    "Début de la définition du besoin et du cadre. Le premier mot est mal reconnu ('est'), le contexte est rapproché de la V3.",
    "Début de 'Après cet essai...' après la transition contenue dans le bloc 5."
]
blocs = []
for i, a in enumerate(ancien["blocs"]):
    debut, fin_bloc = bornes[i:i+2]
    duree = round(fin_bloc - debut, 2)
    duree_arrondie = int(fin_bloc + 0.5) - int(debut + 0.5)
    blocs.append({
        "bloc": i + 1, "intitule": a["intitule"],
        "debut_test2_secondes_propose": debut, "fin_test2_secondes_proposee": fin_bloc,
        "debut_test2_arrondi": mmss(debut), "fin_test2_arrondie": mmss(fin_bloc),
        "duree_test2_secondes_estimee": duree,
        "duree_test2_par_bornes_arrondies_secondes": duree_arrondie,
        "duree_test1_secondes_estimee": a["duree_secondes_estimee"],
        "duree_test1_par_bornes_arrondies_secondes": a["duree_par_bornes_arrondies_secondes"],
        "reduction_secondes_estimee": round(a["duree_secondes_estimee"] - duree, 2),
        "repere_technique": preuves[i], "justification": motifs[i],
        "fenetre_ecoute_humaine_secondes": fenetres[i], "validation_humaine": False
    })
duree_pitch = round(bornes[-1] - bornes[0], 2)
gain = round(ancien["pitch_secondes_estimees"] - duree_pitch, 2)
assert round(sum(b["duree_test2_secondes_estimee"] for b in blocs), 2) == duree_pitch
assert sum(b["duree_test2_par_bornes_arrondies_secondes"] for b in blocs) == 185
assert sha(RACINE / meta["source"]) == meta["sha256"]
references = lire(BASE / "sources-reference.json")
assert all(sha(RACINE / r["chemin_depuis_racine"]) == r["sha256"] for r in references)
resultat = {
    "statut": "À COMPLÉTER", "date_essai_declaree": "2026-12-27",
    "source_test2": meta["source"], "sha256_source_test2": meta["sha256"],
    "media_test2": "Audio seul dans un conteneur MP4/3GP, sans piste vidéo.",
    "methode": "Reconnaissance Windows fr-FR locale, libre et continue, sans texte de référence fourni au moteur. Rapprochement éditorial avec la V3 ensuite. Pas d’écoute directe par le modèle.",
    "convention": "Premier mot du texte préparé, début de chaque bloc et fin complète du dernier segment reconnu. Les pauses intermédiaires sont conservées. Les décimales servent à reproduire le calcul et ne garantissent pas la précision des frontières.",
    "limite_comparaison": "Deux versions du texte et deux enregistrements différents. Le chapitrage de l’essai 1 inclut des annonces de blocs. Une baisse de durée ne mesure pas à elle seule la fluidité, le débit exact ou la compréhension.",
    "fichiers": {"test1_secondes": ancien["duree_fichier_secondes_mesuree"],
                 "test2_secondes_arrondies_metadata": meta["duree_conteneur_secondes_arrondie"],
                 "test2_pcm_secondes": meta["audio_extrait"]["duree_pcm_secondes"],
                 "reduction_secondes_approximative": round(ancien["duree_fichier_secondes_mesuree"] - meta["duree_conteneur_secondes_arrondie"], 2)},
    "pitch": {"test1_secondes_estimees": ancien["pitch_secondes_estimees"],
              "test2_secondes_estimees": duree_pitch, "reduction_secondes_estimee": gain,
              "reduction_pourcentage_estimee": round(100 * gain / ancien["pitch_secondes_estimees"], 2),
              "avant_texte_test2_secondes": bornes[0],
              "apres_segment_final_test2_secondes": round(meta["audio_extrait"]["duree_pcm_secondes"] - bornes[-1], 6)},
    "blocs": blocs,
    "reduction_blocs_besoin_production_secondes_estimee": round(sum(b["reduction_secondes_estimee"] for b in blocs[1:3]), 2),
    "formule_finale_fenetre_ecoute": [180, 189.03],
    "transcription_complete_techniquement": completion[0], "verbatim_valide": False,
    "script_v3_mots": ancien["comptage_script_non_comptage_parole"]["v3"]["mots_total"],
    "script_v3_correspondance": "Passages distinctifs concordants dans les six blocs ; fidélité mot à mot non certifiée.",
    "controles": {"original_test2_inchange": True, "references_inchangees": len(references),
                  "nouvelle_version_du_pitch_creee": False}
}
with (BASE / "comparaison.json").open("x", encoding="utf-8") as fichier:
    json.dump(resultat, fichier, ensure_ascii=False, indent=2)
    fichier.write("\n")
print(json.dumps({"pitch": resultat["pitch"], "durees_arrondies": [b["duree_test2_par_bornes_arrondies_secondes"] for b in blocs],
                  "reduction_besoin_production": resultat["reduction_blocs_besoin_production_secondes_estimee"],
                  "controles": resultat["controles"]}, ensure_ascii=True))
