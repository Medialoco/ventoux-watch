"""Vérifie que la chaîne est vraiment en l'air, et pas seulement qu'on pousse.

Le 2 octobre, YouTube a terminé la diffusion à 7 h 28. Le Raspberry Pi n'a rien
remarqué : son ffmpeg gardait une connexion ouverte vers l'entrée de Google et
lui envoyait un mégaoctet toutes les cinq secondes. Tout allait bien de notre
côté du fil, et la chaîne était muette. Personne ne l'a su pendant neuf heures,
jusqu'à ce que celui qui regarde s'en aperçoive lui-même.

C'est la leçon à retenir : « le flux tourne » et « la chaîne est en direct »
sont deux faits différents, et seul le second intéresse quelqu'un. Un service
actif ne prouve rien, une connexion établie non plus, et des octets qui sortent
pas davantage. La seule preuve est de demander à YouTube.

Ce fichier ne répare rien. Il constate, il écrit ce qu'il constate, et il le
publie avec le reste pour que ça se voie d'ailleurs que du journal de la
machine. Réparer demande d'ouvrir la salle de contrôle, ce qu'aucun programme
ici n'a le droit de faire à la place de quelqu'un.

Constater ne suffisait pas. Du 5 au 8 décembre, ce contrôle a écrit « LA
CHAÎNE N'EST PAS EN DIRECT » 793 fois dans un journal que personne ne lisait,
et la chaîne est restée noire 67 heures. Il prévient donc, par ntfy, quand le
direct ou la radio tombe et quand ils reviennent — une fois par changement,
puis un rappel de loin en loin, pas une fois par tour. Et il signe sa présence
auprès de Healthchecks à chaque passage : un Pi éteint ou coupé du monde ne
peut prévenir personne, seul un guetteur extérieur remarque qu'il s'est tu.
"""
from __future__ import annotations

import json
import logging
import re
import sys
import time
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CHAINE = "UCvN0sNcj5JM9tklIkAlGi7g"
LIVE_URL = "https://www.youtube.com/channel/{chaine}/live"
VIDEO_URL = "https://www.youtube.com/watch?v={video}"
STUDIO_URL = "https://studio.youtube.com/channel/{chaine}/livestreaming"
# L'adresse publique, et non le port local : un tunnel tombé rend la radio
# muette pour tout le monde alors que le Pi, lui, l'entend très bien.
RADIO_URL = "https://freetechnoradio.tech/index.m3u8"
# Un navigateur, sinon YouTube sert une page sans le détail de la diffusion.
NAVIGATEUR = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)"
DELAI_S = 20
RAPPEL_S = 2 * 3600.0
# Un tunnel qui hoquette une fois n'est pas une radio tombée.
RADIO_ECHECS = 2

log = logging.getLogger("antenne")


def page(url: str) -> str:
    requete = urllib.request.Request(url, headers={"User-Agent": NAVIGATEUR})
    with urllib.request.urlopen(requete, timeout=DELAI_S) as reponse:
        return reponse.read().decode("utf-8", "replace")


def en_direct(ouvre, chaine: str) -> tuple[bool, str]:
    """Vrai seulement si YouTube le dit de la diffusion elle-même.

    En deux temps, et il le faut. La page /live de la chaîne ne porte pas de
    drapeau lisible : elle liste des identifiants, et elle en liste aussi quand
    la chaîne est éteinte. Mon premier essai s'y fiait et annonçait la panne en
    plein direct — une alarme qui se trompe dans ce sens-là est pire que pas
    d'alarme, parce qu'on apprend à ne plus la croire.

    Ce qui est vrai, c'est que l'identifiant en tête de cette page est celui de
    la diffusion en cours quand il y en a une. On va donc lire sa fiche, où
    « isLiveNow » dit oui ou non sans ambiguïté — c'est le même champ qui
    portait la date de fin, 7 h 28 min 34 s, le matin où la chaîne est tombée.
    """
    page_chaine = ouvre(LIVE_URL.format(chaine=chaine))
    trouve = re.search(r'"videoId":"([\w-]{11})"', page_chaine)
    if not trouve:
        return False, ""
    video = trouve.group(1)
    return '"isLiveNow":true' in ouvre(VIDEO_URL.format(video=video)), video


