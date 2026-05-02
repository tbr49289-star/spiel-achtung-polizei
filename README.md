# Racing Game - Police Chase

Un jeu de course 2D créé avec Phaser 3 où vous personnalisez votre voiture et participez à une course en ville en fuyant la police.

## Caractéristiques

✅ **Système de Customisation**
- Sélection du modèle de voiture (Ferrari, McLaren, Lamborghini)
- Choix du moteur (V4, V6, V8, V12)
- Sélection des pneus (Économie, Sport, Racing, Drift)
- Personnalisation de la couleur et du style

✅ **Gameplay**
- Course en ville contre 3 voitures IA
- Système de police avec poursuites
- Système "Wanted Level" qui augmente si vous êtes près de la police
- Contrôles de voiture réalistes avec accélération/décélération

✅ **IA et Mécanique**
- 3 voitures adversaires qui roulent intelligemment
- 2 voitures de police qui vous poursuivent
- Système de santé et de dégâts
- Collisions avec d'autres véhicules

## Installation

### Prérequis

- Node.js v14+ et npm
- Git (optionnel, pour cloner le repository)

### Étapes d'installation

1. **Cloner ou télécharger le projet**

```bash
cd game-copilot-1
```

2. **Installer les dépendances**

```bash
npm install
```

3. **Lancer le serveur de développement**

```bash
npm start
```

Le jeu s'ouvrira automatiquement dans votre navigateur à `http://localhost:8080`

## Comment jouer

### Menu de Customisation

1. Sélectionnez votre modèle de voiture
2. Choisissez le type de moteur (affecte la vitesse max)
3. Sélectionnez le type de pneus (affecte la traction)
4. Choisissez la couleur de votre voiture
5. Cliquez sur **START RACE**

### En Jeu

**Contrôles:**
- **Flèche Haut** (↑): Accélérer
- **Flèche Bas** (↓): Freiner / Marche arrière
- **Flèche Gauche** (←): Tourner à gauche
- **Flèche Droite** (→): Tourner à droite

**Objectif:**
- Échapper à la police (Wanted Level)
- Dépasser les 3 voitures IA
- Survivre pendant 30+ secondes pour gagner

**Indicateurs:**
- **Wanted Level**: Nombre d'étoiles (★) - augmente si vous êtes près de la police
- **Speed**: Vitesse actuelle du véhicule
- **Health**: Points de santé restants
- **Race Time**: Temps écoulé depuis le début de la course

## Structure du Projet

```
game-copilot-1/
├── src/
│   ├── main.js              # Point d'entrée du jeu
│   ├── scenes/
│   │   ├── MenuScene.js     # Scène de menu et customisation
│   │   └── GameScene.js     # Scène principale du jeu
│   ├── objects/
│   │   ├── Car.js           # Classe du véhicule
│   │   └── Police.js        # Classe de l'IA police
│   └── utils/
├── assets/
│   ├── images/              # Images et sprites (à ajouter)
│   └── sounds/              # Fichiers audio (à ajouter)
├── dist/                    # Fichiers compilés (généré automatiquement)
├── index.html               # HTML principal
├── package.json             # Configuration npm
├── webpack.config.js        # Configuration Webpack
└── .gitignore              # Fichiers à ignorer dans git
```

## Scripts npm

```bash
npm start      # Lancer le serveur de développement
npm run build  # Compiler pour la production
npm run dev    # Compilation en mode watch (développement)
```

## Améliorations Futures

- 🎨 Ajouter des sprites graphiques pour les voitures et l'environnement
- 🔊 Ajouter des effets sonores et de la musique
- 🏁 Créer plusieurs niveaux et maps
- 💾 Système de sauvegarde de la meilleure configura du joueur
- 🎯 Mode multiplayer local
- 🌙 Cycles jour/nuit
- ⛽ Système de carburant
- 🏆 Classement et statistiques
- 📱 Support mobile
- 🎮 Contrôles à la manette

## Dépendances

- **Phaser 3**: Framework de jeu 2D
- **Webpack**: Bundler module
- **Webpack Dev Server**: Serveur de développement

## Résolution de Problèmes

### Le jeu ne se charge pas

1. Vérifiez que Node.js est installé: `node --version`
2. Assurez-vous que les dépendances sont installées: `npm install`
3. Vérifiez qu'aucun autre service n'utilise le port 8080

### Les sprites n'apparaissent pas

- Les assets graphiques doivent être ajoutés manuellement dans le dossier `assets/images/`
- Les sprites actuels sont remplacés par des rectangles colorés (placeholders)

### Performance faible

- Réduisez le nombre de voitures IA ou de police
- Activez `debug: false` dans la configuration du monde physics

## Licence

MIT

## Auteur

Créé avec Phaser 3 et Webpack

---

**Bon jeu!** 🏎️🚔
