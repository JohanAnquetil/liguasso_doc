#!/usr/bin/env bash
# Sauvegarde des données du serveur : statistiques (Umami, PostgreSQL) et commentaires (SQLite).
# Lancée chaque nuit par cron (installé par le déploiement, .github/workflows/deploy.yml).
# Les fichiers vont dans ~/sauvegardes (ou $SAUVEGARDES) ; ceux de plus de 30 jours sont supprimés.
#
# Restaurer (depuis le dossier du projet, sur le serveur) :
#   gunzip -c ~/sauvegardes/umami-AAAA-MM-JJ.sql.gz | docker compose exec -T umami-db psql -U umami umami
#   commentaires : arrêter le service, remplacer /donnees/commentaires.sqlite3 par le fichier décompressé.
set -euo pipefail
cd "$(dirname "$0")/.."
DEST="${SAUVEGARDES:-$HOME/sauvegardes}"
mkdir -p "$DEST" && chmod 700 "$DEST"
JOUR=$(date +%F)
dc() { docker compose --profile prod "$@" </dev/null; }   # </dev/null : ne rien lire de l'appelant
erreurs=0

if dc exec -T umami-db pg_dump -U umami umami | gzip > "$DEST/.umami.tmp"; then
  mv "$DEST/.umami.tmp" "$DEST/umami-$JOUR.sql.gz"
else
  rm -f "$DEST/.umami.tmp"; echo "$(date '+%F %T') ERREUR : sauvegarde Umami"; erreurs=1
fi

# Copie cohérente de la base SQLite (mode WAL) avec l'API de sauvegarde de SQLite
if dc exec -T commentaires python -c "
import os, sqlite3, sys
copie = '/tmp/sauvegarde.sqlite3'
source, cible = sqlite3.connect('/donnees/commentaires.sqlite3'), sqlite3.connect(copie)
source.backup(cible); cible.close(); source.close()
sys.stdout.buffer.write(open(copie, 'rb').read()); os.remove(copie)
" | gzip > "$DEST/.commentaires.tmp"; then
  mv "$DEST/.commentaires.tmp" "$DEST/commentaires-$JOUR.sqlite3.gz"
else
  rm -f "$DEST/.commentaires.tmp"; echo "$(date '+%F %T') ERREUR : sauvegarde des commentaires"; erreurs=1
fi

find "$DEST" -name '*.gz' -mtime +30 -delete
[ "$erreurs" = 0 ] && echo "$(date '+%F %T') Sauvegarde faite : $(ls "$DEST" | grep -c "$JOUR") fichiers du $JOUR"
exit "$erreurs"