def releve(chaine: str = CHAINE) -> dict:
    quand = datetime.now(timezone.utc).isoformat(timespec="seconds")
    try:
        vivant, video = en_direct(page, chaine)
    except (urllib.error.URLError, OSError, TimeoutError) as souci:
        # Ne pas confondre « la chaîne est morte » et « on n'a pas pu demander ».
        # Déclarer la panne sur un réseau qui bronche ferait crier l'alarme pour
        # rien, et une alarme qui crie pour rien finit par ne plus être écoutée.
        return {"verifie": quand, "atteignable": False, "souci": str(souci)[:120]}
    return {"verifie": quand, "atteignable": True, "live": vivant, "video": video}


def note(etat: dict, fichier: Path) -> dict:
    """Garde depuis quand ça dure, parce que c'est ça qui dit la gravité."""
    avant = {}
    if fichier.exists():
        try:
            avant = json.loads(fichier.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            avant = {}
    if not etat.get("atteignable"):
        etat["depuis"] = avant.get("depuis", etat["verifie"])
        etat["live"] = avant.get("live")
    elif avant.get("live") == etat["live"]:
        etat["depuis"] = avant.get("depuis", etat["verifie"])
    else:
        etat["depuis"] = etat["verifie"]
    fichier.parent.mkdir(parents=True, exist_ok=True)
    fichier.write_text(json.dumps(etat, ensure_ascii=False) + "\n", encoding="utf-8")
    return etat


def _poste(url: str, corps: bytes, entetes: dict) -> None:
    requete = urllib.request.Request(url, data=corps, method="POST", headers=entetes)
    with urllib.request.urlopen(requete, timeout=DELAI_S) as reponse:
        reponse.read()


def reglages(racine: Path) -> dict:
    """Les adresses de ntfy et de Healthchecks, rangées avec les secrets.

    Un sujet ntfy se lit par quiconque en connaît le nom : il ne va pas dans
    config.json, que git publie.
    """
    try:
        local = json.loads((racine / "config" / "local.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}
    return local.get("alertes") or {}


def sequence_radio(ouvre, url: str = RADIO_URL) -> int | None:
    """Le numéro du premier segment de la playlist, None si elle ne répond pas."""
    try:
        texte = ouvre(url)
    except (urllib.error.URLError, OSError, TimeoutError):
        return None
    trouve = re.search(r"#EXT-X-MEDIA-SEQUENCE:(\d+)", texte)
    return int(trouve.group(1)) if trouve else None


def suit(avant: dict, en_panne: bool | None, maintenant: float,
         debut: float | None = None) -> tuple[dict, str | None]:
    """Le nouvel état d'une alerte, et ce qu'il faut dire : tombe, rappel, revenu.

    None pour en_panne veut dire qu'on ne sait pas : on ne change rien, ni
    dans un sens ni dans l'autre.
    """
    if en_panne is None:
        return dict(avant), None
    if not en_panne:
        return {"panne": False}, ("revenu" if avant.get("panne") else None)
    if not avant.get("panne"):
        depuis = debut if debut is not None else maintenant
        return {"panne": True, "depuis": depuis, "rappel": maintenant}, "tombe"
    if maintenant - float(avant.get("rappel") or 0) >= RAPPEL_S:
        return {**avant, "rappel": maintenant}, "rappel"
    return dict(avant), None


def duree(secondes: float) -> str:
    minutes = int(secondes // 60)
    if minutes < 60:
        return f"{max(minutes, 1)} min"
    return f"{minutes // 60} h {minutes % 60:02d}"


def message(quoi: str, evenement: str, ecoule: float, video: str = "",
            chaine: str = CHAINE) -> dict:
    studio = STUDIO_URL.format(chaine=chaine)
    if quoi == "direct":
        if evenement == "tombe":
            return {"title": "Direct YouTube tombé", "priority": 4, "tags": ["rotating_light"],
                    "click": studio,
                    "message": "La chaîne n'est plus en direct. Si l'API ne la rouvre pas "
                               "d'ici quelques minutes, il faut passer par YouTube Studio."}
        if evenement == "rappel":
            return {"title": "Toujours pas de direct", "priority": 4, "tags": ["warning"],
                    "click": studio,
                    "message": f"La chaîne est hors antenne depuis {duree(ecoule)}."}
        return {"title": "Direct revenu", "priority": 3, "tags": ["white_check_mark"],
                "click": VIDEO_URL.format(video=video) if video else studio,
                "message": f"De nouveau en direct après {duree(ecoule)} de coupure."}
    if evenement == "tombe":
        return {"title": "Radio muette", "priority": 4, "tags": ["mute"],
                "click": "https://freetechnoradio.tech/",
                "message": "La playlist publique ne répond plus ou n'avance plus. "
                           "Voir ventoux-stream et ventoux-radio-tunnel sur le Pi."}
    if evenement == "rappel":
        return {"title": "Radio toujours muette", "priority": 4, "tags": ["warning"],
                "click": "https://freetechnoradio.tech/",
                "message": f"La radio est muette depuis {duree(ecoule)}."}
    return {"title": "Radio revenue", "priority": 3, "tags": ["white_check_mark"],
            "click": "https://freetechnoradio.tech/",
            "message": f"La radio émet de nouveau, après {duree(ecoule)} de silence."}


def envoie(adresse: str, contenu: dict, poste=_poste) -> bool:
    serveur, _, sujet = adresse.rstrip("/").rpartition("/")
    corps = json.dumps({"topic": sujet, **contenu}, ensure_ascii=False).encode()
    try:
        poste(serveur + "/", corps, {"Content-Type": "application/json"})
    except (urllib.error.URLError, OSError, ValueError) as souci:
        log.warning("Alerte non envoyée : %s", souci)
        return False
    return True


def previens(etat: dict, adresses: dict, fichier: Path, ouvre=page, poste=_poste,
             maintenant: float | None = None) -> list[tuple[str, str]]:
    """Prévient de ce qui a changé depuis le dernier tour, et signe le passage."""
    maintenant = time.time() if maintenant is None else maintenant
    try:
        avant = json.loads(fichier.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        avant = {}

    direct_avant = avant.get("direct") or {}
    direct_panne = (not etat["live"]) if etat.get("atteignable") else None
    direct, direct_quoi = suit(direct_avant, direct_panne, maintenant)

    radio_avant = avant.get("radio") or {}
    sequence = sequence_radio(ouvre)
    if sequence is not None and sequence != radio_avant.get("sequence"):
        echecs, echec_depuis, radio_panne = 0, None, False
    else:
        echecs = int(radio_avant.get("echecs") or 0) + 1
        echec_depuis = radio_avant.get("echec_depuis") or maintenant
        radio_panne = True if echecs >= RADIO_ECHECS else None
    radio, radio_quoi = suit(radio_avant, radio_panne, maintenant, debut=echec_depuis)
    radio.update(sequence=sequence if sequence is not None else radio_avant.get("sequence"),
                 echecs=echecs, echec_depuis=echec_depuis)

    dits = []
    ntfy = adresses.get("ntfy")
    for quoi, nouvel, ancien, evenement in (("direct", direct, direct_avant, direct_quoi),
                                            ("radio", radio, radio_avant, radio_quoi)):
        if not evenement:
            continue
        ecoule = maintenant - float(ancien.get("depuis") or nouvel.get("depuis") or maintenant)
        contenu = message(quoi, evenement, ecoule, str(etat.get("video") or ""))
        envoye = bool(ntfy) and envoie(ntfy, contenu, poste)
        if ntfy and not envoye and evenement != "revenu":
            # Redit au tour suivant plutôt que perdu.
            nouvel["rappel"] = maintenant - RAPPEL_S
        log.warning("Alerte %s %s%s", quoi, evenement, "" if envoye else " (non envoyée)")
        dits.append((quoi, evenement))

    fichier.parent.mkdir(parents=True, exist_ok=True)
    fichier.write_text(json.dumps({"direct": direct, "radio": radio}) + "\n", encoding="utf-8")

    if adresses.get("healthchecks"):
        resume = f"direct={etat.get('live')} radio={sequence}"
        try:
            poste(adresses["healthchecks"], resume.encode(), {})
        except (urllib.error.URLError, OSError, ValueError) as souci:
            log.warning("Healthchecks injoignable : %s", souci)
    return dits


def main() -> int:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    etat = note(releve(), ROOT / "data" / "antenne.json")
    previens(etat, reglages(ROOT), ROOT / "data" / "alertes.json")
    if not etat.get("atteignable"):
        log.warning("YouTube injoignable : %s", etat.get("souci"))
        return 0
    if etat["live"]:
        log.info("En direct depuis %s : %s", etat["depuis"], etat["video"])
        return 0
    log.error("LA CHAÎNE N'EST PAS EN DIRECT depuis %s", etat["depuis"])
    return 1


if __name__ == "__main__":
    sys.exit(main())
