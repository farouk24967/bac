# Bac Tracker — Site Vitrine

Site vitrine moderne, premium et futuriste pour **Bac Tracker**, l'assistant intelligent dédié aux bacheliers algériens.

## 🎯 Objectifs du projet
Créer une landing page haut de gamme qui :
- Inspire confiance et donne une impression de produit innovant
- Met en avant les fonctionnalités IA et le suivi de progression
- Convertit les visiteurs en utilisateurs actifs (CTA WhatsApp)

## ✅ Fonctionnalités complétées

### Sections de la landing page
1. **Navbar fixe** avec effet de scroll (glassmorphism) + menu mobile
2. **Hero** — Titre avec gradient, sous-titre, double CTA (Commencer / WhatsApp), stats animées et mockup 3D du dashboard avec parallax au survol
3. **Trust bar** — Filières supportées
4. **Problème → Solution** — Cartes opposées avec design contrasté
5. **Fonctionnalités** — 6 cartes 3D animées avec icônes colorées :
   - Planning intelligent
   - Suivi de progression
   - Ressources des meilleurs profs
   - Assistant IA
   - Streak & motivation
   - Objectifs personnalisés
6. **Section IA** — Interface chat moderne avec bulles animées et démo de typing automatique
7. **Analytics** — 3 graphiques Chart.js interactifs :
   - Progression globale (line + gradient)
   - Par discipline (radar)
   - Temps d'étude (bar gradient)
8. **Comment ça marche** — 4 étapes numérotées
9. **Tarifs** — 2 formules d'abonnement avec design premium :
   - **Pack 2 mois** — 500 DA (sprint final avant le bac)
   - **Pack Annuel** — 3 500 DA (année complète, le plus populaire)
10. **CTA final** — Carte glass avec glow et boutons d'action
11. **Footer complet** — Brand, liens, contacts, réseaux sociaux
12. **Bannière cookies RGPD** — Consentement granulaire avec modal de personnalisation
13. **Pages légales complètes** — 4 pages dédiées (Mentions, Confidentialité, CGU, Cookies)

### Design / UX
- 🎨 Palette : bleu foncé, violet, dégradés modernes (purple → indigo → cyan)
- 🌌 Glassmorphism (effets verre, blur, transparences)
- 💫 Effet 3D : cartes flottantes, perspective, ombres profondes, parallax souris
- ✨ Animations fluides : AOS au scroll, floating, hover, pulse, typing
- 📱 Responsive complet (mobile, tablette, desktop)
- ⚡ Background blobs animés en gradient

## 🌐 URI fonctionnelles

| Chemin | Description |
|--------|-------------|
| `/` ou `/index.html` | Page d'accueil unique (single page) |
| `#hero-section` | Ancre Hero |
| `#features-section` | Ancre Fonctionnalités |
| `#ai-section` | Ancre Assistant IA |
| `#analytics-section` | Ancre Analytics |
| `#how-section` | Ancre Comment ça marche |
| `#pricing-section` | Ancre Tarifs |
| `#cta-section` | Ancre Call to Action final |
| `/legal.html` | Mentions légales |
| `/privacy.html` | Politique de confidentialité |
| `/terms.html` | Conditions Générales d'Utilisation (CGU) |
| `/cookies.html` | Politique des cookies + gérer mes préférences |

