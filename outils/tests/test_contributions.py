"""Contributions (commentaires, Modifier, nouvelle fiche) : masquées sur les guides en ligne, actives sur /test."""
from pathlib import Path

import yaml

RACINE = Path(__file__).resolve().parents[2]
CONTRIBUTIONS = {"javascripts/commentaires.js", "javascripts/editeur-fiche.js", "javascripts/propositions.js"}


class Lecteur(yaml.SafeLoader):
    """Lit les configurations MkDocs en ignorant les balises Python (!!python/name:…)."""


Lecteur.add_multi_constructor("", lambda lecteur, balise, noeud: None)


def scripts(fichier):
    return set(yaml.load((RACINE / fichier).read_text(), Lecteur).get("extra_javascript") or [])


def test_les_guides_en_ligne_n_ont_pas_les_contributions():
    assert not scripts("mkdocs.base.yml") & CONTRIBUTIONS
    for guide in ("mkdocs.association.yml", "mkdocs.departemental.yml"):
        assert "extra_javascript" not in (RACINE / guide).read_text(), f"{guide} ne doit pas réactiver les contributions"


def test_le_bac_a_sable_garde_les_contributions():
    assert CONTRIBUTIONS <= scripts("mkdocs.test.yml")
    assert scripts("mkdocs.base.yml") <= scripts("mkdocs.test.yml")
