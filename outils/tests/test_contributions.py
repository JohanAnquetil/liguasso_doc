"""Interrupteur des contributions : extra.contributions (hooks/contributions.py)."""
from pathlib import Path
from types import SimpleNamespace

import pytest
import yaml

RACINE = Path(__file__).resolve().parents[2]


class Lecteur(yaml.SafeLoader):
    """Lit les configurations MkDocs en ignorant les balises Python (!!python/name:…)."""


Lecteur.add_multi_constructor("", lambda lecteur, balise, noeud: None)


def config(fichier):
    return yaml.load((RACINE / fichier).read_text(), Lecteur)


@pytest.fixture
def hook():
    from conftest import charger
    return charger("hook_contributions", "hooks/contributions.py")


BASE = ["javascripts/noyau.js", "javascripts/menu-mobile.js", "javascripts/impression.js", "javascripts/videos.js"]


def test_desactivees_aucun_script_de_contribution(hook):
    avec = BASE[:3] + hook.SCRIPTS + BASE[3:]
    assert hook.scripts_a_charger(avec, False) == BASE


def test_activees_scripts_ajoutes_avant_les_videos_sans_doublon(hook):
    attendu = BASE[:3] + hook.SCRIPTS + BASE[3:]
    assert hook.scripts_a_charger(BASE, True) == attendu
    assert hook.scripts_a_charger(attendu, True) == attendu          # liste locale déjà complète


def test_seul_true_active(hook):
    for extra, actif in [({}, False), ({"contributions": False}, False), ({"contributions": "oui"}, False), ({"contributions": True}, True)]:
        assert hook.actives({"extra": extra}) is actif


def test_reglages_actuels():
    assert config("mkdocs.base.yml")["extra"]["contributions"] is False      # guides en ligne : masquées
    assert config("mkdocs.test.yml")["extra"]["contributions"] is True       # bac à sable : visibles
    assert "hooks/contributions.py" in config("mkdocs.base.yml")["hooks"]
    for guide in ("mkdocs.association.yml", "mkdocs.departemental.yml"):
        assert "contributions" not in (RACINE / guide).read_text()            # un seul réglage, dans la base