Liens de contact :
- **WhatsApp** : `0663 50 77 95` → [https://wa.me/213663507795](https://wa.me/213663507795)
- Email : `contact@bactracker.dz`

## 💰 Tarification

| Formule | Prix | Durée | Idéal pour |
|---------|------|-------|------------|
| **Pack 2 mois** | 500 DA | 2 mois | Sprint final avant le bac |
| **Pack Annuel** ⭐ | 3 500 DA | 12 mois | Année complète, le plus populaire |

L'inscription et l'activation se font directement via WhatsApp avec un message pré-rempli.

## 🛠 Technologies utilisées
- **HTML5** sémantique
- **CSS3** custom (variables, grid, flex, glassmorphism, 3D transforms)
- **JavaScript Vanilla** (modulaire, sans framework)
- **Chart.js** — Graphiques analytics
- **AOS** — Animations au scroll
- **Font Awesome 6** — Icônes
- **Google Fonts** — Inter + Space Grotesk

## 📁 Structure du projet
```
index.html              # Landing page principale
legal.html              # Mentions légales
privacy.html            # Politique de confidentialité
terms.html              # Conditions Générales d'Utilisation
cookies.html            # Politique cookies + gérer préférences
css/
  ├── style.css         # Styles principaux
  └── legal.css         # Styles pages légales + bannière cookies
js/
  ├── main.js           # Interactions landing page
  └── cookies.js        # Gestion consentement RGPD
images/
  └── logo.png
README.md
```

## 🍪 Gestion des cookies (RGPD)

### Bannière de consentement
- Affichage automatique à la 1ère visite (bas de page, animation slide-up)
- 3 options : **Tout accepter** / **Refuser** / **Personnaliser**
- Bannière ne réapparaît pas tant que le choix est valide

### Modal de personnalisation
3 catégories avec toggles individuels :
- 🔒 **Nécessaires** (toujours actifs, non désactivables)
- 📊 **Analytiques** (statistiques anonymisées)
- 📣 **Marketing** (personnalisation, réseaux sociaux)

### Persistance
- Préférences stockées dans `localStorage` (clé `bactracker_cookie_consent`)
- Versioning pour invalider les anciens consentements en cas de changement majeur
- Bouton **"Gérer mes cookies"** disponible dans le footer de chaque page

### API publique JavaScript
```javascript
BacTrackerCookies.open();           // Ouvre le modal de préférences
BacTrackerCookies.reset();          // Réinitialise le consentement
BacTrackerCookies.getPreferences(); // Récupère les préférences actuelles
```

Un événement custom `cookieConsentChanged` est émis à chaque changement.

## ⚖️ Pages légales

| Page | Sections principales |
|------|----------------------|
| **Mentions légales** | Éditeur, hébergement, directeur publication, PI, responsabilité, droit applicable |
| **Confidentialité** | Données collectées, finalités, conservation, partage, sécurité, droits utilisateur (accès, rectification, effacement…), mineurs |
| **CGU** | Objet, accès, compte, abonnement (500/3500 DA), remboursement, obligations, usages interdits, suspension |
| **Cookies** | Types de cookies, liste détaillée (tableau), cookies tiers, gestion, liens paramètres navigateurs |

Chaque page possède :
- Un **sommaire sticky** avec scroll-spy actif
- Une **mise en page article** moderne (glassmorphism)
- Un **bouton CTA WhatsApp** en bas de page
- Une **date de dernière mise à jour**

## 🔮 Fonctionnalités non encore implémentées
- 🔐 Système d'authentification réel (login/signup)
- 💳 Page de tarification / abonnement
- 📝 Blog / articles SEO
- 🌍 Version arabe (i18n FR/AR)
- 📊 Dashboard étudiant fonctionnel (au-delà du mockup)
- 💬 Chatbot IA réellement connecté à un LLM
- 📧 Formulaire de contact avec backend
- 🎓 Témoignages étudiants vidéo
- 🏆 Page "Success stories"

## 🚀 Prochaines étapes recommandées
1. **Personnaliser** le numéro WhatsApp et les liens sociaux dans `index.html`
2. **Ajouter** une page tarifs avec différents plans
3. **Intégrer** un formulaire de capture d'email (newsletter)
4. **Créer** une version arabe (RTL)
5. **Ajouter** des témoignages étudiants pour renforcer la confiance
6. **Optimiser** SEO : meta tags Open Graph, sitemap, schema.org
7. **Connecter** un backend pour l'inscription réelle des utilisateurs
8. **Mesurer** la conversion avec Google Analytics / Plausible

## 📦 Stockage / Données
Aucun service de données utilisé pour l'instant — site vitrine 100% statique.
La RESTful Table API est disponible pour ajouter ultérieurement des fonctionnalités dynamiques (newsletter, témoignages, leads, etc.).

## 🚢 Déploiement
Pour publier le site et le rendre accessible en ligne, utilisez l'onglet **Publish** qui gère automatiquement le déploiement et fournit l'URL en direct.
