"""Tutos vidéo du guide (hook MkDocs).

Dans une fiche, une vidéo s'écrit ainsi :

    !!! video "Importer un fichier de licences"
        https://www.youtube-nocookie.com/embed/lMVnP_gSw5U · 7 min
        Préparer le fichier, l'importer, puis vérifier le lot créé.

- 1re ligne : l'adresse de la vidéo, puis la durée après « · » (facultatif) :
  YouTube (youtube-nocookie.com/embed, watch, youtu.be ou shorts) ou Vimeo (vimeo.com/123456789,
  y compris le lien privé vimeo.com/123456789/abcdef1234 ou player.vimeo.com/video/123456789?h=abcdef1234),
  ou lien de partage SharePoint / OneDrive (https://….sharepoint.com/:v:/…?e=…) : SharePoint refuse
  d'être affiché dans une autre page, la carte ouvre donc la vidéo dans un nouvel onglet ;
- lignes suivantes (facultatif) : ce qu'on apprend dans la vidéo.

Le hook remplace le bloc par une carte vidéo (le lecteur ne se charge qu'au clic) et recense
toutes les vidéos du guide pour :
- `<!-- videos:accueil -->` : les vidéos à mettre en avant (page d'accueil) ;
- `<!-- videos:toutes -->`  : la vidéothèque complète ;
- `videos.json` à la racine du site : le repère ▶ dans le menu (javascripts/videos.js).

Image d'aperçu : img/videos/<identifiant>.jpg si elle existe (aucune requête vers YouTube ou
Vimeo avant le clic), sinon celle de YouTube. Vimeo n'en publie pas à une adresse fixe : pour une
vidéo Vimeo, déposez l'image dans commun/img/videos/ (son adresse figure dans
https://vimeo.com/api/oembed.json?url=<lien de la vidéo>, champ thumbnail_url).
"""
from __future__ import annotations

import html
import json
import re
from pathlib import Path

BLOC = re.compile(r'^!!! video "(?P<titre>[^"]+)"\n(?P<corps>(?:(?: {4}.*)?\n)+)', re.M)
IDENTIFIANT = re.compile(r"(?:youtu\.be/|[?&]v=|/embed/|/shorts/)([A-Za-z0-9_-]{11})")
SHAREPOINT = re.compile(r"(https://[\w.-]+\.sharepoint\.com/:v:/\S+?/([A-Za-z0-9_-]{20,}))(?=[?#\s]|$)(?:\?(?:\S*?&)?e=([A-Za-z0-9]+))?")
VIMEO = re.compile(r"vimeo\.com/(?:video/)?(\d+)(?:/([0-9a-f]{6,}))?(?:[^\s]*?[?&]h=([0-9a-f]{6,}))?")
MAX_ACCUEIL = 3

_videos: list[dict] = []          # recensement de la construction en cours


def _lire(titre: str, corps: str) -> dict:
    lignes = [l[4:] if l.startswith("    ") else l.strip() for l in corps.splitlines()]
    lignes = [l for l in lignes if l.strip()]
    if not lignes:
        raise ValueError(f"Vidéo « {titre} » : adresse de la vidéo manquante")
    adresse, _, duree = lignes[0].partition("·")
    video = {"titre": titre.strip(), "duree": duree.strip(), "resume": " ".join(l.strip() for l in lignes[1:])}
    if trouve := IDENTIFIANT.search(adresse):
        return {"id": trouve.group(1), "plateforme": "youtube", **video}
    if trouve := VIMEO.search(adresse):
        return {"id": trouve.group(1), "plateforme": "vimeo", "cle": trouve.group(2) or trouve.group(3) or "", **video}
    if trouve := SHAREPOINT.search(adresse):
        lien = trouve.group(1) + (f"?e={trouve.group(3)}" if trouve.group(3) else "")
        return {"id": trouve.group(2), "plateforme": "sharepoint", "lien": lien, **video}
    raise ValueError(f"Vidéo « {titre} » : adresse YouTube, Vimeo ou SharePoint non reconnue ({adresse.strip()})")


def _adresses(video: dict) -> tuple[str, str, str]:
    """Lecteur (chargé au clic, vide si la vidéo s'ouvre ailleurs), lien affiché à l'impression, plateforme."""
    if video.get("plateforme") == "sharepoint":
        return "", video["lien"], "SharePoint"
    if video.get("plateforme") == "vimeo":
        cle = video.get("cle", "")
        lecteur = f"https://player.vimeo.com/video/{video['id']}?" + (f"h={cle}&" if cle else "") + "dnt=1"
        return lecteur, f"https://vimeo.com/{video['id']}" + (f"/{cle}" if cle else ""), "Vimeo"
    lien = f"https://www.youtube-nocookie.com/embed/{video['id']}"   # sans cookie, comme le lecteur
    return lien + "?rel=0", lien, "YouTube"


