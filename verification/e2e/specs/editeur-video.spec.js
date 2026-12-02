// Éditeur visuel : ajouter un tuto vidéo en collant un lien YouTube, changer le niveau d'un titre.
const { test, expect, unique } = require('../support/fixtures');

test.describe('Éditeur visuel : vidéos et titres', () => {
  test('une vidéo existante se modifie dans ses champs', async ({ visiteur }) => {
    await visiteur.ouvrir('/adhesions-import/');
    const fenetre = await visiteur.proposerUneModification();
    const carte = fenetre.editeur.locator('.editeur-video');
    await expect(carte.getByLabel('Lien de la vidéo')).toHaveValue(/lMVnP_gSw5U/);
    await expect(carte.getByLabel('Titre de la vidéo')).toHaveValue('Importer un fichier de demandes de licence');
    await expect(carte.getByLabel('Durée')).toHaveValue('7 min');
    await expect(carte.locator('.editeur-video-etat')).toHaveText('✓ Vidéo YouTube reconnue');
  });

  test('ajouter un tuto vidéo en collant le lien de la barre d\'adresse', async ({ visiteur, moderation }) => {
    const resume = unique('Ajout d\'une vidéo');
    await visiteur.ouvrir('/facturation/');
    const fenetre = await visiteur.proposerUneModification();

    await fenetre.ajouterApres(fenetre.editeur.locator('.editeur-titre--1'), 'Tuto vidéo');
    const carte = fenetre.editeur.locator('.editeur-video');
    await expect(carte.getByLabel('Lien de la vidéo')).toBeFocused();
    await carte.getByLabel('Lien de la vidéo').fill('https://exemple.org/12345');
    await expect(carte.locator('.editeur-video-etat')).toHaveText("Ce lien n'est pas une vidéo YouTube ou Vimeo.");
    await fenetre.envoyer({ resume, pseudo: 'Sam' });
    await expect(fenetre.message).toHaveText("Ce lien n'est pas une vidéo YouTube ou Vimeo.");

    await carte.getByLabel('Lien de la vidéo').fill('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=12');
    await expect(carte.locator('.editeur-video-etat')).toHaveText('✓ Vidéo YouTube reconnue');
    await fenetre.envoyer({ resume, pseudo: 'Sam' });
    await expect(fenetre.message).toHaveText('Donnez un titre à la vidéo.');

    await carte.getByLabel('Titre de la vidéo').fill('Facturer une fédération');
    await carte.getByLabel('Durée').fill('4 min');
    await carte.getByLabel('Résumé').fill('Créer la facture puis l\'envoyer.');
    expect(await fenetre.markdown()).toContain(
      '!!! video "Facturer une fédération"\n    https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ · 4 min\n    Créer la facture puis l\'envoyer.\n');

    await fenetre.envoyer({ resume, pseudo: 'Sam' });
    await expect(fenetre.merci).toBeVisible();
    await moderation.afficher('Propositions');
    const diff = moderation.carte(resume).locator('.diff');
    await expect(diff.locator('.plus', { hasText: '!!! video "Facturer une fédération"' })).toBeVisible();
    await expect(diff.locator('.moins')).toHaveCount(0);                       // rien d'autre n'a bougé
  });

  test('pas de vidéo dans un encadré (le guide ne l\'y afficherait pas)', async ({ visiteur }) => {
    await visiteur.ouvrir('/affiliations-corriger/');
    const fenetre = await visiteur.proposerUneModification();
    const dansEncadre = fenetre.editeur.locator('.editeur-encadre .editeur-ajouter').first();
    await dansEncadre.hover();
    await dansEncadre.locator('.editeur-plus').click();
    await expect(fenetre.fenetre.locator('.editeur-menu:not([hidden]) .editeur-choix', { hasText: 'Paragraphe' })).toBeVisible();
    await expect(fenetre.fenetre.locator('.editeur-menu:not([hidden]) .editeur-choix', { hasText: 'Tuto vidéo' })).toHaveCount(0);
  });

  test('changer un sous-titre en sous-section', async ({ visiteur }) => {
    await visiteur.ouvrir('/adhesions-lots/');
    const fenetre = await visiteur.proposerUneModification();
    const ligne = fenetre.editeur.locator('.editeur-titre-ligne').first();
    const texte = (await ligne.locator('.editeur-titre').textContent()).trim();
    await expect(ligne.getByTitle('Niveau du titre')).toHaveValue('2');
    await ligne.getByTitle('Niveau du titre').selectOption({ label: 'Sous-section' });
    expect(await fenetre.markdown()).toContain(`\n### ${texte}\n`);
  });
});
