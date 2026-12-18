# #FREETECHNORADIO

*[In English](README.en.md)*

Webradio de musique libre ([Dogmazic](https://play.dogmazic.net/)). Sélection, mix, voix, encodage et publication sur un Raspberry Pi 5 à Los Angeles.

Le flux YouTube associé montre la webcam du Mont Serein, analysée à 1 image/s (OpenCV MOG2, YOLO11s ONNX). Si la playlist HLS de la webcam s'arrête, le flux bascule sur Cannes.

Veilleur v0.6.48.

L’article décrit comment la radio repère les mouvements sur la webcam du Mont Serein. [« Que se passe-t-il au Mont Serein ? » : OpenCV et YOLO11 sur Raspberry Pi 5](https://www.programmez.com/magazine/article/que-se-passe-t-il-au-mont-serein-opencv-et-yolo11-sur-raspberry-pi-5), *Programmez!* hors-série n°25 « I.A. », 2027-01, p. 56.

## Écouter

| Rôle | URL / fichier |
| --- | --- |
| Audio HLS (annuaires, VLC) | `https://freetechnoradio.tech/index.m3u8` |
| Page joueur | [freetechnoradio.tech](https://freetechnoradio.tech/) (même URL, servie sur `Accept: text/html`) |
| Site | [watch.freetechnoradio.tech](https://watch.freetechnoradio.tech/) |
| YouTube | id dans `data/direct.json` · [chaîne](https://www.youtube.com/channel/UCvN0sNcj5JM9tklIkAlGi7g) |
| Playlist Dogmazic | [n° 4803](https://play.dogmazic.net/playlist.php?action=show_playlist&playlist_id=4803) · synchro : `scripts/dogmazic_playlist.py --verifie` |

## Développement

Mac :

```bash
uv venv --python 3.12 .venv
uv pip install --python .venv/bin/python -r requirements.txt
uv pip install --python .venv/bin/python -r requirements-export.txt
.venv/bin/python scripts/export_model.py
.venv/bin/python -m unittest discover -s tests -v
```

`models/yolo11s.onnx` est versionné ; PyTorch n'est pas installé sur le Pi.

Pi :

```bash
ssh ventoux 'bash -s' < scripts/pi_install.sh
```

Déploiement : `.venv/bin/python -m scripts.deploie`. Ajouter `--flux` si `watcher/stream.py` ou le serveur radio a changé ; deux `--flux` doivent être espacés d'au moins 1 h, sauf avec `--quand-meme`.

`data/release.json` fournit à la page radio la version affichée, l'URL HLS (`stream`), l'URL du joueur (`player`) et les liens. Le modifier dans git ne nécessite pas de redémarrer le flux.

## Radio HTTPS

- Serveur : `watcher/radio_serveur.py`, port 8767, segments dans `data/radio/`.
- URL publique : `config/radio_public.env` ou `radio.public_url`, écrite dans `data/radio.json`.
- Hôte : `freetechnoradio.tech` (`radio.tunnel_hostname`), via le tunnel Cloudflare `ventoux-radio` (service `ventoux-radio-tunnel`). L'ancien hôte `freetechnoradio.benoit-prieur.fr` passe par le même tunnel.
- Recréer le tunnel : `config/cloudflared-radio.yml.example` et l'historique git. Jeton dans `config/radio_tunnel.token` (hors git).

## Voir aussi

[`infra.md`](infra.md) · [`incidents.md`](incidents.md) · [`plan.md`](plan.md)

Secrets : `config/local.json` (hors git).
