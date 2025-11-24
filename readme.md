# JobApp – Notes d’installation et d’utilisation

Application Electron/Vue pour gérer une recherche d’emploi avec 4 entités : Employés, Companies, Jobs, Contacts (CRUD complet + édition pour Employés/Jobs).

## Prérequis
- Node.js (npm)
- MariaDB en local (port 3306 par défaut)

## Préparation de la base MariaDB
1. Démarre MariaDB et connecte-toi : `mysql -u root -p`
2. Crée/sélectionne la base et applique le script :
   ```
   CREATE DATABASE job_app;
   USE job_app;
   ```
   Copie-colle ensuite tout le contenu de `src/main/repositories/prisma/script/script.sql` dans le client MariaDB (ça crée les tables et insère des données de démo).

## Configuration
Dans le fichier `.env` à la racine, mets l’URL de connexion :
```
DATABASE_URL="mysql://root:motdepasse@localhost:3306/job_app"
```
Adapte `root`, `motdepasse`, le port ou le nom de base si besoin.

## Installation des dépendances
Dans un terminal `cmd` (évite PowerShell si les scripts sont bloqués) à la racine du projet :
```
npm install
```

## (Optionnel) Générer Prisma si le schéma change
```
cmd /c "npx prisma generate --schema src/main/repositories/prisma/schema.prisma"
```
(Déjà généré dans le repo actuel.)

## Lancement de l’application
```
cmd /c "npm run start"
```
L’app Electron s’ouvre avec 4 onglets : Employés, Companies, Jobs, Contacts. Chaque onglet liste les items, propose l’ajout, la suppression, et l’édition (Employés/Jobs via bouton “Modifier”).

## Rappels rapides d’utilisation
- Onglet Jobs : titres/lieux/description, bouton Modifier (prompts) ou Supprimer. Ajout via formulaire “Add Job”.
- Onglet Employés : dispo (checkbox), édition via “Modifier”, suppression, ajout via formulaire.
- Les données sont persistées dans MariaDB via Prisma.

## Dépannage
- Si `npm`/`npx` est bloqué en PowerShell : soit ouvre `cmd.exe`, soit exécute `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` dans PowerShell.
- Si l’app ne se lance pas : vérifie que MariaDB tourne, que la base `job_app` existe et que `script.sql` a été appliqué, puis relance `npm run start`.
