# Gérer les écoles et leurs classes

!!! chemin "Accès"
    Dans le menu, cliquez sur **Affiliation**, puis sur **Gérer les écoles**.

Cet écran affiche les écoles des associations USEP et leurs classes, saison par saison. Les classes ne se créent pas ici : une classe apparaît quand un premier élève y est importé.

![Menu Affiliation, Gérer les écoles](img/dep-ecoles-menu.png)

## Consulter les écoles d'une association

1. Choisissez la **Saison** et l'**Association**, puis cliquez sur **Afficher**.
2. Les écoles de l'association s'affichent avec leur **Nom** et leur **RNE** (code UAI).
3. Pour ouvrir une école, cliquez sur l'icône en forme d'œil, dans la colonne **Actions**. L'icône en forme de crayon permet de la modifier.

![Liste des écoles d'une association](img/dep-ecoles-liste.png)

## Consulter les classes d'une école

La fiche **Information de l'école** affiche le **Code RNE**, le **Nom**, l'adresse et le **Correspondant.e** de l'école. Le bloc **Liste des classes** affiche, pour chaque classe, son nom, son **Enseignant**, l'adresse e-mail de l'enseignant et la **Liste des niveaux**. En bas de la fiche figure le **Contrat d'établissement**.

![Fiche Information de l'école](img/dep-ecoles-fiche.png)

## Créer une nouvelle classe

Une classe se crée en important un premier élève : l'import crée l'adhésion de l'élève et ajoute sa classe à l'école.

!!! note "Avant de commencer"
    L'école doit déjà exister pour l'association et la saison : elle doit apparaître dans **Gérer les écoles**.

1. Préparez un fichier Excel ou CSV avec les colonnes **Sexe**, **Nom**, **Prenom**, **Date de naissance**, **Classe** et **Niveau**. Saisissez une ligne par élève. Dans la colonne **Classe**, indiquez le nom de la nouvelle classe, par exemple « A ». Dans la colonne **Niveau**, indiquez son niveau, par exemple « CM1 ».
2. Dans le menu, cliquez sur **Adhésion**, puis sur **Importer des adhésions**.
3. **Étape 1.** Choisissez la **Catégorie d'adhérents** **Licenciés Usep Enfant**, l'**Association** et la **Date de validation**, puis cliquez sur **suivant**.
4. **Étape 2.** Choisissez l'**Ecole** : elle sera attribuée à tous les enfants du fichier.
5. **Étape 3.** Cliquez sur **Parcourir...**, sélectionnez votre fichier (300 lignes au maximum), puis cliquez sur **Suivant**.
6. **Étape 4.** Vérifiez que chaque colonne du fichier correspond à la bonne **Colonne de destination**, notamment **Classe \*** et **Niveau \***, puis cliquez sur **Suivant**.
7. **Étape 6.** Ligu'asso indique le nombre de nouveaux adhérents et de nouvelles adhésions. Cliquez sur **Importer les données**.
8. À la question « Importation terminée, voulez-vous valider les adhésions ? », cliquez sur **Valider les adhésions**.

La classe apparaît alors dans la **Liste des classes** de l'école, avec son niveau. L'élève apparaît dans **Gérer les adhésions** avec l'état **validée**.

![Fichier d'import avec les colonnes Classe et Niveau](img/dep-ecoles-fichier-exemple.png)

![Étapes 1 à 3 de l'import : catégorie, école et fichier](img/dep-ecoles-import-etapes.png)

![Étape 4 : correspondance des colonnes](img/dep-ecoles-import-etape4.png)

![Confirmation de l'import](img/dep-ecoles-import-confirmer.png)

![Validation des adhésions importées](img/dep-ecoles-import-valider.png)

## Voir aussi

- [Importer un fichier d'adhésions](adhesions-import.md)
- [Documents d'affiliation et sections](affiliations-annexes.md)
