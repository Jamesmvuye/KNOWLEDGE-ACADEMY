# Knowledge Academy — plateforme web

Site et plateforme de Knowledge Academy, agence de formation à Lubumbashi (RDC) :
langues, bureautique et logiciels d'analyse de données, à domicile, au bureau ou en ligne.

Le document de référence du projet (contexte, architecture, feuille de route, journal) est
[PROJET.md](PROJET.md).

## Prérequis

- **Node.js 20.9 ou plus récent** (testé avec Node 24) — https://nodejs.org
- **npm** (installé avec Node.js)
- **Git**

## Lancer le projet en local

```bash
# 1. Récupérer le code (une seule fois)
git clone https://github.com/Jamesmvuye/KNOWLEDGE-ACADEMY.git
cd KNOWLEDGE-ACADEMY

# 2. Installer les dépendances (une seule fois, puis après chaque mise à jour)
npm install

# 3. Créer le fichier de configuration locale (une seule fois)
cp .env.example .env.local        # Windows PowerShell : Copy-Item .env.example .env.local

# 4. Démarrer le serveur de développement
npm run dev
```

Ouvrir ensuite **http://localhost:3000** (français) ou **http://localhost:3000/en** (anglais).
La page **http://localhost:3000/design-system** présente les couleurs et les composants.

Pour tester sur un téléphone Android connecté au même Wi-Fi : `npm run dev -- -H 0.0.0.0`,
puis ouvrir `http://<adresse-IP-du-PC>:3000` sur le téléphone.

> Si `npm install` échoue avec `ECONNRESET` (connexion instable), relancer avec plus de tentatives :
> `npm install --fetch-retries=6 --fetch-retry-mintimeout=20000`

## Commandes utiles

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement (rechargement automatique) |
| `npm run build` | Compilation de production (celle que fait Vercel) |
| `npm start` | Lance la version compilée (après `npm run build`) ; nécessaire pour tester la PWA |
| `npm run lint` | Vérification du code (ESLint) |
| `npm run typecheck` | Vérification des types TypeScript |
| `npm test` | Tests unitaires (Vitest) |
| `npm run format` | Mise en forme automatique du code (Prettier) |
| `npm run icons` | Regénère les icônes PWA à partir du logo provisoire |

## Déploiement

Chaque `git push` sur la branche `main` déclenche un déploiement automatique sur Vercel.
Réglages Vercel : *Framework Preset* = **Next.js**, *Root Directory* = vide.
Les variables de `.env.example` peuvent être renseignées dans **Vercel → Settings → Environment Variables**.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · shadcn/ui · next-intl (FR/EN) · PWA.
Supabase arrive en Phase 3.
