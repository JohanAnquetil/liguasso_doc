"""Interrupteur des contributions (hook MkDocs).

    extra:
      contributions: true    # ou false

Quand il vaut true, le guide charge les scripts des contributions : commentaires en bas de
page, bouton « Modifier » et « Proposer une nouvelle fiche ». Quand il vaut false (ou est
absent), ces scripts ne sont pas chargés : rien n'apparaît, rien n'est supprimé.

Réglage : mkdocs.base.yml pour les deux guides en ligne, mkdocs.test.yml pour le bac à sable.

Une page peut aussi les refuser (mentions légales…) : en tête de la fiche,

    ---
    contributions: false
    ---

le hook y place alors un repère `.sans-contributions`, et commentaires.js (dont dépendent
propositions.js et editeur-fiche.js) ne s'affiche pas sur cette page.
"""
from __future__ import annotations

SCRIPTS = ["javascripts/commentaires.js", "javascripts/editeur-fiche.js", "javascripts/propositions.js"]
AVANT = "javascripts/videos.js"   # les contributions se chargent juste avant ce script


def actives(config) -> bool:
    return (config.get("extra") or {}).get("contributions") is True


def scripts_a_charger(liste: list, contributions: bool) -> list:
    """Liste des scripts du guide, avec ou sans ceux des contributions (sans doublon)."""
    base = [s for s in liste if str(s) not in SCRIPTS]
    if not contributions:
        return base
    position = next((i for i, s in enumerate(base) if str(s) == AVANT), len(base))
    return base[:position] + SCRIPTS + base[position:]


def on_config(config):
    config["extra_javascript"] = scripts_a_charger(list(config["extra_javascript"]), actives(config))
    return config


REPERE = '<div class="sans-contributions" hidden></div>'


def on_page_content(html, page, **kwargs):
    if page.meta.get("contributions") is False:
        return html + REPERE
    return html
