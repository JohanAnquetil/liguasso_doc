# Suivre et valider les lots d'adhésions

!!! chemin "Accès"
    Dans le menu, cliquez sur **Adhésion**, puis sur **Lots**.

Un **lot** est un ensemble d'adhérents importés depuis un fichier Excel ou CSV (`.xls`, `.xlsx` ou `.csv`). Tant qu'elles ne sont pas validées, les adhésions issues d'un import ne se trouvent pas dans **Gérer les adhésions**, mais ici. Vous pouvez aussi créer un lot vous-même pour [valider des adhésions en masse](adhesions-valider.md).

![Liste des lots](img/dep-lots.png)

## Lire la liste des lots

Pour chaque lot, le tableau indique :

- son numéro (**ID**), son **Libellé** et l'**Association** ;
- le nombre d'adhésions (**Nb adhes.**), dont les validées (**Nb adhes. validées**) et les refusées (**Nb adhes. refusées**) ;
- les dates de création (**Créé le**), de transfert (**Transfert le**) et de validation (**Validé le**), avec leur auteur (**par**).

Par défaut, seuls les lots en cours sont affichés. Cochez **Afficher l'historique des lots validés** pour voir aussi les lots déjà validés.

Dans la colonne **Actions**, chaque lot propose trois icônes : **Visualiser** (l'œil), **Supprimer** et **Valider**.

![Lots](img/dep-lots-liste.png)

## Valider les adhésions d'un lot

Quel que soit l'état des adhésions importées, vous pouvez les valider depuis cet écran. Cliquez sur l'icône **Visualiser** : la liste des adhésions du lot s'affiche.

![Adhésions d'un lot](img/dep-lot-adhesions.png)

=== "Valider une partie du lot"

    Cochez les adhésions concernées, puis cliquez sur **Valider les éléments sélectionnés**.

    ![Valider une sélection](img/dep-lot-valider.png)

=== "Valider tout le lot"

    Cliquez sur **Tout sélectionner**, en haut à gauche, puis sur **Tout valider**.

Dans les deux cas, un message confirme la validation.

![Message de validation](img/dep-lot-message.png)

Les adhésions validées sont signalées comme telles dans le lot, qui conserve la liste complète.

![Lot validé](img/dep-lot-valide.png)

Une fois validées, elles apparaissent dans **Gérer les adhésions** à l'état **validée** : recherchez l'association concernée.

![Retrouver les adhésions](img/dep-lot-retrouver.png)
