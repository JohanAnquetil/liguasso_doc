# Déclaration d'effectifs

!!! chemin "Accès"
    - Dans le menu, cliquez sur **Statistiques et Extractions**, puis sur **Extractions**, puis sur **Déclaration d'effectifs**.

La **déclaration d'effectifs** certifie les effectifs enregistrés de votre département de la saison passée, elle est demandée tous les ans. elle doit être validée et signée par chaque fédération. La Ligue s'en sert pour refacturer ses parts. Ici, dans ce menu, vous avez la possibilité de l'afficher ou l'exporter.

!!! video "Comprendre la déclaration d'effectifs"
    <https://vimeo.com/1252313856> · 10 min
    Comment les effectifs sont comptés, une seule fois par structure et par adhérent, et comment les vérifier avec les extractions ou la balance comptable.

[Télécharger le fichier Excel avec les tableaux croisés dynamiques](fichiers/sample_balance_declaration-d-effectif.xlsx){ .md-button download }

![Menu Déclaration d'effectif](img/dep-effectifs-menu.png)

Choisissez la **Saison** (le **Département** est déjà rempli), puis cliquez sur **Afficher les données** pour consulter la déclaration à l'écran, ou sur **Exporter les données** pour la télécharger.

![Paramètres de la déclaration des effectifs](img/dep-effectifs-parametres.png)

## Comment les effectifs sont comptés

La déclaration reprend les effectifs **réellement enregistrés dans Ligu'asso**. Elle ne part plus des effectifs facturés, comme le faisait Affiligue, mais des effectifs **enregistrés** dans le menu **adhesion**.

Chaque structure et chaque adhérent n'est compté **qu'une fois**, parce que la Ligue ne refacture qu'une seule part :

- une association à la fois UFOLEP et USEP figure dans la ligne **UFOLEP + USEP**, et ni dans la ligne UFOLEP seule, ni dans la ligne USEP seule. Pour connaître le nombre total d'associations USEP, additionnez donc ces deux lignes ;
- le décompte se fait pour les trois catégories d'affiliation, qui ont chacune leur tarif national : **associations**, **associations scolaires** et **structures non associatives** ;
- pour les adhérents, le décompte part des licenciés UFOLEP et USEP, puis USEP seuls, UFOPASS seuls et UFOLEP seuls. Les **adhérents uniquement socioculturels** viennent en dernier.
Chaque adhérent et/ou structure n'est compatabilisée qu'une seule fois.

## Corriger la déclaration

Les chiffres de la déclaration sont un minimum : vous ne pouvez pas déclarer moins. Si vous avez davantage d'effectifs, par exemple une association ou des cartes que vous n'avez pas saisies dans Ligu'asso, exportez le tableau en vous rendant dans l'item **Statistiques et Extractions** puis **Extractions** et **Déclaration d'effectif** puis cliquez sur exportez les données.

![Exporter les données](img/exporter_declaration_d_effectif.png)

Ensuite, vous pourrez modifier les chiffres dans le tableau.

!!! warning 
    Attention, le fichier étant au format CSV, le total ne sera pas calculé automatiquement. Nous vous demandons de mettre en rouge le chiffre modifier, le confédéral fera ces nouveaux calculs.

## Vérifier vos effectifs

Vous avez deux façons de retrouver vos effectifs de fin de saison.

### À partir des effectifs enregistrés

Faites des [extractions d'adhérents](statistiques.md#extraire-les-adherents). Il n'existe pas de sortie qui réunit toutes les fédérations : pour tout retrouver, faites la **Sortie simple Ligue**, la **Sortie simple Ufolep** et la **Sortie simple Usep**. Vous pourrez comparer les tableaux, il faudra comparer sans les doubles affiliations et adhésions (Les associations et adhérents ne sont comptabilisés une seule fois pour rappel).

### À partir de ce que vous avez facturé

Dans **Comptabilité**, puis **Livres comptables**, exportez la **Balance** de la saison (voir [Comptabilité](comptabilite.md)) :

- si la Ligue facture pour tout le monde, la balance LIGUE suffit ;
- si chaque fédération facture, exportez les balances LIGUE, UFOLEP et USEP.

La balance détaille chaque produit facturé, quantité et montant. Le fichier exporté a une ligne par produit, ce qui le rend difficile à lire. Le [classeur d'analyse de la balance](fichiers/sample_balance_declaration-d-effectif.xlsx), en haut de page, en fait une synthèse avec des tableaux croisés dynamiques :

1. L'onglet **source** rappelle où exporter la balance dans Ligu'asso.
2. Collez votre balance dans l'onglet **Balance (5)**, à la place des données d'exemple.
3. Dans l'onglet **Synthése ufolep**, cliquez sur **Données**, puis sur **Actualiser tout**.

Les tableaux donnent, par produit, la quantité facturée et le montant total : adhésions, affiliations et autres produits. Pour chaque part, le montant divisé par la quantité doit redonner le tarif de la part départementale. Sinon, une adhésion a été facturée à un autre tarif, par exemple supprimée puis refacturée.

Si vous avez fait les transferts comptables, la balance doit correspondre à votre comptabilité. Un écart signale un transfert oublié ou une régularisation faite directement dans votre logiciel comptable.
