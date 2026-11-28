# Importer un fichier d'adhésions

!!! chemin "Accès"
    Dans le menu, cliquez sur **Adhésion**, puis sur **Importer des adhésions**.

L'import crée ou renouvelle de nombreuses adhésions en une seule fois, à partir d'un fichier Excel ou CSV, et les transmet directement à votre fédération.

=== "Adhérents et licenciés"

    **Étape 1.** La **Saison** et l'**Association** sont déjà remplies. Choisissez la **Catégorie d'adhérents** (**Adhérents Socioculturels** ou **Licenciés Ufolep**) et la **Date de validation**, puis cliquez sur **suivant**.

    ![Étape 1](img/import-etape1.png)

    **Étape 2.** Choisissez l'activité attribuée à **tous** les adhérents du fichier. Si vos adhérents ont des activités différentes, préparez un fichier par activité.

    ![Étape 2](img/import-etape2.png)

    **Étape 3.** Sélectionnez le fichier, au format Excel ou CSV.

    --8<-- "colonnes-import-adherents.md"

    ![Étape 3](img/import-etape3.png)

    **Étape 4.** Faites correspondre chaque colonne du fichier au champ de Ligu'asso, si la correspondance n'est pas automatique.

    ![Étape 4](img/import-etape4.png)

    **Étape 5.** Si des anomalies sont détectées, corrigez-les avant le transfert.

    **Étape 6.** Cliquez sur **Importer les données**. Un message confirme la fin de l'import.

    ![Étape 6](img/import-etape6.png)

    ![Import terminé](img/import-termine.png)

=== "Élèves (USEP)"

    !!! tip "À faire avant"
        Vérifiez vos classes, leurs niveaux et leurs enseignants dans [Sections et écoles](association-sections.md). L'import se fait **par classe** : préparez autant de fichiers que de classes.

    **Étape 1.** Choisissez la **Catégorie d'adhérents** **Licenciés Usep Enfant** et la **Date de validation**, puis cliquez sur **suivant**.

    **Étape 2.** Choisissez l'école et la classe des élèves du fichier.

    ![Étape 2 — choix de la classe](img/eleves-etape2.png)

    **Étape 3.** Sélectionnez le fichier, au format Excel ou CSV.

    --8<-- "colonnes-import-eleves.md"

    ![Étape 3](img/eleves-etape3.png)

    **Étape 4.** Faites correspondre les colonnes, si la correspondance n'est pas automatique.

    **Étape 5.** Corrigez les anomalies détectées avant le transfert.

    ![Étape 5 — correction des anomalies](img/eleves-etape5.png)

    **Étape 6.** Confirmez l'import.

    ![Étape 6](img/eleves-etape6.png)

## Retrouver ses imports

Chaque fichier importé forme un **lot**, que vous suivez dans [Lots](adherents-lots.md), avec le nombre d'adhésions validées et refusées. Tant que la fédération ne les a pas validées, les adhésions importées n'apparaissent pas dans **Gérer les adhésions**. Une fois validées, elles y figurent à l'état **validée**.
