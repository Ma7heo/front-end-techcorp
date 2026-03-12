# SaaS Tools Management Dashboard (Tech Test J6-J8)

Bienvenue sur le projet de tableau de bord de gestion d'outils SaaS. Cette application React a été développée pour offrir une interface moderne, fluide et facile à utiliser, permettant de suivre les coûts et l'utilisation des logiciels au sein d'une entreprise.

## Quick Start

L'application nécessite de faire tourner l'interface (React). Voici les commandes (à lancer dans 2 terminaux séparés) :

\`\`\`bash
# 1. Cloner le projet et installer les paquets
git clone https://github.com/Ma7heo/front-end-techcorp.git
npm install

# 2. Lancer l'application React
npm run dev
\`\`\`

## Architecture du code

Le projet est découpé de manière logique pour séparer le visuel de la donnée. Il contient 3 pages principales :

\`\`\`text
src/
├── components/       # Les blocs visuels réutilisés partout (Cartes KPI, Graphiques, Modales...)
├── hooks/            # La logique de récupération et de filtrage des données (useTools, useAnalyticsData)
├── pages/            # Les 3 écrans de l'application
│   ├── Dashboard.jsx # (J6) L'accueil avec les chiffres clés
│   ├── Tools.jsx     # (J7) La liste complète des outils avec filtres et ajout
│   └── Analytics.jsx # (J8) L'analyse détaillée avec les graphiques
├── utils/            # Les fonctions utiles (ex: formater des prix en euros)
└── App.jsx           # La gestion de la navigation entre les pages
\`\`\`

## Évolution du Design (J6 à J8)

Le design a été pensé directement avec **Tailwind CSS**, étape par étape, pour garder une belle harmonie visuelle :

* **Jour 6 (Les bases) :** Choix des couleurs principales (Indigo et teintes de gris par exemple) et création du style de base des "cartes" (fond blanc, bords arrondis, légère ombre).
* **Jour 7 (La page Outils) :** Création d'une interface plus interactive avec un grand tableau, des badges colorés pour le statut des outils, et des menus déroulants pour filtrer.
* **Jour 8 (La page Analytics) :** Intégration de graphiques complexes. Réutilisation du style des "Cartes KPI" du Jour 6 pour afficher les alertes.

## Navigation & Parcours Utilisateur

La navigation a été gérée avec **React Router DOM** :

* **Menu fixe :** Une barre de navigation latérale permet de passer d'une page à l'autre sans temps de chargement.
* **Filtres dans l'URL :** Sur la page Tools, quand on fait une recherche, le texte s'ajoute dans l'URL (`?search=...`). Ça permettrait à un utilisateur d'envoyer le lien pré-filtré à un collègue.
* **Liens entre les pages (Deep-linking) :** Sur la page Analytics, dans les listes des outils les plus utilisés, cliquer sur un outil nous amène directement sur la page "Tools" avec l'outil déjà recherché et isolé.

## Gestion des données

* **API Mockée :** J'ai utilisé **JSON Server** pour simuler une vraie base de données.
* **Récupération (Fetch) :** J'utilise **React Query** pour récupérer les données.
* **Filtres Front-End :** Comme JSON Server ne permet pas de faire des tris très complexes, la logique de filtrage (par exemple, afficher seulement les données des 30 derniers jours ou d'un département) est gérée directement en JavaScript dans la page Analytics.

## Adaptation aux écrans (Responsive)

L'application est pensée pour s'afficher correctement sur différentes tailles d'écrans grâce aux classes Tailwind :

* Le menu latéral se transforme en menu hamburger sur téléphone.
* Les grilles (pour les cartes KPI et les graphiques) s'adaptent : 1 colonne sur mobile, 2 sur tablette, 4 sur grand écran.
* Les grands tableaux ont un défilement horizontal pour ne pas casser la page sur un petit écran.
* Les graphiques utilisent `ResponsiveContainer` pour toujours prendre 100% de la largeur disponible.

## Gestion des erreurs et du chargement

Pour éviter qu'une page blanche n'apparaisse si les données mettent du temps à charger ou si l'API plante :

* **Chargement (Skeletons) :** Affichage de fausses cartes grises clignotantes pendant que la donnée arrive, pour que l'utilisateur comprenne que ça charge.
* **Erreurs :** Création d'un composant `ErrorState` avec un bouton "Réessayer" si l'appel à l'API échoue.
* **Sécurité :** Le code vérifie toujours si la donnée existe avant de faire des calculs (ex: diviser par zéro) pour éviter que l'application ne crash.

## Visualisation des données (La page Analytics)

La page du Jour 8 a été construite avec la librairie **Recharts**. J'ai divisé la page en 3 grandes sections :

1. **Insights & Optimization :** 3 cartes d'alertes placées tout en haut (pour attirer l'œil directement) indiquant combien d'outils sont payés pour rien et combien d'économies on pourrait faire.
2. **Cost Analytics :** Des graphiques dédiés à l'argent (Évolution des dépenses globales, répartition du budget par département avec un Donut Chart, et le Top des outils les plus/moins chers).
3. **Usage Analytics :** Des graphiques dédiés à l'utilisation (Taux d'adoption par outil, le classement des outils les plus et les moins utilisés, et la courbe d'ajout de nouveaux outils).

Les couleurs des graphiques reprennent la palette du projet pour une bonne intégration visuelle. Les graphiques ne sont pas trop chargés pour qu'ils restent lisibles.

## Prochaines étapes (Évolutions possibles)

Si cette application devait être mise en production, voici ce qu'il faudrait ajouter :

1. **Système de connexion :** Un vrai écran de login avec des droits différents (ex: un simple employé ne verrait pas les coûts, seul l'admin pourrait ajouter des outils).
2. **Ajouts des pages supplémentaires :** Les pages settings, les notifications et le profil ne sont pas codé, elle redirige vers le dashboard.
3. **Ajouts de fonctionnalités :** Ajout du changement thème, véritables données pour certains graphiques (simulés ici pour un aperçut visuel)