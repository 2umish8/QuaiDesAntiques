# Vues de l'application — version restructurée

Objectif : rendre la documentation des vues claire, priorisée et directement exploitable par l'équipe design / développement.

## Checklist des exigences (tirées des documents de design)
- Page d'accueil immersive et orientée conversion (réservation visible).
- Présentation claire de la carte & menus, lisible et structurée.
- Formulaire de réservation simple, avec disponibilité en temps réel.
- Espace utilisateur (client) simple et efficace.
- Back-office pour gérer réservations, menus et horaires, avec ergonomie pour l'administrateur.

## Principes UX transverses
- Mobile-first : navigation compacte, actions principales visibles en priorité.
- Visuels de haute qualité, mise en page aérée, animations discrètes.
- Cohérence avec l'identité visuelle (palette, typographies, textures).

---

## Vues publiques (priorité et objectifs)

Chaque page conserve le même Header/Footer pour la cohérence. Le header contient le logo, la navigation essentielle (Carte, Réserver, Connexion) et un menu hamburger sur mobile. Le footer contient horaires, adresse + lien vers une carte, téléphone, et mentions légales.

1) Page d'accueil — priorité haute
- Objectif : séduire, raconter l'histoire du Chef, convertir vers la réservation.
- Sections (ordre et rôle) :
  - Hero (grand visuel, accroche, CTA principal « Réserver une table »).
  - Valeur ajoutée / Promesse (court paragraphe : philosophie + terroir).
  - Gallery highlight (quelques photos sélectionnées, lien vers la galerie complète).
  - CTA de conversion secondaire (réservation rapide / bouton fixe sticky sur mobile).
  - Présentation courte du Chef (storytelling + lien vers page dédiée si nécessaire).
  - Informations pratiques (horaires, adresse, téléphone) en fin de page.

Design notes : privilégier une lecture verticale simple, éviter l'empilement d'informations non essentielles. Chaque section doit pouvoir être déplacée ou masquée selon tests utilisateurs.

2) Page « La Carte » — priorité haute
- Objectif : permettre une lecture rapide et une exploration approfondie.
- Structure :
  - Introduction courte.
  - Menus (listés avec description + prix).
  - Plats à la carte, regroupés par catégorie (Entrées, Plats, Desserts, Fromages).
  - Possibilité d'étiqueter plats (Suggestion du chef, Nouveau, Allergènes).

Design notes : utiliser une grille claire, affichage responsive, possibilité de filtrer/parcourir par catégorie.

3) Page Réservation — priorité critique
- Objectif : convertir (réservation simple et fiable).
- Contenu :
  - Formulaire minimal (couverts, date, heure, allergies optionnelles).
  - Affichage dynamique des créneaux (disponible / complet) sans rechargement.
  - Feedback clair après action (confirmation + email).

Design notes : prévoir un lien ou un mini-form accessible depuis toutes les pages (header sticky / bouton flottant).

4) Connexion / Inscription — priorité moyenne
- Objectif : accès rapide au compte, récupération de mot de passe simple.
- Contenu : formulaire unique de connexion, lien vers inscription; inscription minimale.

---

## Vues client (après authentification)

1) Dashboard client — priorité moyenne
- Rappel synthétique de la prochaine réservation.
- Accès rapides : Nouvelle réservation (pré-rempli), Mes réservations, Gérer mon profil.

2) Mes réservations
- Liste claire (passées / à venir) ; actions possibles : annuler, voir détails.

3) Gérer mon profil
- Informations personnelles + préférences alimentaires / allergies.

---

## Vues administrateur (back-office)

1) Dashboard admin — priorité haute pour l'exploitation
- Vue planning (jour/semaine) des tables avec code couleur (disponible, réservé, occupé).
- Liste des réservations du jour avec actions rapides (Confirmer, Annuler, Modifier).

2) Gestion de la carte & menus
- CRUD pour catégories, plats et menus ; possibilité de marquer une suggestion.

3) Gestion des horaires & capacité
- Définir plages d'ouverture par jour et le nombre de couverts max par créneau.

---

## Notes d'implémentation et priorités techniques
- Réservation : API vérifiant disponibilités en temps réel (WebSocket ou requêtes AJAX fréquentes selon charge).
- Images : loader progressif / formats web (AVIF/WEBP) + alt text pour SEO.
- Accessibilité : éléments navigables au clavier, contraste conforme, labels de formulaires clairs.

## Propositions d'améliorations immédiates
- Transformer le bouton « Réserver » en CTA sticky sur mobile.
- Sur la page d'accueil, réduire le nombre de sections visibles par défaut à 4 au maximum.
- Ajouter des microcopies (explications courtes) pour guider l'utilisateur sur la page Réservation.

## Requirements coverage
- Relu et aligné avec : `Identité visuelle.md`, `Fonctionnalités Clés.md`, `Public Cible.md`, `Objectif du Projet.md` — Status: Done

Fin de la version restructurée.