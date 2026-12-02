// Tests du modèle de l'éditeur visuel (commun/javascripts/editeur-fiche.js) :  npm run test:editeur
// 1. Lire puis réécrire chaque fiche du dépôt redonne exactement le même texte.
// 2. Modifier un bloc ne change que ce bloc.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const E = require('../../commun/javascripts/editeur-fiche.js');

const RACINE = path.resolve(__dirname, '..', '..');
const DOSSIERS = ['docs-association', 'docs-departemental', 'commun/partiels', 'brouillons'];
const fiches = DOSSIERS.flatMap((d) => fs.existsSync(path.join(RACINE, d))
  ? fs.readdirSync(path.join(RACINE, d)).filter((f) => f.endsWith('.md')).map((f) => path.join(d, f)) : []);

const lireFiche = (f) => fs.readFileSync(path.join(RACINE, f), 'utf8');
const lignesChangees = (a, b) => {
  const x = a.split('\n'), y = b.split('\n');
  const n = Math.max(x.length, y.length);
  return Array.from({ length: n }, (_, i) => i).filter((i) => x[i] !== y[i]);
};
const tousLesBlocs = (conteneur, acc = []) => {
  for (const b of conteneur.blocs) {
    acc.push(b);
    if (b.type === 'encadre') tousLesBlocs(b.enfants, acc);
    if (b.type === 'onglets') b.onglets.forEach((o) => tousLesBlocs(o.enfants, acc));
    if (b.type === 'liste') b.elements.forEach((e) => e.enfants && tousLesBlocs(e.enfants, acc));
  }
  return acc;
};

test('le dépôt contient bien des fiches à tester', () => {
  assert.ok(fiches.length > 50, `${fiches.length} fiches seulement`);
});

for (const f of fiches) {
  test(`relecture à l'identique : ${f}`, () => {
    const texte = lireFiche(f);
    assert.equal(E.ecrire(E.lire(texte)), texte);
  });
}

test('chaque fiche a des blocs modifiables, et l\'encadré « Accès » est verrouillé', () => {
  for (const f of fiches.filter((x) => x.startsWith('docs-departemental/'))) {
    const blocs = tousLesBlocs(E.lire(lireFiche(f)));
    assert.ok(blocs.some((b) => ['paragraphe', 'liste', 'titre'].includes(b.type)), f);
    for (const b of blocs.filter((b) => /^!!! chemin/.test(b.brut || ''))) assert.equal(b.type, 'verrou', f);
  }
});

test('modifier un paragraphe ne change que sa ligne', () => {
  const texte = lireFiche('docs-departemental/adhesions-lots.md');
  const m = E.lire(texte);
  const p = tousLesBlocs(m).find((b) => b.type === 'paragraphe' && b.texte.startsWith('Par défaut'));
  p.texte = 'Par défaut, seuls les lots **en cours** sont affichés.'; p.modifie = true;
  const apres = E.ecrire(m);
  assert.deepEqual(lignesChangees(texte, apres).length, 1);
  assert.match(apres, /seuls les lots \*\*en cours\*\* sont affichés\./);
});

test('modifier un élément de liste avec captures et encadré imbriqués ne change que sa ligne', () => {
  const texte = lireFiche('docs-departemental/adhesions-valider.md');
  const m = E.lire(texte);
  const liste = m.blocs.flatMap((b) => tousLesBlocs({ blocs: [b] })).find((b) => b.type === 'liste' && b.numerotee);
  liste.elements[0].texte += ' (modifié)'; liste.modifie = true;
  const apres = E.ecrire(m);
  const changees = lignesChangees(texte, apres);
  assert.equal(changees.length, 1, changees.map((i) => `${texte.split('\n')[i]} → ${apres.split('\n')[i]}`).join('\n'));
  assert.equal(E.ecrire(E.lire(apres)), apres);
});

test('modifier un texte dans un onglet ne change que lui', () => {
  const texte = lireFiche('docs-departemental/adhesions-import.md');
  const m = E.lire(texte);
  const onglets = m.blocs.find((b) => b.type === 'onglets');
  const p = onglets.onglets[0].enfants.blocs.find((b) => b.type === 'paragraphe');
  p.texte = p.texte.replace('Étape 1.', 'Étape 1 (modifiée).'); p.modifie = true; onglets.modifie = true;
  const apres = E.ecrire(m);
  assert.equal(lignesChangees(texte, apres).length, 1);
});

