"""Lien « Mentions légales » du pied de page (hook MkDocs).

Le pied de page (copyright de mkdocs.base.yml) pointe vers « @racine/mentions-legales/ » :
le hook remplace « @racine/ » par le chemin relatif de chaque page vers la racine du guide,
pour que le lien fonctionne aussi bien en local qu'en ligne (/association/, /departemental/).
"""


def on_post_page(output, page, config, **kwargs):
    return output.replace('href="@racine/', 'href="' + "../" * page.url.count("/"))
