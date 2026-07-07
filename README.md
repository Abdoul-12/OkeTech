# OkeTech

OkeTech est un prototype front-end de plateforme qui met en relation les développeurs africains, les investisseurs et les entreprises. Il centralise les profils professionnels, les projets technologiques, les opportunités et la messagerie.

## Fonctionnalités

- pages publiques pour les développeurs, investisseurs et entreprises ;
- catalogue filtrable de six projets ;
- pages projet dynamiques accessibles par identifiant ;
- inscription en trois étapes et connexion simulée par type de profil ;
- dashboards développeur, investisseur et entreprise ;
- publication front-end d'un projet avec bannière et documents ;
- messagerie et signature de contrat simulées ;
- pages FAQ, Contact, CGU, Confidentialité et Mentions légales ;
- interface responsive pour ordinateur, tablette et téléphone.

## Technologies

- Next.js 16 avec App Router ;
- React 19 ;
- TypeScript ;
- CSS global responsive.

## Lancer le projet

```bash
npm install
npm run dev
```

Ouvrir ensuite l'adresse indiquée dans le terminal, généralement `http://localhost:3000`.

## Vérifications

```bash
npm run typecheck
npm run lint
npm run test:routes
npm run build
```

## Parcours de démonstration

1. Ouvrir l'accueil et présenter les trois catégories d'utilisateurs.
2. Consulter `/projets`, filtrer le catalogue et ouvrir plusieurs dossiers.
3. Créer un compte en choisissant un profil.
4. Montrer le dashboard correspondant.
5. Depuis le dashboard développeur, publier un projet avec une bannière.
6. Depuis un dossier projet, contacter son porteur via la messagerie.

Comptes de démonstration : n'importe quelle adresse contenant `investisseur` ouvre le dashboard investisseur ; une adresse contenant `entreprise` ouvre le dashboard entreprise ; les autres ouvrent le dashboard développeur. Le mot de passe doit contenir au moins six caractères.

## Limites actuelles

Cette version valide l'expérience front-end. L'authentification, la base de données, le stockage des documents, les paiements, les appels vidéo et l'envoi réel d'e-mails restent simulés. Ils devront être reliés à des services back-end avant une mise en production.

## Structure principale

- `app/` : routes et pages de l'application ;
- `components/` : composants partagés et interactifs ;
- `lib/projects.ts` : source unique des projets de démonstration ;
- `public/` : ressources visuelles ;
- `tests/` : vérifications automatiques des routes essentielles.
