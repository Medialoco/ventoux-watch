# #FREETECHNORADIO

*[Français](README.md)*

Free-music web radio ([Dogmazic](https://play.dogmazic.net/)). Track selection, mixing, voice, encoding and publishing run on a Raspberry Pi 5 in Los Angeles.

The associated YouTube stream shows the Mont Serein webcam, analysed at 1 frame/s (OpenCV MOG2, YOLO11s ONNX). If the webcam HLS playlist stops, the stream switches to Cannes.

Watcher v0.6.48.

The article explains how the radio detects movement in the Mont Serein webcam feed. [« Que se passe-t-il au Mont Serein ? » : OpenCV et YOLO11 sur Raspberry Pi 5](https://www.programmez.com/magazine/article/que-se-passe-t-il-au-mont-serein-opencv-et-yolo11-sur-raspberry-pi-5), *Programmez!* hors-série n°25 « I.A. », 2027-01, p. 56.

## Listen

| Role | URL / file |
| --- | --- |
| HLS audio (directories, VLC) | `https://freetechnoradio.tech/index.m3u8` |
| Player page | [freetechnoradio.tech](https://freetechnoradio.tech/) (same URL, served on `Accept: text/html`) |
| Site | [watch.freetechnoradio.tech](https://watch.freetechnoradio.tech/) |
| YouTube | id in `data/direct.json` · [channel](https://www.youtube.com/channel/UCvN0sNcj5JM9tklIkAlGi7g) |
| Dogmazic playlist | [no. 4803](https://play.dogmazic.net/playlist.php?action=show_playlist&playlist_id=4803) · sync: `scripts/dogmazic_playlist.py --verifie` |

## Development

Mac:

```bash
uv venv --python 3.12 .venv
uv pip install --python .venv/bin/python -r requirements.txt
uv pip install --python .venv/bin/python -r requirements-export.txt
.venv/bin/python scripts/export_model.py
.venv/bin/python -m unittest discover -s tests -v
```

`models/yolo11s.onnx` is committed; PyTorch is not installed on the Pi.

Pi:

```bash
ssh ventoux 'bash -s' < scripts/pi_install.sh
```

Deploy: `.venv/bin/python -m scripts.deploie`. Add `--flux` when `watcher/stream.py` or the radio server has changed; two `--flux` runs must be at least 1 h apart unless `--quand-meme` is passed.

`data/release.json` gives the radio page its displayed version, HLS URL (`stream`), player URL (`player`) and links. Changing it in git does not require restarting the stream.

## Radio HTTPS

- Server: `watcher/radio_serveur.py`, port 8767, segments in `data/radio/`.
- Public URL: `config/radio_public.env` or `radio.public_url`, written to `data/radio.json`.
- Host: `freetechnoradio.tech` (`radio.tunnel_hostname`), through Cloudflare tunnel `ventoux-radio` (unit `ventoux-radio-tunnel`). The former host `freetechnoradio.benoit-prieur.fr` uses the same tunnel.
- Recreating the tunnel: `config/cloudflared-radio.yml.example` and git history. Token in `config/radio_tunnel.token` (not in git).

## See also

[`infra.md`](infra.md) · [`incidents.md`](incidents.md) · [`plan.md`](plan.md)

Secrets: `config/local.json` (gitignored).
