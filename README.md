# ETNA Dashboard - Application de gestion étudiante

## 📋 Description

Application web moderne pour la gestion de la vie étudiante à l'ETNA (École des Technologies Numériques Appliquées). Interface complète avec dashboard, modules, planning, messagerie et murs communautaires.

## 🚀 Fonctionnalités

- **Dashboard** : Vue d'ensemble avec activités, calendrier 14 jours scrollable, progression des modules et suivi alternance
- **Modules** : Gestion des modules en cours et terminés avec barres de progression
- **Planning** : Calendrier hebdomadaire sur 2 semaines avec événements et rappels
- **Messagerie** : Communication avec professeurs, administration et career center
- **Murs** : Forums communautaires (Événements, Informations, Career Center)

## 🎨 Design

- Design futuriste avec logo hexagonal ETNA
- Fond bleu nuit (#141E2E) avec pattern diagonal
- Couleurs bleues vives (#3B82F6, #60A5FA)
- Cards translucides avec effets hover
- 100% responsive (mobile, tablette, desktop)

## 🛠️ Technologies

- **React** 18.3.1
- **React Router** 7.13.0
- **Tailwind CSS** 4.1.12
- **Lucide React** (icônes)
- **Vite** 6.3.5
- **TypeScript/JSX**

## 📦 Installation

1. Installer les dépendances :
\`\`\`bash
pnpm install
\`\`\`

2. Lancer le serveur de développement :
\`\`\`bash
pnpm dev
\`\`\`

3. L'application sera accessible sur http://localhost:5173

## 📁 Structure du projet

\`\`\`
src/
├── app/
│   ├── components/
│   │   ├── EtnaLogo.tsx          # Logo hexagonal ETNA
│   │   ├── Layout.tsx            # Layout principal avec navbar
│   │   └── ScrollRestoration.tsx # Gestion du scroll entre pages
│   ├── pages/
│   │   ├── Dashboard.tsx         # Page d'accueil
│   │   ├── Modules.tsx           # Page modules
│   │   ├── Planning.tsx          # Page planning
│   │   ├── Messagerie.tsx        # Page messagerie
│   │   └── Murs.tsx              # Page murs
│   ├── routes.tsx                # Configuration React Router
│   └── App.tsx                   # Point d'entrée
└── styles/
    ├── index.css
    ├── tailwind.css
    └── theme.css
\`\`\`

## 🎯 Fonctionnalités clés

### Dashboard
- Résumé des deadlines et activités en cours
- Strip calendrier horizontal scrollable (14 jours)
- Indicateurs visuels : événements planning (bleu) et candidatures (vert)
- Suivi alternance : CV déposés, candidatures, réponses, entretiens

### Modules
- Grille responsive des modules actifs
- Barres de progression colorées
- Section modules terminés (opacité réduite)
- Statuts : En cours / Complété / À venir

### Planning
- Calendriers hebdomadaires (2 semaines)
- Vue 8h-20h avec événements placés
- Bandeau de rappel pour événements du jour
- Liste des événements à venir

### Messagerie
- Conversations organisées par catégories
- Interface chat avec bulles de messages
- Sidebar avec indicateurs de messages non lus

### Murs
- 3 sections : Événements, Informations, Career Center
- Posts récents avec likes et commentaires
- Section archives pour anciens posts

## 📱 Responsive Design

- **Mobile** (< 640px) : Layout empilé, navigation compacte
- **Tablette** (640-1024px) : Grilles 2 colonnes
- **Desktop** (> 1024px) : Pleine largeur avec grilles 3 colonnes

## 🎨 Personnalisation

Les couleurs principales peuvent être modifiées dans les composants :
- Bleu principal : #3B82F6
- Bleu accent : #60A5FA
- Fond : #141E2E
- Cards : rgba(15,25,40,0.8)

## 📝 Notes

- Le projet utilise pnpm (pas npm)
- Les routes sont gérées par React Router v7
- Le scroll est restauré automatiquement entre les pages
- Tous les composants sont en TypeScript/JSX

## 🔧 Build Production

\`\`\`bash
pnpm build
\`\`\`

Les fichiers compilés seront dans le dossier \`dist/\`.

---

**Projet créé avec Claude Code** 🤖
