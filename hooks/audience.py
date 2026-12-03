"""Mesure d'audience anonyme avec Umami (hook MkDocs).

    extra:
      audience:
        script: https://stats.guide-liguasso.laligue.org/script.js   # adresse du script Umami
        site: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx                    # « Website ID » du guide
        domaines: guide-liguasso.laligue.org                          # seuls domaines comptés

Sans ce réglage (ou sans « site »), rien n'est ajouté aux pages. Umami ne dépose aucun cookie et
ne conserve pas l'adresse IP. Le script ajouté :
- ne compte que les visites sur « domaines » (ni le bac à sable, ni une copie du site) ;
- compte aussi les navigateurs réglés sur « Ne pas me pister » (choix de l'équipe : le public est
  professionnel, et le refus reste possible avec le bouton des mentions légales) ;
- ne compte plus un visiteur qui l'a refusé : Umami lit la clé « umami.disabled » du
  navigateur, posée par le bouton « Ne pas être compté » des mentions légales.
"""
from __future__ import annotations

import html


def balise(reglage: dict | None) -> str:
    reglage = reglage or {}
    if not reglage.get("script") or not reglage.get("site"):
        return ""
    e = html.escape
    domaines = f' data-domains="{e(reglage["domaines"])}"' if reglage.get("domaines") else ""
    return (f'<script defer src="{e(reglage["script"])}" data-website-id="{e(reglage["site"])}"'
            f'{domaines}></script>')


def on_post_page(output, page, config, **kwargs):
    script = balise((config.get("extra") or {}).get("audience"))
    return output.replace("</head>", script + "\n</head>", 1) if script else output
