# Paramètres comptables : régler l'export

!!! chemin "Accès"
    Dans le menu, cliquez sur **Paramétrage**, puis sur **Comptabilité**, puis sur **Paramétres comptables**.

C'est ici que se règle l'**export comptable** : la façon dont les pièces sont converties en écritures importables dans votre logiciel. L'écran **Gestion des paramètrages comptables** liste un paramétrage par structure : **LIGUE**, **UFOLEP** et **USEP**.

1. Sur la ligne de la structure, cliquez sur l'icône crayon (**Modifier**), dans la colonne **Actions**. L'icône en forme d'œil (**Visualiser**) affiche le paramétrage sans le modifier.
2. Réglez les blocs décrits ci-dessous.
3. Cliquez sur **Valider**. **Retour** quitte l'écran sans enregistrer.

![Liste des paramétrages : une ligne par structure, icônes Visualiser et Modifier](img/dep-plans-parametres.png)

Le paramétrage d'une structure comprend :

- en haut, le **Journal des ventes** et le **Journal des réglements** : les codes des journaux de votre logiciel de comptabilité. L'option **Comptabilité analytique** active l'analytique, et **Plan analytique** indique le plan utilisé ;
- **Compte général** : **Client unique** (un seul compte pour toutes les associations, choisi dans **Compte général client unique**, par exemple **411000 - CLIENTS**), **Manuellement** ou **Par numéro d'affiliation** ;
- **Compte tiers** : **Client unique**, **Manuellement**, **Par numéro d'affiliation** ou **Aucun**. Avec **Par numéro d'affiliation**, renseignez aussi le **Radical** et le **Nombre de caractères à droite** ;
- **Format** du fichier d'écritures, selon votre logiciel : **Sage i7**, **Sage 100c**, **Quadra / Quadratus** ou **Générique (pour Ciel, Ebp, etc)** ;
- **Paramètres généraux** :
    - **Les données comptables ont été transférées jusqu'au** : la date jusqu'à laquelle les écritures ont déjà été transférées vers votre logiciel ;
    - **Compte d'attente pour facturation de juin à décembre** : à activer pour que les factures de fin d'année utilisent le **compte d'attente** de chaque produit (voir le [plan comptable des produits](parametrage-plans-comptables.md#plan-comptable-des-produits-les-comptes-de-chaque-produit-facture)). Attention, Ligu'asso l'applique à tort dès juin (voir l'encadré ci-dessous) ;
    - **Inversé le sens au lieu d'avoir un montant négatif** : une écriture négative est passée dans le sens opposé, avec un montant positif.

![Modification du paramétrage comptable : journaux, compte général, compte tiers, format et paramètres généraux](img/dep-plans-export.png)

!!! warning "Activez l'option pour utiliser les comptes d'attente"
    Les comptes d'attente saisis dans le **Plan comptable des produits** ne sont utilisés que si l'option **Compte d'attente pour facturation de juin à décembre** est **activée** dans le paramétrage de la structure concernée (LIGUE, UFOLEP ou USEP). Si elle est désactivée, les factures sont transférées sans compte d'attente, même quand chaque produit en a un.

!!! danger "Erreur connue : la période appliquée est fausse"
    Le compte d'attente devrait concerner les factures de **septembre à décembre**. Ligu'asso l'applique à tort à celles de **juin à décembre**, comme l'indique le libellé de l'option. Les factures de juin, juillet et août passent donc elles aussi en compte d'attente : vérifiez-les avant le transfert vers votre logiciel de comptabilité.

## Étape suivante

Associez ensuite chaque produit et chaque mode de règlement à ses comptes dans les [plans comptables](parametrage-plans-comptables.md).