test('ajouter des blocs neufs', () => {
  const m = E.lire('# Titre\n\nTexte.\n');
  const encadre = E.nouveauBloc('tip');
  encadre.titre = 'Bon à savoir';
  encadre.enfants.blocs[0].texte = 'Pensez à enregistrer.';
  const liste = E.nouveauBloc('numeros');
  liste.elements[0].texte = 'Première étape';
  liste.elements.push({ ecart: [], marque: '1.', texte: 'Deuxième étape', enfants: null });
  m.blocs.push(encadre, liste);
  assert.equal(E.ecrire(m), '# Titre\n\nTexte.\n\n!!! tip "Bon à savoir"\n    Pensez à enregistrer.\n\n1. Première étape\n2. Deuxième étape\n');
});

test('supprimer un bloc', () => {
  const m = E.lire('Un.\n\nDeux.\n\nTrois.\n');
  m.blocs.splice(1, 1);
  assert.equal(E.ecrire(m), 'Un.\n\nTrois.\n');
});

test('nouvelle fiche vide', () => {
  assert.equal(E.ecrire(E.lire('')), '');
});

test('texte enrichi : Markdown vers HTML', () => {
  assert.equal(E.versHtml('Cliquez sur **Valider**, voir [Lots](adhesions-lots.md) et `page.pdf`.'),
    'Cliquez sur <strong>Valider</strong>, voir <a href="adhesions-lots.md">Lots</a> et <code>page.pdf</code>.');
  assert.equal(E.versHtml('astérisque **\\***'), 'astérisque <strong>&#42;</strong>');
  assert.equal(E.versHtml('<script>'), '&lt;script&gt;');
});

// ---------- Tuto vidéo ----------

test('une vidéo existante devient un bloc vidéo, relu et réécrit à l\'identique', () => {
  const md = '# T\n\n!!! video "Se connecter"\n    https://youtu.be/lMVnP_gSw5U · 3 min\n    Première\n    connexion.\n\nFin.\n';
  const m = E.lire(md);
  const v = m.blocs.find((b) => b.type === 'video');
  assert.deepEqual([v.titre, v.url, v.duree, v.resume], ['Se connecter', 'https://youtu.be/lMVnP_gSw5U', '3 min', 'Première connexion.']);
  assert.equal(E.ecrire(m), md);
});

test('le lien collé, quel que soit son format, devient le lien sans cookie', () => {
  for (const lien of ['https://www.youtube.com/watch?v=lMVnP_gSw5U&t=42', 'https://youtu.be/lMVnP_gSw5U?si=x',
    'https://www.youtube.com/shorts/lMVnP_gSw5U', ' https://www.youtube-nocookie.com/embed/lMVnP_gSw5U ']) {
    assert.equal(E.identifiantYoutube(lien), 'lMVnP_gSw5U', lien);
  }
  assert.equal(E.identifiantYoutube('https://vimeo.com/123456'), null);
  assert.equal(E.lienVideo('https://vimeo.com/1206472283/9edacda4db?fl=pl&fe=vl'), 'https://vimeo.com/1206472283/9edacda4db');
  assert.equal(E.lienVideo('https://player.vimeo.com/video/1206472283?h=9edacda4db'), 'https://vimeo.com/1206472283/9edacda4db');
  assert.equal(E.lienVideo('https://vimeo.com/123456'), 'https://vimeo.com/123456');
  assert.equal(E.lienVideo('https://x-my.sharepoint.com/:v:/g/personal/prenom_organisation_org/IQAUtFGrj3JLQK01lKYmgmL7AVF5nozHRqFQ6ohdAB1h07w?nav=eyJ&e=BMnB7F'),
    'https://x-my.sharepoint.com/:v:/g/personal/prenom_organisation_org/IQAUtFGrj3JLQK01lKYmgmL7AVF5nozHRqFQ6ohdAB1h07w?e=BMnB7F');
  const m = E.lire('# T\n');
  const v = Object.assign(E.nouveauBloc('video'), { titre: 'Mon "tuto"', url: 'https://youtu.be/lMVnP_gSw5U', duree: '', resume: '  À  voir. ' });
  m.blocs.push(v);
  assert.equal(E.ecrire(m), '# T\n\n!!! video "Mon \'tuto\'"\n    https://www.youtube-nocookie.com/embed/lMVnP_gSw5U\n    À voir.\n');
});