def _titre_de_fiche(texte: str, defaut: str) -> str:
    h1 = re.search(r"^# (.+)$", texte, re.M)
    return h1.group(1).strip() if h1 else defaut


def on_files(files, config, **kwargs):
    """Recense les vidéos de toutes les fiches avant de construire les pages."""
    _videos.clear()
    for f in files.documentation_pages():
        texte = Path(f.abs_src_path).read_text(encoding="utf-8")
        for bloc in BLOC.finditer(texte):
            video = _lire(bloc["titre"], bloc["corps"])
            video.update(fiche=f.url, titre_fiche=_titre_de_fiche(texte, f.name))
            _videos.append(video)
    return files


def _racine(page) -> str:
    """Chemin relatif de la page vers la racine du site."""
    return "../" * page.url.count("/")


def _apercu(video: dict, racine: str, config) -> str:
    local = Path(config["docs_dir"]) / "img" / "videos" / f"{video['id']}.jpg"
    if local.exists():
        return f"{racine}img/videos/{video['id']}.jpg"
    if video.get("plateforme") in ("vimeo", "sharepoint"):
        return ""                    # pas d'image publique : le bouton ▶ s'affiche sur fond noir
    return f"https://i.ytimg.com/vi/{video['id']}/hqdefault.jpg"


def _image(src: str) -> str:
    return f'<img src="{src}" alt="" loading="lazy">' if src else ""


def _carte(video: dict, page, config) -> str:
    e = html.escape
    duree = f'<span class="tuto-video__duree">{e(video["duree"])}</span>' if video["duree"] else ""
    resume = f'<p class="tuto-video__resume">{e(video["resume"])}</p>' if video["resume"] else ""
    lecteur, lien, plateforme = _adresses(video)
    apercu = f'{_image(_apercu(video, _racine(page), config))}<span class="tuto-video__play" aria-hidden="true"></span>'
    if lecteur:                      # lecture dans la page, au clic (videos.js)
        bouton = (f'<button type="button" class="tuto-video__lecteur" data-lecteur="{e(lecteur)}" '
                  f'aria-label="Lire la vidéo : {e(video["titre"])}">{apercu}</button>')
    else:                            # la plateforme refuse l'intégration : nouvel onglet
        duree += '<span class="tuto-video__duree">S\'ouvre dans un nouvel onglet</span>'
        bouton = (f'<a class="tuto-video__lecteur" href="{e(lien)}" target="_blank" rel="noopener" '
                  f'aria-label="Regarder la vidéo dans un nouvel onglet : {e(video["titre"])}">{apercu}</a>')
    return (
        f'<div class="tuto-video" id="video-{video["id"]}">\n'
        f'<div class="tuto-video__entete"><span class="tuto-video__badge">Tuto vidéo</span>{duree}</div>\n'
        f'<p class="tuto-video__titre">{e(video["titre"])}</p>\n'
        f'{bouton}\n'
        f'{resume}\n'
        f'<p class="tuto-video__lien">Regarder sur {plateforme} : <a href="{e(lien)}">{e(lien)}</a></p>\n'
        f'</div>\n'
    )


def _vignettes(videos: list[dict], page, config, classe: str) -> str:
    if not videos:
        return '<p class="videos-vide">Aucune vidéo pour le moment.</p>'
    e, racine = html.escape, _racine(page)
    cartes = []
    for v in videos:
        duree = f'<span class="vignette-video__duree">{e(v["duree"])}</span>' if v["duree"] else ""
        cartes.append(
            f'<a class="vignette-video" href="{racine}{v["fiche"]}#video-{v["id"]}">'
            f'<span class="vignette-video__image">{_image(_apercu(v, racine, config))}'
            f'<span class="tuto-video__play" aria-hidden="true"></span>{duree}</span>'
            f'<span class="vignette-video__titre">{e(v["titre"])}</span>'
            f'<span class="vignette-video__fiche">Fiche : {e(v["titre_fiche"])}</span></a>')
    return f'<div class="{classe}">\n' + "\n".join(cartes) + "\n</div>\n"


def on_page_markdown(markdown, page, config, files, **kwargs):
    markdown = BLOC.sub(lambda b: _carte(_lire(b["titre"], b["corps"]), page, config) + "\n", markdown)
    markdown = markdown.replace("<!-- videos:accueil -->",
                                _vignettes(_videos[:MAX_ACCUEIL], page, config, "videos-grille videos-grille--accueil"))
    markdown = markdown.replace("<!-- videos:toutes -->",
                                _vignettes(_videos, page, config, "videos-grille"))
    return markdown


def on_post_build(config, **kwargs):
    index = [{"fiche": v["fiche"], "titre": v["titre"], "id": v["id"]} for v in _videos]
    (Path(config["site_dir"]) / "videos.json").write_text(json.dumps(index, ensure_ascii=False), encoding="utf-8")
