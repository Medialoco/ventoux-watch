"""On est prévenu quand l'antenne tombe, une fois, et quand elle revient."""

import json
import tempfile
import unittest
import urllib.error
from pathlib import Path

from scripts import antenne


def playlist(sequence):
    return f"#EXTM3U\n#EXT-X-MEDIA-SEQUENCE:{sequence}\n#EXTINF:2.0,\nseg_{sequence}.ts\n"


class Tour:
    """Un passage de la minuterie : une radio, un ntfy, un Healthchecks."""

    def __init__(self, dossier: Path):
        self.fichier = dossier / "alertes.json"
        self.envois: list[tuple[str, dict | bytes]] = []
        self.ntfy_en_panne = False

    def poste(self, url, corps, entetes):
        if url.startswith("https://ntfy.sh"):
            if self.ntfy_en_panne:
                raise urllib.error.URLError("ntfy injoignable")
            self.envois.append(("ntfy", json.loads(corps)))
        else:
            self.envois.append(("hc", corps))

    def __call__(self, live, sequence, maintenant):
        def ouvre(url):
            if sequence is None:
                raise urllib.error.URLError("radio injoignable")
            return playlist(sequence)

        etat = {"atteignable": live is not None, "live": live, "video": "EOGtIXXZscQ"}
        avant = len(self.envois)
        dits = antenne.previens(
            etat, {"ntfy": "https://ntfy.sh/sujet", "healthchecks": "https://hc-ping.com/x"},
            self.fichier, ouvre=ouvre, poste=self.poste, maintenant=maintenant)
        notes = [corps for qui, corps in self.envois[avant:] if qui == "ntfy"]
        return dits, notes


class Alertes(unittest.TestCase):
    def setUp(self):
        self.dossier = tempfile.TemporaryDirectory()
        self.tour = Tour(Path(self.dossier.name))

    def tearDown(self):
        self.dossier.cleanup()

    def test_rien_a_dire_quand_tout_va_bien(self):
        self.assertEqual(self.tour(True, 100, 0)[0], [])
        self.assertEqual(self.tour(True, 160, 120)[0], [])

    def test_le_direct_qui_tombe_se_dit_une_fois_puis_en_rappel(self):
        self.tour(True, 100, 0)
        dits, notes = self.tour(False, 160, 120)
        self.assertEqual(dits, [("direct", "tombe")])
        self.assertEqual(notes[0]["topic"], "sujet")
        self.assertEqual(notes[0]["title"], "Direct YouTube tombé")
        self.assertEqual(self.tour(False, 220, 240)[0], [])
        dits, notes = self.tour(False, 280, 120 + antenne.RAPPEL_S)
        self.assertEqual(dits, [("direct", "rappel")])
        self.assertIn("2 h 00", notes[0]["message"])

    def test_le_retour_dit_combien_de_temps_ca_a_dure(self):
        self.tour(True, 100, 0)
        self.tour(False, 160, 120)
        dits, notes = self.tour(True, 220, 120 + 12 * 60)
        self.assertEqual(dits, [("direct", "revenu")])
        self.assertIn("12 min", notes[0]["message"])
        self.assertIn("EOGtIXXZscQ", notes[0]["click"])

    def test_youtube_injoignable_ne_dit_ni_panne_ni_retour(self):
        self.tour(True, 100, 0)
        self.assertEqual(self.tour(None, 160, 120)[0], [])
        self.tour(False, 220, 240)
        self.assertEqual(self.tour(None, 280, 360)[0], [])

    def test_un_hoquet_de_la_radio_ne_crie_pas(self):
        self.tour(True, 100, 0)
        self.assertEqual(self.tour(True, None, 120)[0], [])
        self.assertEqual(self.tour(True, 220, 240)[0], [])

    def test_une_radio_figee_est_une_radio_tombee(self):
        self.tour(True, 100, 0)
        self.tour(True, 100, 120)
        dits, notes = self.tour(True, 100, 240)
        self.assertEqual(dits, [("radio", "tombe")])
        self.assertEqual(notes[0]["title"], "Radio muette")
        dits, notes = self.tour(True, 400, 600)
        self.assertEqual(dits, [("radio", "revenu")])
        self.assertIn("8 min", notes[0]["message"])

    def test_une_alerte_non_partie_est_redite_au_tour_suivant(self):
        self.tour(True, 100, 0)
        self.tour.ntfy_en_panne = True
        self.assertEqual(self.tour(False, 160, 120)[0], [("direct", "tombe")])
        self.tour.ntfy_en_panne = False
        dits, notes = self.tour(False, 220, 240)
        self.assertEqual(dits, [("direct", "rappel")])
        self.assertEqual(len(notes), 1)

    def test_healthchecks_est_signe_a_chaque_tour(self):
        self.tour(True, 100, 0)
        self.tour(False, None, 120)
        signes = [corps for qui, corps in self.tour.envois if qui == "hc"]
        self.assertEqual(len(signes), 2)

    def test_sans_reglages_on_ne_tente_rien(self):
        envois = []
        antenne.previens({"atteignable": True, "live": False}, {},
                         Path(self.dossier.name) / "a.json",
                         ouvre=lambda url: playlist(1),
                         poste=lambda *a: envois.append(a), maintenant=0)
        self.assertEqual(envois, [])


if __name__ == "__main__":
    unittest.main()
