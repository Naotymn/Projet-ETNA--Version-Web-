# 📥 Installation du projet ETNA Dashboard

## Prérequis

- **Node.js** version 18 ou supérieure
- **pnpm** (gestionnaire de paquets)

Si vous n'avez pas pnpm, installez-le :
```bash
npm install -g pnpm
```

## 🚀 Étapes d'installation

### 1. Extraire l'archive

Si vous avez téléchargé `etna-dashboard.tar.gz` :
```bash
tar -xzf etna-dashboard.tar.gz
cd code
```

### 2. Installer les dépendances

```bash
pnpm install
```

Cette commande va installer toutes les dépendances listées dans `package.json` :
- React, React Router
- Tailwind CSS
- Lucide React (icônes)
- Vite (bundler)
- etc.

### 3. Lancer le serveur de développement

```bash
pnpm dev
```

Le serveur démarre sur **http://localhost:5173**

Ouvrez votre navigateur et accédez à cette adresse.

## 📱 Pages disponibles

- **/** - Dashboard (page d'accueil)
- **/modules** - Liste des modules
- **/planning** - Calendrier hebdomadaire
- **/messagerie** - Messagerie
- **/murs** - Murs communautaires

## 🛠️ Build pour production

Pour compiler le projet en version production :

```bash
pnpm build
```

Les fichiers optimisés seront générés dans le dossier `dist/`.

Pour prévisualiser le build de production localement :

```bash
pnpm preview
```

## 🎨 Personnalisation

### Modifier les couleurs

Les couleurs principales sont définies dans les composants avec Tailwind CSS :

- **Bleu principal** : `#3B82F6` → classe `bg-[#3B82F6]`
- **Bleu accent** : `#60A5FA` → classe `text-[#60A5FA]`
- **Fond** : `#141E2E` → classe `bg-[#141E2E]`

### Ajouter de nouvelles pages

1. Créer un composant dans `src/app/pages/`
2. Ajouter la route dans `src/app/routes.tsx`
3. Ajouter l'icône de navigation dans `src/app/components/Layout.tsx`

## ❓ Problèmes courants

### Port déjà utilisé
Si le port 5173 est déjà utilisé, Vite utilisera automatiquement le port suivant (5174, etc.)

### Erreur de dépendances
Supprimez `node_modules` et `pnpm-lock.yaml`, puis réinstallez :
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Cache Vite
Pour nettoyer le cache Vite :
```bash
rm -rf .vite
pnpm dev
```

## 📚 Documentation utile

- [React Router v7](https://reactrouter.com/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)
- [Vite](https://vitejs.dev/)

## 💡 Conseils

- Utilisez **pnpm** (pas npm ou yarn) pour éviter les problèmes de dépendances
- Le projet est configuré avec **React Router v7** en mode "data router"
- Les styles utilisent **Tailwind CSS v4** (syntaxe légèrement différente de v3)
- Le projet est **100% responsive** (mobile, tablette, desktop)

---

Bon développement ! 🚀
