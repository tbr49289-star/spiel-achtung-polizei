# Prérequis - Configuration de l'Environnement de Développement

**Date**: 2 Mai 2026  
**Projet**: Game Copilot - Racing Game with Police Chase  
**Statut**: Installation initiale complétée

---

## Vue d'ensemble

Ce document décrit tous les prérequis à installer pour commencer le développement du jeu Phaser. Suivez les étapes dans l'ordre indiqué.

---

## 1. Installation de Node.js

Node.js inclut npm, qui est nécessaire pour gérer les dépendances du projet.

### Option A: Windows Package Manager (Recommandé)

```powershell
winget install OpenJS.NodeJS
```

**Étapes:**
1. Ouvrez PowerShell ou Command Prompt en mode administrateur
2. Exécutez la commande ci-dessus
3. Acceptez les conditions d'utilisation (tapez `Y` et appuyez sur Entrée)
4. **Confirmez l'invite de contrôle d'accès utilisateur (UAC)** quand elle apparaît

**Vérification:**
```powershell
node --version
npm --version
```

Vous devez voir des numéros de version (ex: v25.9.0 pour Node.js)

### Option B: Téléchargement direct

1. Allez sur https://nodejs.org/ (téléchargez la version LTS)
2. Installez le fichier `.msi`
3. Acceptez tous les prompts d'installation
4. Redémarrez votre ordinateur

---

## 2. Installation de Git

Git est nécessaire pour cloner les repositories et installer les skills Copilot.

### Option A: Windows Package Manager (Recommandé)

```powershell
winget install Git.Git
```

**Étapes:**
1. Ouvrez PowerShell ou Command Prompt en mode administrateur
2. Exécutez la commande ci-dessus
3. Acceptez les conditions d'utilisation (tapez `Y` et appuyez sur Entrée)
4. **Confirmez l'invite de contrôle d'accès utilisateur (UAC)** quand elle apparaît
5. L'installation s'effectuera avec les paramètres par défaut

**Vérification:**
```powershell
git --version
```

Vous devez voir un numéro de version (ex: git version 2.54.0)

### Option B: Téléchargement direct

1. Allez sur https://git-scm.com/
2. Téléchargez la version Windows
3. Installez avec les paramètres par défaut
4. Redémarrez votre ordinateur

---

## 3. Redémarrage de l'Environnement

Après avoir installé Node.js et Git, **vous DEVEZ redémarrer**:

### Option A: Redémarrer l'ordinateur (plus sûr)
```powershell
Restart-Computer
```

### Option B: Redémarrer juste VS Code
1. Fermez complètement VS Code
2. Rouvrez VS Code
3. Ouvrez un nouveau terminal intégré

---

## 4. Installation du Skill Game-Engine (optionnel)

Une fois Node.js et Git configurés, vous pouvez installer le skill awesome-copilot:

```powershell
npx skills add https://github.com/github/awesome-copilot --skill game-engine
```

**Étapes:**
1. Ouvrez le terminal dans VS Code
2. Naviguez vers le dossier du projet: `cd C:\Users\tbr49\Desktop\game-copilot-1`
3. Exécutez la commande ci-dessus
4. Tapez `y` quand demandé (pour installer le paquet `skills`)
5. Attendez que l'installation se termine

---

## 5. Vérifications Finales

### Vérifier Node.js
```powershell
node --version
npm --version
```

### Vérifier Git
```powershell
git --version
```

### Vérifier le skill (après installation)
Les fichiers de configuration doivent apparaître dans le dossier `.ai/` du projet.

---

## 6. Structure du Projet Attendue

Après la configuration complète:

```
game-copilot-1/
├── .ai/
│   ├── tasks/
│   │   ├── racing-game-specification.md
│   │   └── prerequisites-setup.md
│   └── [fichiers du skill game-engine]
├── src/
│   ├── main.js
│   ├── scenes/
│   ├── objects/
│   └── utils/
├── assets/
│   ├── images/
│   └── sounds/
├── package.json
├── webpack.config.js
└── index.html
```

---

## 7. Dépannage

### Node.js/npm pas reconnus après installation
- Redémarrez VS Code ou votre ordinateur
- Vérifiez que `C:\Program Files\nodejs` existe
- Vérifiez manuellement le PATH système

### Git pas reconnu après installation
- Redémarrez VS Code ou votre ordinateur
- Vérifiez que `C:\Program Files\Git` existe
- Essayez d'utiliser `C:\Program Files\Git\bin\git.exe` directement

### Erreur de contrôle d'accès (UAC)
- L'installation demande les droits administrateur
- Cliquez "Oui" ou "Autoriser" quand le dialogue apparaît
- Ne fermez pas le terminal pendant l'installation

### Erreur "spawn git ENOENT"
- Git n'est pas dans le PATH
- Redémarrez VS Code ou votre terminal
- Redémarrez votre ordinateur si nécessaire

---

## 8. Notes

- **Durée d'installation totale**: ~10-15 minutes
- **Espace disque requis**: ~500 MB pour Node.js + ~300 MB pour Git
- **Système d'exploitation**: Windows 10/11 (64-bit recommandé)
- **Connexion Internet**: Requise pour les téléchargements

---

## Contacts / Support

Pour des problèmes d'installation:
- VS Code Documentation: https://code.visualstudio.com/docs
- Node.js Documentation: https://nodejs.org/docs
- Git Documentation: https://git-scm.com/doc
