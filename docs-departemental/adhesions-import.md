# Importer un fichier d'adhésions

!!! chemin "Accès"
    Dans le menu, cliquez sur **Adhésion**, puis sur **Importer des adhésions**.

L'import crée ou renouvelle en une seule fois de nombreuses adhésions d'une association, à partir d'un fichier Excel ou CSV.

!!! video "Importer un fichier de demandes de licence"
    https://www.youtube-nocookie.com/embed/lMVnP_gSw5U · 7 min
    Choisir la saison et le type de licence, déposer le fichier CSV, puis vérifier et valider l'import.

![Menu Importer des adhésions](img/dep-import-menu.png)

=== "Adhérents et licenciés"

    **Étape 1.** Choisissez la **Catégorie d'adhérents** (**Adhérents Socioculturels**, **Licenciés Ufolep**, **Adhérents Ufopass** ou **Participants Tipo**), l'**Association** concernée et la **Date de validation**. La **Saison** est celle en cours. Cliquez sur **suivant**.

    ![Étape 1](img/dep-import-etape1.png)

    **Étape 2.** Choisissez l'activité attribuée à **tous** les adhérents du fichier. Si les adhérents ont des activités différentes, préparez un fichier par activité.

    **Étape 3.** Sélectionnez le fichier, au format Excel ou CSV.

    --8<-- "colonnes-import-adherents.md"

    ![Étape 3](img/dep-import-etape3.png)

    **Étape 4.** Faites correspondre chaque colonne du fichier au champ de Ligu'asso, si la correspondance n'est pas automatique.

    ![Étape 4](img/dep-import-etape4.png)

    **Étape 5.** Cette étape n'apparaît que si des erreurs sont détectées. Pour chaque ligne en erreur, décochez-la pour l'exclure de l'import, ou corrigez la valeur. Par exemple, si le sexe n'a pas été reconnu, choisissez-le dans la liste déroulante de la ligne.

    ![Erreurs détectées](img/dep-import-erreurs.png)

    ![Correction manuelle](img/dep-import-correction.png)

    **Étape 6.** Cliquez sur **Importer les données**.

    ![Étape 6](img/dep-import-etape6.png)

    ![Import terminé](img/dep-import-termine.png)

=== "Élèves (USEP)"

    !!! tip "À faire avant"
        Vérifiez que l'école existe dans [Gérer les écoles](affiliations-ecoles.md). La classe de chaque élève vient de la colonne **Classe** du fichier : si elle n'existe pas encore, l'import la crée dans l'école.

    **Étape 1.** Choisissez la **Catégorie d'adhérents** **Licenciés Usep Enfant**, l'**Association** et la **Date de validation**, puis cliquez sur **suivant**.

    **Étape 2.** Choisissez l'**Ecole** : elle sera attribuée à tous les enfants du fichier.

    **Étape 3.** Sélectionnez le fichier, au format Excel ou CSV.

    --8<-- "colonnes-import-eleves.md"

    **Étape 4.** Faites correspondre les colonnes, si la correspondance n'est pas automatique.

    **Étape 5.** Corrigez les anomalies détectées avant le transfert.

    **Étape 6.** Cliquez sur **Importer les données**, puis sur **Valider les adhésions**.

## Retrouver les imports

Chaque fichier importé forme un lot. Les adhésions importées se valident et se suivent dans [Lots](adhesions-lots.md) : elles n'apparaissent dans **Gérer les adhésions** qu'une fois validées.
