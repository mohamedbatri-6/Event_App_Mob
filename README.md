# Event App Mobile

Application mobile de gestion d'événements développée avec React Native et Expo.

## Fonctionnalités implémentées

- **Système d'Authentification** : Connexion, inscription et gestion de session sécurisées via Supabase.
- **Flux des événements** : Affichage d'une liste dynamique et élégante de tous les événements avec un design de cartes colorées (dégradés `LinearGradient`).
- **Détails de l'événement** : Interface complète montrant le lieu, la date, et la description de chaque événement ciblé avec grilles structurées.
- **Système d'Inscriptions** : Les utilisateurs peuvent s'inscrire ou annuler leur participation à un événement d'un simple clic.
- **Création et Modification** : Un formulaire complet avec sélecteur de Date/Heure natif (pour gérer la précision `timestamptz` en base) permettant l'ajout et l'édition rapide.
- **Gestion du Profil** : Affichage personnalisé contenant l'email de l'utilisateur, son nombre total de participations et d'événements créés.
- **Notifications (En développement)** : Notifications locales programmées lors d'une inscription (disponible en build de développement natif).

## Choix Techniques

- **App Framework** : **React Native** couplé avec le framework **Expo** pour permettre un développement cross-platform (iOS et Android) rapide et stable.
- **Routage / Navigation** : **Expo Router** ("File-based routing") gérant la fluidité de passage d'un onglet à l'autre via le dossier `app/(tabs)`.
- **Backend-as-a-Service** : **Supabase** (PostgreSQL) utilisé pour la persistance des données (`events`, `registrations`) et l'authentification en ligne.
- **Interface & Expérience Utilisateur (UI/UX)** :
  - **Design System** : Création manuelle d'un thème sombre (Dark Mode) premium sans bibliothèques encombrantes (Utilisation de StyleSheet classique).
  - **Icônes** : Utilisation d'`@expo/vector-icons` (Ionicons) pour alléger l'application tout en ayant des visuels clairs.
  - **Visuels & DatePickers** : Utilisation de `expo-linear-gradient` pour les couleurs et de `@react-native-community/datetimepicker` pour ne pas réinventer la roue sur la saisie horaire.

## Instructions de Lancement

### 1. Prérequis
- Avoir [Node.js](https://nodejs.org/fr/) installé.
- Avoir un compte **Supabase** configuré avec l'URL et l'ANON KEY définies dans votre projet.
- Avoir l'application **Expo Go** téléchargée sur votre smartphone IOS ou Android.

### 2. Installation des dépendances
Ouvrez le terminal dans le dossier du projet et exécutez la commande suivante :
```bash
npm install
```

### 3. Lancer le projet
Pour lancer l'environnement de développement :
```bash
npx expo start
```
*Il vous suffit de scanner le QR code généré qui apparaîtra dans votre terminal avec l'application Expo Go !*

### 4. Utilisation via Tunnel (Configuration de réseau restrictive)
Si votre réseau empêche Expo Go de communiquer avec votre ordinateur en mode WLAN, lancez l'application via le tunnel (Ngrok) :
```bash
npx expo start --tunnel
```