test('une vidéo incomplète bloque l\'envoi avec un message clair', () => {
  const m = E.lire('# T\n');
  const v = E.nouveauBloc('video');
  m.blocs.push(v);
  assert.equal(E.verifier(m), 'Collez le lien YouTube ou Vimeo de la vidéo.');
  v.url = 'https://exemple.org/1';
  assert.equal(E.verifier(m), "Ce lien n'est pas une vidéo YouTube ou Vimeo.");
  v.url = 'https://vimeo.com/1206472283/9edacda4db';
  assert.equal(E.verifier(m), 'Donnez un titre à la vidéo.');
  v.url = 'https://youtu.be/lMVnP_gSw5U';
  assert.equal(E.verifier(m), 'Donnez un titre à la vidéo.');
  v.titre = 'Titre';
  assert.equal(E.verifier(m), null);
});

test('les vidéos des vraies fiches sont toutes valides et intactes', () => {
  for (const f of ['docs-departemental/adhesions-import.md', 'docs-departemental/utilisateurs-associations.md', 'docs-association/connexion.md', 'docs-association/affiliation.md',
    'docs-association/adherents-gerer.md',
    'docs-association/adherents-nouveau.md',
    'docs-association/affiliation-contrat-etablissement.md',
    'docs-association/adherents-lots.md',
    'docs-association/adherents-import.md',
    'docs-association/affiliation-modifier.md']) {
    const m = E.lire(fs.readFileSync(path.join(RACINE, f), 'utf8'));
    const v = m.blocs.filter((b) => b.type === 'video');
    assert.ok(v.length >= 1, f);
    v.forEach((x) => { x.modifie = true; });
    assert.equal(E.verifier(m), null, f);
  }
});

test('changer le niveau d\'un titre', () => {
  const m = E.lire('# T\n\n## Section\n');
  Object.assign(m.blocs[1], { niveau: 3, modifie: true });
  assert.equal(E.ecrire(m), '# T\n\n### Section\n');
});

test('vidéo sans durée ni résumé : relue et réécrite proprement', () => {
  const md = '# T\n\n!!! video "Court"\n    https://youtu.be/lMVnP_gSw5U\n';
  const m = E.lire(md);
  const v = m.blocs[1];
  assert.deepEqual([v.type, v.duree, v.resume], ['video', '', '']);
  assert.equal(E.ecrire(m), md);
  v.modifie = true;
  assert.equal(E.ecrire(m), '# T\n\n!!! video "Court"\n    https://www.youtube-nocookie.com/embed/lMVnP_gSw5U\n');
});

test('nouvelle vidéo : bloc vide, à compléter', () => {
  const v = E.nouveauBloc('video');
  assert.deepEqual([v.type, v.titre, v.url, v.duree, v.resume, v.modifie], ['video', '', '', '', '', true]);
});

test('une vidéo non modifiée n\'est jamais bloquante, même mal écrite', () => {
  const m = E.lire('# T\n\n!!! video "X"\n    https://exemple.org/pas-youtube\n');
  assert.equal(E.verifier(m), null);                     // l'équipe corrigera : le contributeur n'y a pas touché
  m.blocs[1].modifie = true;
  assert.equal(E.verifier(m), "Ce lien n'est pas une vidéo YouTube ou Vimeo.");
});

test('une vidéo incomplète dans un onglet ou un encadré est aussi signalée', () => {
  const m = E.lire('# T\n\n!!! note\n    Texte\n');
  const v = Object.assign(E.nouveauBloc('video'), { url: 'https://youtu.be/lMVnP_gSw5U' });
  m.blocs[1].enfants.blocs.push(v);
  assert.equal(E.verifier(m), 'Donnez un titre à la vidéo.');
});

test('identifiant YouTube : liens invalides ou vides', () => {
  for (const lien of ['', null, undefined, 'https://youtu.be/court', 'lMVnP_gSw5U', 'https://www.youtube.com/']) {
    assert.equal(E.identifiantYoutube(lien), null, String(lien));
  }
});
