"""Hook de mesure d'audience (Umami) : balise ajoutée seulement si le guide est configuré."""
from types import SimpleNamespace as Objet

from conftest import charger

audience = charger("hook_audience", "hooks/audience.py")
REGLAGE = {"script": "https://stats.exemple.org/script.js", "site": "abc-123", "domaines": "guide.exemple.org"}


def test_sans_reglage_rien_n_est_ajoute():
    page = "<html><head></head><body></body></html>"
    assert audience.on_post_page(page, Objet(), {"extra": {}}) == page
    assert audience.balise({"script": "https://stats.exemple.org/script.js"}) == ""   # sans site


def test_balise_umami_dans_l_entete():
    html = audience.on_post_page("<head></head>", Objet(), {"extra": {"audience": REGLAGE}})
    assert html.startswith('<head><script defer src="https://stats.exemple.org/script.js" data-website-id="abc-123"')
    assert 'data-domains="guide.exemple.org"' in html
    assert "data-do-not-track" not in html            # tout le monde est compté, sauf refus explicite
