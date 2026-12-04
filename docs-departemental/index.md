---
hide:
  - toc
contributions: false
---

<div class="accueil-hero" markdown>

# Bienvenue sur le guide Ligu'asso

<p class="accueil-sous-titre">Pour les gestionnaires et administrateurs des fédérations départementales.</p>

Affilier une association, valider des adhésions, facturer, exporter vers la comptabilité : tout est expliqué pas à pas, avec des captures d'écran.

</div>

## En vidéo

<!-- videos:accueil -->

[Tous les tutos vidéo](videos.md){ .md-button }

## Comment ça marche

<div class="etapes" markdown>

<div class="etape" markdown>
<span class="etape-num">1</span>
**Vous paramétrez**

En début de saison ou en cas de besoin, vous [créez les produits](parametrage-produits.md#creer-un-produit) qui manquent et [ajustez les prix](parametrage-produits.md#modifier-le-prix-dun-produit). Vous vérifiez aussi les plans comptables des [produits](parametrage-plans-comptables.md#plan-comptable-des-produits-les-comptes-de-chaque-produit-facture) et des [modes de règlement](parametrage-plans-comptables.md#plan-comptable-des-modes-de-reglement-ou-enregistrer-les-encaissements).
</div>

<div class="etape" markdown>
<span class="etape-num">2</span>
**L'association saisit**

Elle remplit son affiliation et ses adhésions, puis les **transmet** à la fédération.
</div>

<div class="etape" markdown>
<span class="etape-num">3</span>
**Vous validez**

Vous contrôlez et **validez** les affiliations et les adhésions. Vous pouvez aussi saisir directement pour le compte d'une association.

Pour une nouvelle association, créez son [compte tiers](parametrage-plans-comptables.md#plan-comptable-tiers-le-compte-de-chaque-association) avant de la facturer.
</div>

<div class="etape" markdown>
<span class="etape-num">4</span>
**Vous facturez**

Vous préfacturez, suivez les règlements, puis exportez les écritures vers votre logiciel comptable.
</div>

</div>

## Par où commencer

<div class="cartes" markdown>
[**Ma fédération**<br><span>Coordonnées, responsables, horaires, bas de facture</span>](ma-federation.md)
[**Créer une affiliation**<br><span>Le parcours complet, Ligue, UFOLEP et USEP</span>](affiliations-creer.md)
[**Donner accès aux associations**<br><span>Transmettre les identifiants Ligu'asso</span>](utilisateurs-associations.md)
[**Campagne de réaffiliation**<br><span>Inviter les associations à renouveler</span>](reaffiliation-campagne.md)
[**Valider en masse**<br><span>Traiter de nombreuses adhésions d'un coup</span>](adhesions-valider.md)
[**Facturation et règlements**<br><span>Préfacturer, suivre les règlements, faire une remise</span>](facturation.md)
[**Transfert comptable**<br><span>Exporter les écritures vers votre logiciel</span>](comptabilite.md)
[**Limitations connues**<br><span>Ce qui ne marche pas encore, et comment faire en attendant</span>](limitations.md)
</div>

## Questions fréquentes

<div class="faq" markdown>

### Affiliations

??? question "Comment remplacer un membre du bureau d'une association ?"
    On ne modifie pas le nom d'un membre du bureau : on **supprime** la personne qui occupe le poste, puis on **ajoute** la nouvelle. Changer le nom, le prénom ou la date de naissance transférerait les accès de l'ancien membre au nouveau.

    1. Dans **Affiliation** > **Gérer les affiliations**, recherchez l'association, puis cliquez sur le bouton de modification.
    2. À l'étape **Bureau et référents**, supprimez le membre qui occupe le poste.
    3. Ajoutez la nouvelle personne au même poste avec **Ajouter**.
    4. **Allez au bout de la démarche** et validez la nouvelle affiliation : sans cette validation, le changement n'est pas enregistré.

    → [Corriger une affiliation](affiliations-corriger.md#remplacer-ou-supprimer-un-membre-du-bureau)

### Facturation et comptabilité

??? question "Une pièce est déséquilibrée de quelques centimes dans le transfert comptable : pourquoi ?"
    C'est un **problème connu**, il ne vient pas d'une erreur de votre part.

    Dans certains cas, Ligu'asso arrondit les montants différemment entre le total de la facture et ses lignes de détail (ventilation entre les quote-parts fédé, Ligue, UFOLEP/USEP, assurance…). Il peut alors y avoir un écart de quelques centimes entre le débit et le crédit d'une même pièce. Cela arrive surtout quand un tarif a été modifié en cours de saison.

    Le prestataire est en train de corriger le problème. **Vous n'avez rien à faire** : les pièces concernées seront corrigées une fois le correctif livré.

    Un écart de **plusieurs euros** n'a pas la même origine (ligne manquante, compte non renseigné…) : dans ce cas, [contactez le support](mailto:support.liguasso@laligue.org).

??? question "Mon produit n'apparaît pas dans la facture que je suis en train d'éditer"
    Ouvrez le produit dans **Paramétrage** > **Facturation** > **Gestion des produits** et vérifiez sa **Famille de tarif** : elle doit être **AUTRE - Autres produits**. Avec une autre famille (adhésion, affiliation), le produit ne peut pas être ajouté à une facture.

    Si le produit n'apparaît pas non plus dans la liste des produits, décochez **Mes produits** et **Produits calculés**, puis relancez la recherche. → [Créer et gérer les produits facturés](parametrage-produits.md)

??? question "Mon produit ne passe pas en compte d'attente"
    Deux réglages sont nécessaires :

    1. dans **Paramétrage** > **Comptabilité** > **Paramétres comptables**, pour la structure concernée (LIGUE, UFOLEP ou USEP), activez l'option **Compte d'attente pour facturation de juin à décembre** ;
    2. dans le **Plan comptable des produits**, vérifiez que le produit a bien un **compte d'attente**.

    Attention : Ligu'asso applique à tort le compte d'attente dès juin, au lieu de septembre. → [Paramètres comptables](parametrage-comptable.md)

</div>

<div class="contact" markdown>
**Une difficulté ?**
Les situations les plus courantes sont dans [Ça ne marche pas comme prévu](probleme.md). Sinon, contactez le support :
[support.liguasso@laligue.org](mailto:support.liguasso@laligue.org)
</div>
