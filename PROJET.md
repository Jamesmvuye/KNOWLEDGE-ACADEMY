# PROJET.md — Plateforme web Knowledge Academy

> Document de référence du projet. **À relire au début de chaque phase** et **à mettre à jour à la fin de chaque phase** (section « Journal des phases »).
> Dernière mise à jour : 2026-12-23 (fin de la Phase 1).

> **État actuel : Phase 2 terminée, test de niveau en ligne livré en avance** (site vitrine public FR/EN : 25 formations, catalogue filtrable, pages Entreprises, Élèves, Contact, FAQ, SEO local).
> Phases 3 à 9 : cadrées, en attente de validation. Prochaine étape : valider le schéma de la Phase 3 (décisions D3.x de la [section 10](#10-questions-et-décisions-en-attente)).

---

## Sommaire

1. [Règles permanentes](#1-règles-permanentes)
2. [Contexte du projet](#2-contexte-du-projet)
3. [Stack technique](#3-stack-technique)
4. [Architecture des dossiers](#4-architecture-des-dossiers)
5. [Conventions de code](#5-conventions-de-code)
6. [Schéma de base de données (proposition v2)](#6-schéma-de-base-de-données-proposition-v2)
7. [Pages par rôle](#7-pages-par-rôle)
8. [Feuille de route et plans des phases](#8-feuille-de-route-et-plans-des-phases)
9. [Journal des phases](#9-journal-des-phases)
10. [Questions et décisions en attente](#10-questions-et-décisions-en-attente)
11. [Point d'étape : terminé, reste à faire, évolutions](#11-point-détape--terminé-reste-à-faire-évolutions)

---

## 1. Règles permanentes

- Au début de chaque phase : relire ce fichier en entier.
- Avant d'écrire du code : présenter le plan de la phase et **attendre la validation**.
- Ne jamais dépasser le périmètre de la phase demandée. Une idée hors périmètre va dans « Points en suspens » du journal.
- À la fin de chaque phase : mettre à jour le « Journal des phases » (ce qui a été fait, fichiers clés, points en suspens) et, si besoin, les autres sections de ce document (schéma, pages, conventions).
- Toute décision qui répond à une question de la section 10 y est notée (« Décision : … ») au lieu d'être supprimée.
- Les phases se construisent **dans l'ordre** : chacune s'appuie sur les précédentes.

---

## 2. Contexte du projet

### 2.1 L'agence

- **Nom** : Knowledge Academy
- **Activité** : formations **à domicile**, **au bureau** (en entreprise) et **en ligne** (visioconférence), en **individuel** ou en **groupe**.
- **Localisation** : Lubumbashi, Haut-Katanga, RDC.
- **Communes desservies** : Lubumbashi, Kampemba, Kamalondo, Kenya, Katuba, Rwashi, Annexe.
- **Contact principal (téléphone et WhatsApp)** : +243 989 342 097 (format E.164 : `+243989342097`).
- **E-mail** : [à compléter].
- **Langues du site** : français (par défaut) et anglais.
- **Devises affichées** : USD et CDF.

### 2.2 Domaines de formation

1. **Langues** : anglais, espagnol, allemand, chinois (mandarin).
   - Niveaux CECRL A1, A2, B1, B2, C1, C2 (anglais, espagnol, allemand).
   - Chinois : débutant, intermédiaire, avancé.
   - Formules : langue générale, langue professionnelle, conversation, soutien pour élèves.
2. **Informatique bureautique** : initiation à l'ordinateur, Windows, Internet et messagerie, Microsoft Word, Excel (base, intermédiaire, avancé), PowerPoint, Outlook, Google Workspace (Docs, Sheets, Slides, Drive, Forms).
3. **Logiciels d'analyse de données** : Excel pour l'analyse (tableaux croisés dynamiques, formules avancées, Power Query), Power BI, Tableau, SPSS, Stata, R (RStudio), Python (pandas, matplotlib), Epi Info, KoboToolbox, ODK (Open Data Kit), QGIS.

### 2.3 Publics

Élèves (primaire et secondaire), étudiants, particuliers, professionnels, entreprises (minières, ONG, banques, PME).
Un **élève mineur** est inscrit et suivi par un **parent ou un tuteur**.

### 2.4 Règles métier fermes

- **Aucun paiement en ligne.** Le client paie hors ligne (espèces, Mobile Money ou virement, directement auprès de l'agence), après avoir contacté le +243 989 342 097. L'administrateur **enregistre à la main** les paiements reçus.
- **Formateurs indépendants.** Pas de page de recrutement publique : seul l'administrateur crée les comptes formateurs (invitation par e-mail).
- **Aucune fonctionnalité de certificat ou d'attestation.** Les « évaluations » sont des contrôles de progression internes, sans document délivré. Un test automatique bloque les mots « certificat », « attestation », « diplôme » et « certification » dans les contenus.

### 2.5 Contraintes locales (elles guident toutes les décisions techniques)

| Contrainte | Conséquence pour le produit |
|---|---|
| Connexion lente et chère | Pages légères, peu de JavaScript côté client, images compressées et dimensionnées, pas de vidéo en lecture automatique, une seule police, mise en cache PWA, pas de connexion temps réel permanente. |
| Visiteurs surtout sur mobile Android | Conception *mobile first*, cibles tactiles ≥ 44 px, barre d'onglets en bas dans les espaces, tests sur Android d'entrée de gamme et en réseau 3G simulé. |
| WhatsApp = canal principal | Bouton WhatsApp flottant partout, liens `wa.me` préremplis selon le contexte, liste quotidienne « À prévenir manuellement » pour les clients sans e-mail. |
| Adresses imprécises | Commune (liste fermée), quartier / avenue et **point de repère** obligatoires pour le présentiel, position GPS facultative. |
| Beaucoup de clients sans e-mail | E-mail facultatif au test et à la réservation ; nom et téléphone obligatoires. |

### 2.6 Rôles utilisateurs

| Rôle | Code | Description |
|---|---|---|
| Visiteur | — | Non connecté. Consulte le site, passe un test de niveau, envoie une demande. |
| Apprenant | `learner` | Adulte, étudiant ou élève. Un élève mineur peut ne pas avoir de compte (fiche gérée par le parent). |
| Parent / tuteur | `parent` | Gère un ou plusieurs élèves. |
| Formateur | `trainer` | Indépendant, compte créé par l'admin. |
| Entreprise cliente | `company` | Gestionnaire RH qui inscrit et suit des employés. |
| Administrateur | `admin` | Gère tout. (Rôle « secrétariat » éventuel : décision D7.5.) |

---

## 3. Stack technique

Tout est gratuit au démarrage. Versions stables relevées le 2026-12-20.

| Brique | Choix | Notes |
|---|---|---|
| Framework | **Next.js 16.5** (App Router, Turbopack) + **TypeScript** | Server Components par défaut. Le middleware s'appelle `proxy.ts` depuis Next 16. `cacheComponents` désactivé (incompatible avec next-intl pour l'instant). |
| UI | **Tailwind CSS 4.3** + **shadcn/ui 4.24** + lucide-react + sonner (toasts) | Tailwind 4 se configure dans le CSS (pas de `tailwind.config`). |
| Police | Inter via `next/font` (auto-hébergée, sous-ensemble latin) | Décision D1.4. |
| Internationalisation | **next-intl 4.17** | `/` = FR, `/en` = EN, URL traduites, pas de détection automatique de la langue du navigateur. |
| Validation, formulaires | **zod** + react-hook-form | zod partagé client et serveur ; toujours revalidé côté serveur. |
| Données, auth, fichiers | **Supabase** (PostgreSQL, Auth, Storage, pg_cron) | RLS sur toutes les tables. Deux projets gratuits : `dev` et `prod`. Pas de Supabase local (Docker inadapté à ce poste Windows 10 1903). |
| E-mail | **Resend** (SMTP de Supabase Auth + e-mails de l'application) | Gratuit : 100 e-mails/jour, 3 000/mois. Nom de domaine vérifié nécessaire. Alternative : Brevo. |
| Tâches planifiées | **Supabase pg_cron** | Le cron Vercel gratuit ne tourne qu'une fois par jour. |
| PDF | `@react-pdf/renderer` (serveur) | Devis, factures, reçus, rapports. Générés à la demande, non stockés. |
| Excel | `exceljs` (serveur) | Rapports entreprise, export comptable. |
| Images (admin) | `sharp` | Conversion en WebP à l'envoi. |
| PWA | Manifest + service worker écrit à la main (`public/sw.js`) | Pas de Serwist (mal compatible avec Turbopack). |
| Notifications push | Web Push (VAPID), en option | Gratuit, bien supporté sur Android. |
| WhatsApp | Liens `wa.me` ; WhatsApp Business Cloud API en option | L'API est payante par message modèle : vérifier la grille officielle de Meta avant tout budget. |
| Tests | Vitest, Playwright, @axe-core/playwright, Lighthouse CI | |
| Qualité | ESLint, Prettier (+ plugin Tailwind), TypeScript `strict` | |
| Hébergement | **Vercel** (offre Hobby) | ⚠️ Hobby = usage **non commercial**. Décision avant mise en ligne (Q15). |

**Limites des offres gratuites**

- **Supabase** :
  - base de 500 Mo et stockage de 1 Go ;
  - projet mis en pause après une semaine sans activité ;
  - **pas de sauvegarde téléchargeable** (prévoir notre propre sauvegarde, voir Phase 9) ;
  - le SMTP par défaut n'envoie qu'aux membres de l'équipe du projet.
- **Vercel Hobby** : usage non commercial, cron quotidien seulement.
- **Resend gratuit** : 100 e-mails/jour (environ 30/jour estimés au démarrage).

---

## 4. Architecture des dossiers

Code, dossiers, tables : en anglais. URL visibles : traduites via `pathnames` de next-intl (ex. `/formations` ↔ `/en/courses`).

```
knowledge-academy/
├── PROJET.md                     # ce document
├── README.md                     # installation et commandes
├── GUIDE_ADMIN.md                # guide de l'administrateur (Phase 9)
├── DEPLOIEMENT.md                # mise en ligne pas à pas (Phase 9)
├── .env.example
├── next.config.ts                # en-têtes de sécurité, images
├── components.json               # shadcn/ui
├── public/
│   ├── icons/                    # icônes PWA (192, 512, maskable)
│   ├── images/                   # images optimisées
│   ├── sw.js                     # service worker
│   └── offline.html              # page hors ligne bilingue
├── messages/
│   ├── fr.json
│   └── en.json
├── supabase/
│   ├── config.toml
│   ├── migrations/               # schéma + RLS + fonctions, horodatés
│   └── seed.sql                  # catalogue, niveaux, zones, modèles de messages
├── scripts/                      # génération des icônes, création du 1er admin, sauvegarde
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── (public)/         # site vitrine, test de niveau, réservation
│   │   │   ├── (auth)/           # connexion, inscription, mot de passe oublié
│   │   │   ├── (portal)/
│   │   │   │   ├── learner/      # /espace/apprenant
│   │   │   │   ├── parent/       # /espace/parent
│   │   │   │   ├── trainer/      # /espace/formateur
│   │   │   │   └── company/      # /espace/entreprise
│   │   │   ├── admin/
│   │   │   └── layout.tsx
│   │   ├── api/
│   │   │   ├── documents/        # PDF (devis, factures, reçus, rapports)
│   │   │   ├── exports/          # Excel
│   │   │   └── cron/             # traitement de la file de notifications (appelé par pg_cron)
│   │   ├── manifest.ts
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── ui/                   # shadcn/ui
│   │   ├── layout/               # en-tête, pied de page, WhatsApp et appel flottants
│   │   └── shared/               # prix USD/CDF, sélecteur de commune, badges…
│   ├── data/
│   │   ├── formations.ts         # catalogue statique (Phase 2), source du seed (Phase 3)
│   │   └── formations/           # langues.ts, bureautique.ts, analyse.ts
│   ├── features/                 # catalog, placement-test, booking, quotes, billing,
│   │                             # scheduling, accounts, leads, content, notifications
│   │                             # chacun : components/, actions.ts, queries.ts, schemas.ts
│   ├── lib/
│   │   ├── supabase/             # clients serveur, navigateur, proxy
│   │   ├── auth/                 # garde-fous par rôle
│   │   ├── pricing.ts            # estimation de prix (client + serveur)
│   │   ├── money.ts              # USD/CDF, arrondis
│   │   ├── phone.ts              # numéros RDC (+243)
│   │   ├── whatsapp.ts           # liens wa.me
│   │   ├── dates.ts              # fuseau Africa/Lubumbashi
│   │   └── site-config.ts        # coordonnées (base, puis .env en secours)
│   ├── i18n/                     # routing.ts, request.ts, navigation.ts
│   ├── types/database.types.ts   # généré par Supabase CLI
│   └── proxy.ts                  # langue + session + protection des routes par rôle
└── tests/
    ├── unit/
    ├── rls/                      # tests d'accès par rôle contre le projet dev
    └── e2e/                      # Playwright
```

---

## 5. Conventions de code

### 5.1 Langue

- **Code, fichiers, tables, colonnes** : anglais.
- **Textes d'interface** : jamais en dur ; dans `messages/fr.json` et `messages/en.json`.
- **Contenus métier** (formations, questions, FAQ, modèles de messages) : en base, colonnes `*_fr` / `*_en`.
- **Commentaires et documentation** : français.

### 5.2 TypeScript et React

- `strict: true`. Pas de `any` sans commentaire justificatif.
- **Server Components par défaut** ; `"use client"` au plus bas de l'arbre.
- **Mutations via Server Actions**, toujours validées avec zod côté serveur, résultat typé `{ ok: true, data } | { ok: false, error }`.
- Lectures dans `features/*/queries.ts`, écritures dans `features/*/actions.ts`.
- Nommage : composants `PascalCase`, fichiers `kebab-case.tsx`, variables `camelCase`, constantes `SCREAMING_SNAKE_CASE`.
- Imports absolus via `@/`.
- Chaque page protégée **revérifie le rôle côté serveur**, même si `proxy.ts` l'a déjà fait.

### 5.3 Base de données

- Tables et colonnes en `snake_case`, tables au pluriel.
- Clés `uuid`, colonnes `created_at` / `updated_at` en `timestamptz`.
- Statuts en **enum PostgreSQL**.
- **Montants en entiers** : USD en cents (`*_usd_cents`), CDF en francs entiers (`*_cdf`). Jamais de `float`.
- Chaque document financier **enregistre le taux de change utilisé**.
- **RLS activée sur chaque table**, politiques dans la même migration que la table.
- La clé secrète Supabase n'est utilisée que côté serveur.
- Tout changement de schéma passe par une migration, puis regénération de `database.types.ts`.

### 5.4 Dates, téléphones, adresses

- Stockage en UTC ; affichage en **Africa/Lubumbashi** (UTC+2).
- Téléphones en E.164 (`+243…`).
- Adresse = commune + quartier / avenue + point de repère (+ GPS facultatif).

### 5.5 Performance (budget)

- Page publique : **< 200 Ko de JavaScript compressé**, **LCP < 2,5 s** en 3G rapide, **Lighthouse mobile ≥ 90**.
- Images via `next/image` (WebP/AVIF, dimensions explicites, chargement différé).
- Pas de bibliothèque de carte, de graphique ou de calendrier ; la carte OpenStreetMap ne se charge qu'au clic.

### 5.6 Accessibilité et UX

- Contraste AA (palette vérifiée), libellés explicites, navigation au clavier, `alt` sur toutes les images.
- Chaque page publique propose une action WhatsApp.

### 5.7 Design system (décidé en Phase 1, à valider)

| Rôle | Couleur | Contraste |
|---|---|---|
| Principale (cuivre) | `#B4531B` | 5,0:1 avec texte blanc |
| Cuivre au survol | `#9A4215` | 6,6:1 |
| Cuivre clair (fonds de badges) | `#FBEFE6` | texte `#8A3B12` à 6,9:1 |
| Secondaire (bleu nuit) | `#14213D` | 16:1 avec texte blanc |
| Fond de page | `#FBF8F4` | cartes en blanc |
| Texte secondaire | `#5B6475` | 5,6:1 |

### 5.8 Git

- Dépôt dédié dans le dossier du projet (aujourd'hui, `ACADEMY` est inclus dans un dépôt git qui couvre tout `C:/Users/James`).
- Branche `main`, une branche par phase (`phase-1-init`, …), commits *Conventional Commits*.
- Aucun secret dans le dépôt (`.env.local` ignoré, scan des secrets en Phase 9).

---

## 6. Schéma de base de données (proposition v2)

> **Statut : proposition consolidée des phases 3 à 8, en attente de validation.** Elle remplace la v1 du cadrage initial. Le schéma final sera noté ici à la fin de la Phase 3, puis complété à chaque phase.

### 6.1 Types énumérés

| Enum | Valeurs |
|---|---|
| `user_role` | learner, parent, trainer, company, admin |
| `learner_type` | pupil, student, individual, professional |
| `course_mode` | home, office, online |
| `course_format` | individual, group |
| `price_unit` | hour, session, package |
| `booking_status` | requested, confirmed, awaiting_payment, in_progress, completed, cancelled |
| `booking_for` | self, child, employees |
| `session_status` | scheduled, done, cancelled, rescheduled, no_show |
| `attendance_status` | present, absent, late, excused |
| `quote_status` | draft, sent, accepted, rejected, expired |
| `invoice_status` | draft, issued, partially_paid, paid, cancelled |
| `payment_method` | cash, mobile_money, bank_transfer |
| `mobile_money_provider` | mpesa, orange_money, airtel_money |
| `follow_up_status` | new, contacted, to_follow_up, converted, lost |
| `review_status` | pending, approved, rejected |
| `company_sector` | mining, ngo, bank, sme, other |
| `notification_channel` | in_app, email, push, whatsapp |

### 6.2 Personnes et comptes

| Table | Colonnes principales |
|---|---|
| **zones** | name, is_served, travel_fee_usd_cents, travel_fee_cdf, sort_order (7 communes) |
| **zone_travel_times** | from_zone_id, to_zone_id, minutes (saisi par l'admin) |
| **profiles** | id (= utilisateur Auth), role, full_name, phone, whatsapp, email, zone_id, neighborhood, landmark, preferred_locale, is_active |
| **learners** | profile_id (facultatif), company_id (facultatif), first_name, last_name, birth_date, learner_type, school_grade, school_name, department, notes |
| **guardian_students** | guardian_id → profiles, learner_id → learners, relationship, is_primary |
| **companies** | name, sector, rccm, tax_id, zone_id, address, landmark, phone, email |
| **company_members** | company_id, profile_id, job_title, is_owner |
| **trainers** | profile_id, bio_fr/en, specialties text[], photo_path, teaches_online, hourly_rate_usd_cents (admin seulement), is_active |
| **trainer_courses** | trainer_id, course_id, max_level_id |
| **trainer_zones** | trainer_id, zone_id |
| **trainer_availability** | trainer_id, weekday, start_time, end_time |
| **internal_notes** | entity_type, entity_id, author_id, body (admin seulement) |

### 6.3 Catalogue

| Table | Colonnes principales |
|---|---|
| **domains** | slug_fr, slug_en, name_fr/en, description_fr/en, sort_order |
| **courses** | domain_id, slug_fr, slug_en, title_fr/en, summary_fr/en, description_fr/en, objectives_fr/en text[], prerequisites_fr/en, duration_hours, audiences text[], modes, formats, level_scale, image_path, seo_keywords_fr/en, is_published, sort_order |
| **course_modules** | course_id, position, title_fr/en, content_fr/en, hours |
| **levels** | scale (cefr, chinese, progressive), code, name_fr/en, sort_order |
| **course_levels** | course_id, level_id, duration_hours |
| **formulas** | code (general, professional, conversation, school_support), name_fr/en |
| **course_formulas** | course_id, formula_id |
| **course_prices** | course_id, formula_id, mode, format, unit, price_usd_cents, price_cdf, is_public |
| **course_faqs** | course_id, position, question_fr/en, answer_fr/en |
| **discount_rules** | type (group, package), threshold, percent, is_active |

### 6.4 Test de niveau

| Table | Colonnes principales |
|---|---|
| **placement_tests** | course_id ou domain_id, audience (adult, primary, secondary), title_fr/en, duration_minutes, is_active |
| **placement_questions** | test_id, level_id, type (single_choice, multiple_choice, text, self_assessment), prompt_fr/en, choices jsonb (libellés seulement), position |
| **placement_answer_keys** | question_id, correct_choices (**aucun accès public**) |
| **placement_recommendation_rules** | test_id, condition jsonb, recommended_course_id, recommended_level_id |
| **placement_results** | test_id, learner_id, contact_name, contact_phone, contact_email, consent, audience, answers jsonb, started_at, submitted_at, score, suggested_level_id, recommended_course_id, validated_level_id, follow_up_status, next_follow_up_at, assigned_to |

### 6.5 Réservations, séances, suivi

| Table | Colonnes principales |
|---|---|
| **class_groups** | name, course_id, level_id, trainer_id, company_id, mode, capacity |
| **bookings** | reference (KA-AAMM-NNNN), learner_id, booked_by, for_whom, participants_count, course_id, level_id, formula_id, mode, format, group_id, trainer_id, trainer_rate_usd_cents (figé), zone_id, neighborhood, landmark, latitude, longitude, meeting_url, sessions_per_week, session_minutes, preferred_days, preferred_slots, planned_hours, start_date, price_snapshot jsonb, estimate_usd_cents, estimate_cdf, status, placement_result_id, quote_id |
| **booking_status_history** | booking_id, from_status, to_status, changed_by, note |
| **sessions** | booking_id **ou** group_id, trainer_id, starts_at, ends_at, mode, location_details, meeting_url, status, cancel_reason. **Contrainte d'exclusion** : un formateur ne peut pas avoir deux séances qui se chevauchent. |
| **attendance** | session_id, learner_id, status (unique par séance + apprenant) |
| **session_reports** | session_id, trainer_id, content_covered, homework, remarks, visible_to_client |
| **reschedule_requests** | session_id, requested_by, reason, proposed_slots, status, handled_by |
| **assessments** | booking_id, learner_id, trainer_id, title, date, score, max_score, level_id, comment, visible_to_client |
| **trainer_feedback** | booking_id, author_id, rating 1–5, comment (privé : admin ; moyenne visible par le formateur à partir de 3 avis) |
| **learning_resources** | course_id / booking_id / group_id, title, file_path ou url, size, mime_type, uploaded_by |

### 6.6 Devis, factures, paiements

| Table | Colonnes principales |
|---|---|
| **exchange_rates** | rate_cdf_per_usd, effective_from, set_by |
| **document_counters** | doc_type (DEV, FAC, REC), year, last_number (verrouillé à l'attribution) |
| **quote_requests** | company_name, contact_name, job_title, phone, whatsapp, email, sector, course_ids, participants_count, mode, zone_id, message, locale, follow_up_status, next_follow_up_at, assigned_to, quote_id |
| **quotes** | number, client_profile_id **ou** company_id, booking_id, quote_request_id, exchange_rate, tax_rate, subtotal/discount/total_usd_cents, total_cdf, valid_until, terms, status, accepted_at, accepted_by, acceptance_channel |
| **quote_items** | quote_id, course_id, description_fr/en, quantity, unit, unit_price_usd_cents, line_total_usd_cents |
| **invoices** | number, quote_id, client_profile_id **ou** company_id, issue_date, due_date, exchange_rate, tax_rate, total_usd_cents, total_cdf, status, cancelled_reason (non modifiable une fois émise) |
| **invoice_items** | comme quote_items |
| **invoice_installments** | invoice_id, position, label, due_date, amount_usd_cents, kind (deposit, monthly, session_block), sessions_count |
| **payments** | invoice_id, receipt_number, amount, currency, exchange_rate, amount_usd_cents_equiv, method, provider, reference, received_at, recorded_by, notes, reverses_payment_id (jamais supprimé) |
| **document_share_links** | doc_type, doc_id, token_hash, expires_at, revoked_at |
| **trainer_payouts** | trainer_id, period, amount_usd_cents, method, reference, paid_at, recorded_by |

### 6.7 Prospects, contenu, paramètres

| Table | Colonnes principales |
|---|---|
| **contact_requests** | name, phone, whatsapp, email, subject, message, locale, follow_up_status, next_follow_up_at, assigned_to |
| **reviews** | author_profile_id, display_name, course_id, rating, comment, status, is_sample |
| **faq_items** | category, position, question_fr/en, answer_fr/en, is_published |
| **banners** | text_fr/en, link, placement, starts_at, ends_at, is_active |
| **site_content** | key, value_fr, value_en (accroche, à propos, horaires…) |
| **settings** | key, value jsonb (contact, réseaux sociaux, règles d'annulation, acompte par défaut…) |

### 6.8 Notifications, sécurité, traçabilité

| Table | Colonnes principales |
|---|---|
| **notifications** | profile_id, type, title_fr/en, body_fr/en, link, read_at |
| **message_templates** | event, channel, locale, subject, body, variables, is_active |
| **notification_jobs** | event, recipient_profile_id, channel, template_id, payload, scheduled_for, dedupe_key (unique), status |
| **notification_deliveries** | job_id, attempt, status, provider_message_id, error, sent_at |
| **notification_preferences** | profile_id, event, channel, enabled |
| **push_subscriptions** | profile_id, endpoint, keys (si Web Push retenu) |
| **audit_logs** | actor_id, action, table_name, record_id, before, after, created_at (non modifiable) |
| **rate_limits** | key (IP hachée + action), window_start, count |

### 6.9 Vues, fonctions, triggers

- **Vues** :
  - `trainer_learners` : données restreintes des apprenants pour le formateur ;
  - `invoice_balances`, `client_balances`, `overdue_installments` : soldes et impayés ;
  - `trainer_monthly_hours`, `learner_progress` : heures et progression ;
  - vues statistiques du tableau de bord.
- **Fonctions** :
  - contrôles d'accès : `is_admin()`, `is_guardian_of()`, `is_trainer_of()`, `is_company_member()` ;
  - parent et tests : `create_child()`, `submit_placement_test()` ;
  - réservations : `suggest_trainers()`, `generate_sessions()`, `transition_booking_status()` ;
  - facturation : `accept_quote()`, `next_document_number()`.
- **Triggers** :
  - `handle_new_user` : création du profil ; le rôle trainer ou admin n'est accepté que depuis `app_metadata` ;
  - audit automatique des tables sensibles ;
  - création et annulation des rappels de séance.
- **Hook d'authentification** : il ajoute le rôle dans le jeton de session (JWT) pour `proxy.ts`.
- **pg_cron** : traitement de la file de notifications toutes les 15 minutes, et un résumé quotidien à 7 h.

### 6.10 Principes RLS

| | Visiteur | Apprenant | Parent | Formateur | Entreprise | Admin |
|---|---|---|---|---|---|---|
| Catalogue, zones, avis approuvés, FAQ | lecture | lecture | lecture | lecture | lecture | tout |
| Questions des tests | lecture | lecture | lecture | lecture | lecture | tout |
| Corrigés des tests | ✗ | ✗ | ✗ | ✗ | ✗ | tout |
| Demandes (contact, devis), résultats de tests | **ajout seul** | ajout | ajout | ✗ | ajout + les siennes | tout |
| learners | ✗ | lui-même | **ses enfants** | **ses apprenants** (vue restreinte) | ses employés | tout |
| bookings, sessions, attendance | ✗ | les siens | ceux de ses enfants | **les siens** (présences modifiables) | ceux de ses employés | tout |
| session_reports, assessments | ✗ | si visibles | si visibles | les siens | si visibles | tout |
| quotes, invoices, payments | ✗ | les siens | les siens | ✗ | ceux de l'entreprise | tout ; **seul l'admin enregistre les paiements** |
| trainer_feedback | ✗ | ajout (ses formations) | ajout | moyenne seulement (≥ 3 avis) | ✗ | tout |
| trainer_payouts, tarif formateur | ✗ | ✗ | ✗ | les siens | ✗ | tout |
| audit_logs | ✗ | ✗ | ✗ | ✗ | ✗ | lecture seule |

---

## 7. Pages par rôle

> URL françaises ; la version anglaise est préfixée par `/en` avec des chemins traduits.

### 7.1 Visiteur (site public)

| Page | URL FR | Phase |
|---|---|---|
| Accueil | `/` | 2 |
| Catalogue (filtres : domaine, niveau, format, public, durée ; recherche) | `/formations` | 2 |
| Domaine | `/formations/[domaine]` | 2 |
| Fiche formation | `/formations/[domaine]/[formation]` | 2 |
| Entreprises (+ formulaire de devis) | `/entreprises` | 2 |
| Élèves et parents | `/eleves` | 2 |
| À propos | `/a-propos` | 2 |
| Contact (formulaire, carte, horaires) | `/contact` | 2 |
| FAQ (dont « Comment payer ? ») | `/faq` | 2 |
| Mentions légales, confidentialité, conditions générales | `/mentions-legales`, `/confidentialite`, `/conditions-generales` | 2 (provisoires), 9 (finales) |
| Test de niveau | `/test-de-niveau` (info en Phase 2, test en Phase 4) | 2, 4 |
| Réservation en 7 étapes + confirmation | `/reserver`, `/reserver/confirmation` | 4 |
| Connexion, inscription, mot de passe oublié | `/connexion`, `/inscription`, `/mot-de-passe-oublie` | 3 |
| Page 404 aux couleurs du site, page hors ligne | — | 1 |

### 7.2 Apprenant — `/espace/apprenant`

```
├── (accueil)          prochaine séance (+ rejoindre la visio), solde, alertes
├── formations/[réf]   niveau, formateur, heures, progression, comptes rendus, supports, évaluer le formateur
├── seances/[id]       lieu ou lien visio, compte rendu, demander un report
├── supports/
├── resultats/         tests de niveau + évaluations
├── paiements/         (Phase 5)
├── notifications/     (Phase 8)
└── profil/            (+ préférences de notification, Phase 8)
```

### 7.3 Parent — `/espace/parent`

```
├── (accueil)          tous les enfants, prochaines séances, absences
├── enfants/           liste + ajouter
│   └── [enfant]/      seances/ (+ présences, report), comptes-rendus/, progression/
├── reserver           → /reserver pour un enfant
├── paiements/         (Phase 5)
├── notifications/
└── profil/
```

### 7.4 Formateur — `/espace/formateur`

```
├── (accueil)              séances du jour, comptes rendus manquants, reports à traiter
├── planning/              jour | semaine | mois
│   └── seances/[id]/      présence, compte rendu, lien visio, marquer réalisée
├── apprenants/[id]/       historique, évaluations
├── evaluations/
├── supports/
├── reports/
├── disponibilites/        créneaux, communes, en ligne oui/non
├── heures-et-paiements/   heures faites, montant dû, versé, reste
├── notifications/
└── profil/
```

### 7.5 Entreprise — `/espace/entreprise`

```
├── (accueil)          employés en formation, heures, présence, solde
├── employes/          liste, ajouter, import CSV  →  [id]/ présences, progression
├── formations/        formations et groupes en cours
├── rapports/          export PDF et Excel
├── nouvelle-demande/
├── paiements/         (Phase 5) devis, factures, paiements
├── notifications/
└── profil/            entreprise + gestionnaires RH
```

### 7.6 Administrateur — `/admin`

Tableau de bord · Catalogue · Réservations (+ génération des séances) · Planning global · Formateurs (invitation, versements) · Apprenants / parents / entreprises · Paiements (devis, factures, impayés, export comptable) · Prospects · Paramètres (zones, temps de trajet, taux, remises, annulation, coordonnées, textes) · Contenu (témoignages, FAQ, bannières) · Modèles de messages · Journal des actions.

---

## 8. Feuille de route et plans des phases

| Phase | Titre | Statut |
|---|---|---|
| 1 | Initialisation et design system | ✅ **Terminée** (2026-12-23) |
| 2 | Site vitrine public | ✅ **Terminée** (2026-12-23) |
| 3 | Base de données et authentification | Schéma présenté, **en attente de validation** |
| 4 | Test de niveau et réservation | Test de niveau **autonome en ligne** livré en avance (2026-12-23, DT.1) ; enregistrement en base et réservation complète **en attente de validation** |
| 5 | Devis, suivi des paiements hors ligne et factures | Plan présenté, **en attente de validation** |
| 6 | Espaces apprenant, parent, formateur et entreprise | Arborescence présentée, **en attente de validation** |
| 7 | Back-office administrateur | Plan présenté, **en attente de validation** |
| 8 | Notifications et rappels | Plan présenté, **en attente de validation** |
| 9 | Performance, sécurité, tests et déploiement | Plan présenté, **en attente de validation** |

### Phase 1 — Initialisation et design system
- `create-next-app` (TS, App Router, ESLint, Tailwind, `src/`), shadcn/ui, next-intl, Prettier, Vitest minimal.
- Structure de dossiers (§4), dossiers vides avec `.gitkeep`.
- Design system (§5.7) :
  - composants : Button (dont variante WhatsApp), Card, Badge (domaine, niveau, format), champs de formulaire, Dialog, Sheet, toasts ;
  - logo texte provisoire ;
  - page `/design-system` (exclue de l'indexation, désactivée en production).
- Layout :
  - en-tête responsive (menu, FR | EN, « Réserver », icône d'appel sur mobile) ;
  - pied de page (Lubumbashi, communes, téléphone, WhatsApp, e-mail [à compléter], réseaux masqués si vides) ;
  - bouton WhatsApp flottant prérempli selon la page, bouton d'appel flottant sur mobile.
- i18n : `/` = FR, `/en` = EN, URL traduites, pas de détection automatique.
- PWA : manifest, icônes générées avec `sharp`, `public/sw.js`, page hors ligne bilingue.
- `.env.example`, `lib/site-config.ts`, `lib/whatsapp.ts`, `lib/phone.ts`.
- Page 404 aux couleurs du site avec WhatsApp (les pages du menu arrivent en Phase 2).

### Phase 2 — Site vitrine
- `src/data/formations.ts` : **25 formations** (4 langues avec 4 formules chacune, 10 en bureautique, 11 en analyse de données), structurées comme le schéma §6.3.
- Pages de §7.1. Le catalogue est filtré par paramètres d'URL, sans JavaScript ; les fiches formation sont statiques.
- Témoignages marqués « Exemple provisoire », sans données structurées d'avis.
- SEO local :
  - métadonnées par page, `hreflang`, canonique, Open Graph ;
  - données structurées : EducationalOrganization + LocalBusiness, Course, BreadcrumbList, FAQPage ;
  - `sitemap.xml` et `robots.txt`.
- Formulaires (contact, devis) : validés, puis ouverture de **WhatsApp prérempli** (enregistrement en base en Phase 3).
- « Réserver » et « Test de niveau » mènent à WhatsApp et à une page d'information jusqu'à la Phase 4.
- Carte OpenStreetMap chargée au clic, horaires provisoires.
- Test automatique qui interdit les mots liés aux certificats.

### Phase 3 — Supabase et authentification
- Migrations (schéma §6, RLS §6.10, fonctions), seed tiré de `formations.ts`, types générés.
- Authentification :
  - e-mail + mot de passe et mot de passe oublié ;
  - inscription libre pour les rôles learner, parent et company ;
  - formateurs **invités par l'admin** uniquement ;
  - premier admin créé par un script.
- `proxy.ts` : langue, session, protection des routes par rôle (rôle dans le JWT), et revérification dans chaque layout.
- Pages publiques lues depuis Supabase (statiques, régénérées toutes les heures ou à la demande).
- Formulaires contact et devis enregistrés en base, protégés par un champ piège anti-robots et un délai minimum.
- SMTP Resend branché sur Supabase Auth.

### Phase 4 — Test de niveau et réservation
- **Test de niveau sans compte** (nom et téléphone obligatoires, e-mail facultatif, consentement).
  - Langues : 30 questions adultes (24 en chinois), 20 questions élèves (A2 au primaire, B2 au secondaire), chronométré, arrêt anticipé.
  - Correction côté serveur, réponses conservées sur le téléphone en cas de coupure.
  - Bureautique et analyse : auto-évaluation, 5 questions pratiques, règles d'orientation.
  - Résultat : niveau, formation recommandée, boutons Réserver, WhatsApp et Appeler.
- **Réservation en 7 étapes** (formation, format, pour qui, lieu, rythme, estimation, récapitulatif), sans compte obligatoire.
  - L'estimation de prix est calculée par `lib/pricing.ts` et recalculée par le serveur.
  - Une référence `KA-AAMM-NNNN` est attribuée.
  - La confirmation affiche le téléphone et un WhatsApp prérempli avec la référence.
- **Vue admin minimale** :
  - demandes et résultats de tests ;
  - suggestion de formateurs (`suggest_trainers`), validation par l'admin ;
  - statuts contrôlés par la base, avec historique ;
  - lien de visio (Meet ou Zoom) ;
  - **génération des séances** à partir du rythme choisi ;
  - paramètres d'annulation et de report.

### Phase 5 — Devis, paiements hors ligne, factures
- Devis créé depuis une réservation ou une demande d'entreprise. Il est accepté dans l'espace client, ou enregistré par l'admin si l'accord est reçu par téléphone ou WhatsApp.
- Facture avec **échéancier** (acompte de 50 % par défaut, puis échéances mensuelles ou par bloc de séances).
- Paiements saisis à la main ; annulation par écriture motivée, jamais de suppression.
- Taux de change historisé ; paiements en CDF convertis au taux du jour ; solde suivi en USD.
- Vues des soldes et impayés, relance WhatsApp.
- PDF générés à la demande : devis, facture, reçu avec solde restant. Numérotation `DEV`/`FAC`/`REC`-AAAA-NNNN sans trou.
- Liens de partage sécurisés pour les clients sans compte.
- Section « Paiements » des espaces clients, avec l'encadré « Pour payer, contactez-nous au +243 989 342 097 ».

### Phase 6 — Espaces utilisateurs
- Arborescences de §7.2 à §7.5.
- Navigation par onglets en bas de l'écran sur mobile ; calendriers sans bibliothèque.
- Reports : le formateur les accepte s'ils respectent les règles ; sinon, l'admin décide.
- Évaluation du formateur : privée ; le formateur voit sa moyenne à partir de 3 avis.
- Montant dû au formateur = séances réalisées (et annulations tardives du client) × tarif figé.
- Supports dans un stockage privé (10 Mo par fichier, liens pour les fichiers lourds).
- Import CSV analysé côté serveur ; exports PDF et Excel générés côté serveur.

### Phase 7 — Back-office
- Tableau de bord : encaissé, restant dû, statuts, top formations, répartition par commune et par public, présence, prospects.
- Catalogue modifiable (FR et EN côte à côte, images converties en WebP).
- Réservations, attribution des formateurs, liens de visio.
- **Planning global** :
  - un formateur ne peut pas avoir deux séances qui se chevauchent (blocage par la base) ;
  - avertissement si le temps de trajet entre deux communes est insuffisant ;
  - avertissement si un apprenant a deux séances en même temps.
- Formateurs : invitation, versements.
- Fiches clients avec notes internes.
- Export comptable Excel.
- Boîte unique des prospects avec suivi des relances.
- Paramètres, contenu (témoignages, FAQ, bannières, blocs de texte), journal d'audit automatique.

### Phase 8 — Notifications et rappels
- File `notification_jobs` avec clé anti-doublon, traitée toutes les 15 minutes par pg_cron ; 3 essais en cas d'échec.
- E-mails Resend pour : demande reçue, réservation confirmée, rappels, devis, reçus et factures, comptes rendus, reports et annulations, résumé quotidien pour l'admin.
- Rappels : la veille à 18 h et 2 h avant la séance ; aucun envoi entre 21 h et 6 h.
- Liens `wa.me` pour l'admin et les formateurs, et liste « À prévenir manuellement » pour les clients sans e-mail.
- WhatsApp Cloud API préparée mais désactivée.
- Notifications dans l'application (cloche), Web Push en option.
- Modèles de messages FR et EN modifiables, avec aperçu et variables contrôlées.
- Préférences par utilisateur ; certaines notifications ne sont pas désactivables.

### Phase 9 — Finalisation avant la mise en ligne

**Performance**
- Lighthouse CI sur les pages clés en profil mobile, avec un seuil ≥ 90 qui bloque la validation.
- Images en AVIF/WebP, chargement différé, `sizes` corrects.
- Découpage du code : `dynamic()` pour les parties lourdes (étapes de réservation, éditeurs admin).
- En-têtes de cache pour les ressources statiques ; pages publiques statiques régénérées à la demande.
- Service worker : page hors ligne et mise en cache des pages publiques déjà visitées.

**Sécurité**
- **Tests RLS automatisés** pour chaque rôle, avec des comptes de test sur le projet dev. Cas critiques :
  - un parent ne voit pas l'enfant d'un autre ;
  - un formateur ne voit ni la date de naissance ni les parents d'un élève hors du nécessaire ;
  - une entreprise ne voit pas un mineur ;
  - un visiteur ne lit aucune donnée personnelle.
- Audit zod de toutes les Server Actions.
- **Limitation du nombre de requêtes** :
  - limites intégrées de Supabase Auth pour la connexion ;
  - table `rate_limits` en base pour les formulaires (IP hachée) ;
  - Cloudflare Turnstile (gratuit) en option si du spam apparaît.
- **En-têtes de sécurité** : CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy (géolocalisation limitée au site), `frame-ancestors 'none'`.
- Scan des secrets (gitleaks) ; aucune variable `NEXT_PUBLIC_` sensible.

**Tests**
- Unitaires (Vitest) : calcul des prix, frais de zone, remises, conversion USD/CDF, soldes et échéances, numérotation.
- Bout en bout (Playwright, en émulation Android) :
  - test de niveau → réservation ;
  - connexion de chaque rôle ;
  - parent → création d'un enfant → séances de l'enfant ;
  - un parcours en 3G simulée.

**Accessibilité**
- @axe-core/playwright sur les pages clés.
- Liste de contrôle pour la navigation au clavier.
- Règle ESLint `jsx-a11y` pour les attributs `alt`.

**Pages légales**
- Mentions légales, politique de confidentialité, conditions générales de prestation (réservation, paiement hors ligne, annulation et report, données des mineurs).
- À faire **relire par un juriste** au regard du droit congolais, notamment du Code du numérique de 2023 pour les données personnelles.

**Déploiement**
- `DEPLOIEMENT.md` pas à pas :
  - projet Supabase prod, migrations, premier admin ;
  - variables d'environnement Vercel, nom de domaine [à compléter] ;
  - DNS Resend (SPF, DKIM), pg_cron ;
  - Google Search Console et envoi du sitemap ;
  - fiche **Google Business Profile « Knowledge Academy – Lubumbashi »** : établissement de service sans adresse publique si besoin, zones = les 7 communes, catégorie « Centre de formation ».
- **Sauvegardes** : export hebdomadaire de la base (`supabase db dump`) par une GitHub Action gratuite, conservé de façon privée ; test de restauration documenté.
- Une activité régulière évite la mise en pause du projet Supabase.
- **Décision sur l'hébergeur** avant la mise en ligne (Q15).

**`GUIDE_ADMIN.md`**
- En français simple, avec captures d'écran des vrais écrans.
- Contenu : se connecter, traiter une demande, attribuer un formateur, générer les séances, faire un devis, enregistrer un paiement, relancer un impayé, modifier le taux de change, inviter un formateur, modifier un texte du site, que faire si…
- Il sera **rédigé quand les écrans existeront** : écrit avant, il décrirait des boutons imaginaires.

---

## 9. Journal des phases

> À compléter à la fin de chaque phase. Modèle :
>
> ### Phase N — Titre (date de début → date de fin)
> **Fait :** …
> **Fichiers clés :** …
> **Décisions prises :** …
> **Points en suspens :** …

### Phase 0 — Cadrage initial (2026-12-20)

**Fait :**
- Création de ce document : contexte, stack, architecture, conventions, schéma prévisionnel, pages par rôle, feuille de route, questions ouvertes.

**Fichiers clés :** `PROJET.md`

### Cadrage des phases 1 à 9 (2026-12-20)

**Fait :**
- Pour chaque phase, un plan, un schéma, un parcours ou une arborescence a été présenté. Ils sont résumés en §8.
- Schéma consolidé en v2 (§6), pages par rôle mises à jour (§7), stack précisée avec les versions actuelles (§3).
- **Aucune phase validée, aucun code écrit.**

**Fichiers clés :** `PROJET.md`

**Constats importants :**
- Il manquait la **création des séances** : elle est ajoutée à la Phase 4 (`generate_sessions`).
- **Vercel Hobby** est réservé à un usage non commercial : décision nécessaire avant la mise en ligne.
- Le **SMTP par défaut** de Supabase n'envoie pas aux clients : un service d'e-mail (Resend) et un **nom de domaine** sont nécessaires dès la Phase 3.
- **Supabase gratuit** ne fournit pas de sauvegarde téléchargeable : sauvegarde maison prévue en Phase 9.
- Le **cron Vercel gratuit** est quotidien seulement : les rappels passent par pg_cron.
- Les bonnes réponses des tests doivent rester **dans une table séparée** et la correction se faire côté serveur.
- Le rôle d'un utilisateur ne doit être lu que dans `app_metadata` (non modifiable par l'utilisateur).

**Points en suspens :**
- Toutes les décisions de la section 10.
- ✅ Dépôt git dédié créé dans `ACADEMY` et poussé sur GitHub (`Jamesmvuye/KNOWLEDGE-ACADEMY`), avec un `.gitignore` qui exclut les secrets (`.env*`).

### Phase 1 — Initialisation et design system (2026-12-21 → 2026-12-23)

**Fait :**
- Projet **Next.js 16.5** (App Router, TypeScript strict, Turbopack, ESLint), **Tailwind CSS 4.3**, **shadcn/ui** (style radix-nova), **next-intl 4.17**, Prettier (+ plugin Tailwind), **Vitest**.
- Structure de dossiers de §4 (dossiers encore vides avec `.gitkeep`).
- **Design system** :
  - palette cuivre / bleu nuit sur fond crème, contrastes AA vérifiés (§5.7), plus un vert WhatsApp foncé `#0E7A4F` (5,4:1), car le vert officiel `#25D366` est illisible avec du blanc ;
  - police Inter auto-hébergée ;
  - boutons et champs de 44 px de haut, texte des champs en 16 px (pas de zoom automatique sur mobile) ;
  - composants : Button (dont variante `whatsapp`), Card, Badge (variantes `domain-languages`, `domain-office`, `domain-data`, `level`, `format`), Input, Label, Textarea, Select, Checkbox, RadioGroup, Dialog, Sheet, toasts (sonner) ;
  - logo texte provisoire : pastille « K » cuivre + « Knowledge Academy » ;
  - page interne `/design-system` (non indexée, désactivable avec `DISABLE_DESIGN_SYSTEM=true`).
- **Layout** :
  - en-tête : menu complet à partir de 1024 px ; en dessous, appel direct et menu latéral ;
  - sélecteur FR | EN et bouton « Réserver » ;
  - pied de page : Lubumbashi, téléphone, WhatsApp, e-mail « [à compléter] », communes, réseaux masqués tant qu'ils sont vides ;
  - boutons flottants WhatsApp (message prérempli avec le nom de la page) et appel (mobile uniquement) ;
  - lien d'évitement « Aller au contenu ».
- **Multilingue** :
  - `/` en français, `/en` en anglais, URL traduites (`/formations` ↔ `/en/courses`, etc.), pas de détection de la langue du navigateur ;
  - page 404 traduite aux couleurs du site, avec WhatsApp, pour toutes les rubriques pas encore créées.
- **PWA** :
  - manifeste, icônes 192 / 512 / maskable et icône Apple générées par `npm run icons` ;
  - service worker écrit à la main (`public/sw.js`) et page hors ligne bilingue (`public/offline.html`).
- **Accueil provisoire** : accroche, formats, 3 domaines, contacts. L'accueil complet arrive en Phase 2.
- `.env.example`, `README.md` (lancement en local), 18 tests unitaires (téléphone RDC, liens WhatsApp).
- Vérifications : `typecheck`, `lint`, `test` et `build` au vert ; pages testées en production locale (FR, EN, 404 traduites, manifeste, service worker).

**Fichiers clés :**
- Configuration : `next.config.ts`, `src/proxy.ts`
- Multilingue : `src/i18n/` (`routing.ts`, `request.ts`, `navigation.ts`, `client-messages.ts`), `messages/fr.json`, `messages/en.json`
- Pages : `src/app/[locale]/layout.tsx`, `page.tsx`, `not-found.tsx`, `[...rest]/page.tsx`, `design-system/`
- Design system et layout : `src/app/globals.css`, `src/components/ui/`, `src/components/layout/`
- Utilitaires : `src/lib/phone.ts`, `src/lib/whatsapp.ts`, `src/lib/site-config.ts`
- PWA : `src/app/manifest.ts`, `public/sw.js`, `public/offline.html`, `scripts/generate-icons.mjs`
- Tests : `tests/unit/`

**Décisions prises :**
- D1.1, D1.2 et D1.4 validées ; dépôt GitHub en place (D1.3).
- **`cacheComponents` désactivé.** Next 16.5 l'active par défaut, mais next-intl ne le prend pas encore en charge. On utilise le rendu statique classique (`generateStaticParams` + `setRequestLocale`). À réévaluer quand next-intl le supportera.
- Le nom npm du projet est `knowledge-academy` (npm refuse les majuscules du dossier `ACADEMY`).
- `npm run typecheck` lance d'abord `next typegen`, qui génère les types `PageProps` / `LayoutProps` de Next 16.
- **Traductions envoyées au navigateur limitées** aux textes des composants interactifs (`LAYOUT_CLIENT_NAMESPACES`). Le reste est rendu côté serveur, ce qui allège chaque page.
- Le paquet `cn` (publié par l'équipe shadcn) remplace `clsx` + `tailwind-merge` ; `next-themes` a été retiré (pas de mode sombre).
- Pour l'instant, les commits vont directement sur `main`, ce qui déclenche le déploiement Vercel.
- **Menu mobile en `<dialog>` HTML natif** au lieu du Sheet Radix prévu : même accessibilité (focus, Échap) sans bibliothèque. Le composant Sheet reste disponible pour plus tard.
- **Notifications (sonner) chargées seulement sur les pages qui en affichent**, et non plus sur tout le site.
- **Poids mesuré** : JavaScript de l'accueil ≈ **183 Ko en Brotli** (212 Ko en gzip), sous le budget de 200 Ko ; HTML de l'accueil ≈ 10 Ko. L'essentiel est le socle React / Next.js.

**Points en suspens :**
- Les rubriques du menu (Formations, Entreprises…) et « Réserver » affichent la 404 jusqu'aux Phases 2 et 4 (prévu, D1.1).
- **Compilation très lente sur le poste local** (environ 35 min la première fois) : prévoir du temps pour `npm run build` en local, ou s'appuyer sur Vercel.
- Mesure Lighthouse sur un vrai Android : à faire une fois le site vitrine en ligne (Phase 2), puis en Phase 9.
- E-mail public, réseaux sociaux, nom de domaine : à renseigner dans les variables d'environnement Vercel dès qu'ils existent.

### Phase 2 — Site vitrine public (2026-12-23)

**Fait :**
- **Catalogue statique** (`src/data/`) : **25 formations** structurées comme le schéma §6.3 :
  - 4 langues (anglais, espagnol, allemand, chinois mandarin), niveaux A1 à C2 (débutant à avancé pour le chinois), 4 formules ;
  - 10 en bureautique (initiation, Windows, Internet, Word, Excel base / intermédiaire / avancé, PowerPoint, Outlook, Google Workspace) ;
  - 11 en analyse de données (Excel pour l'analyse, Power BI, Tableau, SPSS, Stata, R, Python, Epi Info, KoboToolbox, ODK, QGIS) ;
  - pour chacune : objectifs, programme par module (heures), prérequis, durée, formats, publics, FAQ, mots-clés FR/EN.
- **Pages FR et EN**, avec URL traduites :

  | Page | FR | EN |
  |---|---|---|
  | Accueil | `/` | `/en` |
  | Catalogue (filtres domaine, niveau, format, public, durée + recherche) | `/formations` | `/en/courses` |
  | Domaine | `/formations/langues` | `/en/courses/languages` |
  | Fiche formation | `/formations/langues/anglais` | `/en/courses/languages/english` |
  | Entreprises (+ demande de devis) | `/entreprises` | `/en/companies` |
  | Élèves | `/eleves` | `/en/students` |
  | Test de niveau (information) | `/test-de-niveau` | `/en/placement-test` |
  | Réserver (formulaire) | `/reserver` | `/en/book` |
  | À propos (provisoire) | `/a-propos` | `/en/about` |
  | Contact (formulaire, carte, horaires) | `/contact` | `/en/contact` |
  | FAQ (dont « Comment payer ? ») | `/faq` | `/en/faq` |
  | Mentions légales, confidentialité (provisoires) | `/mentions-legales`, `/confidentialite` | `/en/legal-notice`, `/en/privacy` |

- **Accueil complet** : accroche, 3 domaines, 5 atouts, 3 étapes, 4 publics, 3 témoignages marqués « Exemple provisoire », appel vers le test de niveau, bandeau de contact.
- **Fiche formation** : boutons « Réserver » (formation présélectionnée), « Demander sur WhatsApp » (message prérempli avec le nom de la formation) et « Appeler » ; encadré « En bref » ; tarif « Sur devis » ; formations du même domaine.
- **Formulaires** contact, devis entreprise et réservation : validation (champs obligatoires, numéro RDC), puis ouverture de WhatsApp avec le message prêt. Rien n'est enregistré.
- **SEO local** :
  - titre, description, canonique, `hreflang` (fr, en, x-default) et Open Graph sur chaque page ;
  - image de partage `public/og-image.png` (`npm run og-image`) ;
  - données structurées : EducationalOrganization + LocalBusiness (accueil, contact), Course, BreadcrumbList, FAQPage ;
  - `sitemap.xml` (78 adresses, avec équivalents de langue) et `robots.txt`.
- Pied de page : liens FAQ, mentions légales, confidentialité. Sélecteur de langue qui traduit aussi les slugs des formations.
- **Tests** : 32 au vert, dont 10 sur le catalogue et un **test de garde** qui refuse toute mention de certificat, d'attestation, de diplôme, de recrutement de formateurs ou de paiement en ligne.
- Vérifications : `typecheck`, `lint`, `test`, `build` (87 pages statiques) ; toutes les pages testées en production locale (200 en FR et EN, 404 pour un slug de la mauvaise langue ou du mauvais domaine).

**Fichiers clés :**
- Données : `src/data/formations.ts`, `src/data/formations/` (`langues.ts`, `bureautique.ts`, `analyse.ts`), `src/data/types.ts`, `src/data/slugs.ts`
- Pages : `src/app/[locale]/` (`page.tsx`, `courses/`, `companies/`, `students/`, `placement-test/`, `book/`, `about/`, `contact/`, `faq/`, `legal/`, `privacy/`), `src/app/sitemap.ts`, `src/app/robots.ts`
- Composants : `src/components/shared/` (en-tête de page, carte formation, FAQ, fil d'Ariane, bandeau contact, carte OSM, JSON-LD), `src/components/forms/`
- SEO : `src/lib/seo.ts` ; textes : `messages/*.json`

**Décisions prises :**
- D2.1 à D2.7 validées (voir §10.2).
- Le catalogue se filtre avec un simple formulaire GET (`?domain=&level=&format=&audience=&duration=&q=`) rendu côté serveur : **aucun JavaScript** pour les filtres, et les liens filtrés se partagent. Cette page est donc rendue à la demande ; toutes les autres sont statiques.
- Recherche insensible aux accents (« geographique » trouve QGIS).
- Listes déroulantes **natives** dans les formulaires (plus légères que le Select Radix, meilleures sur mobile).
- Le namespace de traduction `Badges` est renommé `Labels` (libellés partagés : domaines, formats, niveaux, publics…).
- **Poids** inchangé : JavaScript ≈ 211 à 214 Ko en gzip selon la page (≈ 183 Ko en Brotli), HTML 12 à 20 Ko en gzip.
- Aucune donnée structurée d'avis (`Review`) tant que les témoignages sont provisoires.

**Points en suspens :**
- Textes provisoires (À propos, témoignages, pages légales) à remplacer par les textes de l'agence ; RCCM, ID national, NIF et e-mail « [à compléter] ».
- Horaires « à confirmer » ; adresse physique de l'agence (Q7) pour la carte et les données structurées.
- Grille de tarifs (Q4) : les fiches affichent « Sur devis » d'ici là.
- Définir `NEXT_PUBLIC_SITE_URL` sur Vercel dès que le nom de domaine existe, pour des URL canoniques et un sitemap définitifs.
- Après la mise en ligne : déclarer le sitemap dans Google Search Console, créer la fiche Google Business Profile, mesurer Lighthouse sur un vrai Android.
- Sous Windows, lancer `npm test` depuis PowerShell : depuis Git Bash, la lettre du lecteur change de casse (`C:` / `c:`) et Vitest charge deux fois son moteur (erreur « Cannot read properties of undefined (reading 'config') »).

**Ajustements demandés après la Phase 2 (2026-12-23) :**
- `vercel.json` force le préréglage Next.js : le projet Vercel, créé quand le dépôt était vide, était en « Other » et affichait « This page doesn't exist ».
- **Durées retirées de l'affichage** (cartes, fiches, programme, filtre « Durée » du catalogue, question FAQ « Combien d'heures… »). Les heures restent dans `src/data/` pour les devis et la planification des phases suivantes.
- Témoignages : 6 témoignages avec des noms fictifs (ex. « Jean S. »), badge « Exemple provisoire » retiré. La mention « Témoignages illustratifs » a ensuite été retirée à la demande de l'agence (2026-12-23), qui a été informée du risque (avis fictifs présentés sans mention) ; à remplacer par de vrais témoignages dès que possible.
- E-mail public : `teachingdep@gmail.com` (valeur par défaut dans `site-config.ts`, modifiable par `NEXT_PUBLIC_CONTACT_EMAIL`), affiché dans le pied de page, les mentions légales et la politique de confidentialité.
- Page « À propos » réécrite : présentation, mission, ce que nous faisons, comment nous travaillons, publics, valeurs, approche. Mention « provisoire » retirée.
- Mentions légales et confidentialité : bandeau « provisoire » et ligne « RCCM, identification nationale et numéro d'impôt : [à compléter] » retirés.

### Test de niveau en ligne, version autonome (2026-12-23)

Construit en avance sur la Phase 4, à la demande de l'agence (décisions DT.1 à DT.4).

**Fait :**
- **6 tests** : anglais, espagnol, allemand, chinois mandarin, bureautique, analyse de données.
  - Adresses : `/test-de-niveau` (choix du test), puis `/test-de-niveau/anglais`, `/test-de-niveau/chinois`, `/test-de-niveau/bureautique`… et `/en/placement-test/english`, etc.
- **Langues** : profil (adulte, élève du primaire, élève du secondaire), questions groupées par niveau.
  - Banques : 40 questions par langue européenne (10 en A1 et A2, 5 de B1 à C2), 24 en chinois.
  - **Correction automatique** : un niveau est validé avec 60 % de bonnes réponses ; le test s'arrête au premier niveau non validé.
  - Résultat : niveau estimé (dernier niveau validé, ou « Grand débutant »), formation conseillée (niveau suivant, ou plafond atteint), détail par niveau, formule « Soutien pour élèves » pour les élèves.
- **Bureautique / analyse** : choix de la formation, fréquence d'utilisation de l'ordinateur, niveau ressenti, 5 questions pratiques.
  - Score sur 8 → débutant, intermédiaire ou avancé ; pour Excel, le test oriente vers Excel base, intermédiaire ou avancé ; « Initiation à l'ordinateur » conseillée si l'ordinateur est nouveau.
- Coordonnées demandées avant le test (nom et téléphone obligatoires, e-mail facultatif, consentement).
- Réponses gardées sur l'appareil en cas de coupure (reprise automatique), effacées à la fin du test.
- Fin du test : boutons « Envoyer mon résultat sur WhatsApp » (message complet prérempli), « Réserver cette formation » (formation présélectionnée), « Appeler ».
- SEO : métadonnées par test, fil d'Ariane, sitemap (90 adresses).
- **Tests** : 49 au vert, dont 17 sur les banques de questions et la correction. Parcours vérifié dans Chrome (validation, reprise, arrêt anticipé, résultat, message WhatsApp, Excel, chinois en anglais).

**Fichiers clés :** `src/data/placement/` (questions), `src/features/placement-test/` (`scoring.ts`, `placement-quiz.tsx`), `src/app/[locale]/placement-test/`, `tests/unit/placement.test.ts`.

**Points en suspens :**
- **Relecture des questions par un formateur** (surtout l'allemand, l'espagnol et le chinois) avant d'en faire la promotion.
- Les bonnes réponses sont dans le code de la page : acceptable pour un test d'orientation gratuit. En Phase 4, la correction passera sur le serveur et les résultats seront enregistrés (`placement_results`).
- Poids : JavaScript des pages de test ≈ 218 Ko en gzip (+7 Ko).

---

## 10. Questions et décisions en attente

### 10.1 Questions du cadrage initial (avec réponses déjà données)

| N° | Question | État |
|---|---|---|
| Q1 | Identité visuelle | **Décision (consigne) :** cuivre / orange chaud + bleu nuit, fonds clairs, logo texte provisoire. Palette proposée en §5.7, à valider. |
| Q2 | Nom de domaine | **Ouvert.** Nécessaire pour Resend (Phase 3) et la mise en ligne. |
| Q3 | Dépôt git, GitHub privé ou public | **Décision (2026-12-20) :** dépôt dédié dans `ACADEMY`, publié sur GitHub : `Jamesmvuye/KNOWLEDGE-ACADEMY`, branche `main`. |
| Q4 | Prix publics ou sur devis ; unité de vente | **Ouvert.** Sans réponse : montants « à confirmer » et « Tarif sur devis ». |
| Q5 | Taux USD → CDF | **Décision (consigne) :** modifiable par l'admin. Valeur initiale à fournir. |
| Q6 | Rédaction des textes, photos | **Ouvert.** Textes provisoires rédigés par le développeur. |
| Q7 | Adresse physique de l'agence | **Ouvert.** Carte sans repère en attendant. |
| Q8 | Périmètre du soutien scolaire | **Décision (consigne) :** langues et informatique, primaire et secondaire. |
| Q9 | Formulaire de contact | **Décision (consigne) :** oui. |
| Q10 | Témoignages | **Décision (consigne) :** oui, exemples marqués provisoires. |
| Q11 | Mode de connexion | **Décision (consigne) :** e-mail + mot de passe. |
| Q12 | Création de compte | **Décision (consigne) :** inscription libre, sauf formateurs (invitation admin). Inscription libre des entreprises : à confirmer (D3.6). |
| Q13 | Comptes des élèves mineurs | **Décision (consigne) :** le parent crée et gère le profil de l'enfant. Plusieurs tuteurs possibles (table de lien). |
| Q14 | Ce que voit le gestionnaire RH | **Décision (consigne) :** présences et progression par employé. Plusieurs gestionnaires possibles. |
| Q15 | Hébergement commercial (Vercel Hobby) | **Ouvert, à trancher avant la mise en ligne.** Options : Vercel Pro (payant) ou hébergeur gratuit autorisant l'usage commercial. |
| Q16 | Périmètre des tests de niveau | **Décision (consigne) :** langues (QCM) + bureautique et analyse (auto-évaluation et questions pratiques), version élèves. |
| Q17 | Qui fournit les questions | **Ouvert.** Proposition : rédigées par le développeur, relues par un formateur (surtout le chinois). |
| Q18 | Réservation sans compte | **Proposition (D4.2) :** oui. |
| Q19 | Créneaux, horaires d'activité | **Décision partielle :** préférences du client (jours, créneaux) confirmées par l'admin. Horaires d'activité à fournir. |
| Q20 | Outil de visioconférence | **Décision (consigne) :** Google Meet ou Zoom. |
| Q21 | RCCM, ID national, NIF, TVA | **Ouvert.** Nécessaire pour les factures (Phase 5). |
| Q22 | Paiements échelonnés | **Décision (consigne) :** acomptes et échéances par mois ou par bloc de séances. |
| Q23 | Reçus | **Décision (consigne) :** reçu PDF par paiement. |
| Q24 | Paiement mixte USD/CDF, taux appliqué | **Proposition (D5.3) :** taux du jour du paiement, solde en USD. |
| Q25 | Suivi des sommes dues aux formateurs | **Décision (consigne) :** oui (heures effectuées, montants dus et versés). |
| Q26 | Annulation et report | **Décision (consigne) :** règles paramétrables. Valeurs par défaut proposées (D4.7). |
| Q27 | Supports pédagogiques | **Décision (consigne) :** dépôt par le formateur, téléchargement par l'apprenant. |
| Q28 | Budget WhatsApp API / SMS | **Décision (consigne) :** liens `wa.me` ; Cloud API en option si budget. |
| Q29 | Protection des données | **Ouvert.** Politique de confidentialité en Phase 9, relecture par un juriste. |
| Q30 | Niveaux d'administration | **Ouvert (D7.5).** |

### 10.2 Décisions proposées, à valider

| N° | Décision proposée |
|---|---|
| D1.1 | ✅ Validée (2026-12-21) : liens du menu vers des pages pas encore créées → page 404 aux couleurs du site avec WhatsApp. |
| D1.2 | ✅ Validée : Vitest dès la Phase 1, Playwright en Phase 9. |
| D1.3 | ✅ Dépôt créé et poussé sur `github.com/Jamesmvuye/KNOWLEDGE-ACADEMY` (2026-12-20). Reste à valider : une branche par phase, commit en fin de phase. |
| D1.4 | ✅ Validée : police Inter. |
| D2.1 | ✅ Validée (2026-12-23) : formulaires de la Phase 2 → WhatsApp prérempli (enregistrement en base en Phase 3). |
| D2.2 | ✅ Validée : tarifs affichés « Sur devis » tant que la grille n'est pas fournie (`priceFromUsd: null`). |
| D2.3 | ✅ Validée : « Excel avancé » (bureautique) distinct d'« Excel pour l'analyse de données » (TCD, Power Query). |
| D2.4 | ✅ Validée : « Réserver » et « Test de niveau » → WhatsApp et page d'information jusqu'à la Phase 4. |
| D2.5 | ✅ Validée : carte OpenStreetMap chargée au clic. |
| D2.6 | ✅ Validée : horaires « Lundi–samedi, 8 h–18 h (à confirmer) ». |
| D2.7 | ✅ Validée : pages légales provisoires (`/mentions-legales`, `/confidentialite`). |
| DT.1 | ✅ Validée (2026-12-23) : test de niveau autonome construit avant les Phases 3 et 4, corrigé automatiquement dans le navigateur ; résultat envoyé par le visiteur sur WhatsApp, rien n'est enregistré. |
| DT.2 | ✅ Validée : 30 questions pour les adultes (A1 → C2), 20 pour les élèves (primaire A1-A2, secondaire A1-B2), 24 pour le chinois. |
| DT.3 | ✅ Validée : bureautique et analyse de données = auto-évaluation + 5 questions pratiques. |
| DT.4 | ✅ Validée : questions rédigées par le développeur, **à relire par un formateur** avant d'en faire la promotion. |
| D3.1 | Tables ajoutées : `learners`, `levels`, `formulas`, `course_prices`, `class_groups`, etc. Rôle `company` au lieu de « entreprise ». |
| D3.3 | Service d'e-mail Resend (ou Brevo) : compte à créer. |
| D3.4 | Deux projets Supabase (dev, prod), sans Docker. |
| D3.5 | Confirmation de l'e-mail obligatoire à l'inscription. |
| D3.6 | Inscription libre des entreprises, ou création par l'admin. |
| D4.2 | Réservation sans compte. |
| D4.3 | E-mail facultatif au test et à la réservation. |
| D4.4 | Banques de questions rédigées par le développeur, relues par un formateur. |
| D4.5 | Plafonds de niveau pour les élèves : A2 (primaire), B2 (secondaire). |
| D4.6 | Données de prix à fournir : tarifs horaires, frais par commune, paliers de remise, taux. |
| D4.7 | Annulation gratuite jusqu'à 24 h avant ; annulation tardive = séance due ; 2 reports par mois maximum. |
| D4.8 | Liens de visio limités à Google Meet et Zoom. |
| D5.2 | Une facture par réservation ou par devis, avec échéancier. |
| D5.3 | Paiements en CDF convertis au taux du jour, solde en USD. |
| D5.4 | PDF générés à la demande, non stockés. |
| D5.5 | Liens de partage de documents (30 jours, révocables) pour les clients sans compte. |
| D5.6 | Mentions légales et coordonnées de paiement (Mobile Money, banque) à fournir pour les factures. |
| D5.7 | Acompte par défaut : 50 %. |
| D5.8 | Section « Paiements » des espaces clients construite en Phase 5. |
| D6.2 | Reports acceptés par le formateur dans les règles ; sinon, décision de l'admin. |
| D6.3 | Évaluations du formateur privées ; moyenne visible par le formateur à partir de 3 avis. |
| D6.4 | Les annulations tardives du client sont payées au formateur. |
| D6.5 | Employés importés sans compte ; invitation facultative. |
| D6.6 | Supports : 10 Mo maximum par fichier, liens pour les fichiers lourds. |
| D6.7 | Progression = heures réalisées / prévues + présence + dernier niveau évalué. |
| D7.2 | Génération des séances ajoutée à la Phase 4. |
| D7.3 | Double réservation d'un formateur bloquée ; temps de trajet = avertissement. |
| D7.4 | Seuls certains blocs de texte sont modifiables par l'admin. |
| D7.5 | Rôle « secrétariat » en plus de l'admin : oui ou non. |
| D7.6 | Format de l'export comptable : générique ou modèle du comptable. |
| D8.2 | Resend pour tous les e-mails ; nom de domaine requis. |
| D8.3 | Planification par pg_cron. |
| D8.4 | Rappel de la veille à 18 h ; aucun envoi entre 21 h et 6 h. |
| D8.5 | Notifications push (Web Push) : oui ou non. |
| D8.6 | WhatsApp Cloud API préparée mais désactivée. |
| D8.7 | Liste quotidienne « À prévenir manuellement ». |
| D9.1 | Sauvegarde hebdomadaire de la base par GitHub Action. |
| D9.2 | Cloudflare Turnstile seulement si du spam apparaît. |
| D9.3 | `GUIDE_ADMIN.md` rédigé à la fin de la Phase 9, sur les vrais écrans. |

---

## 11. Point d'étape : terminé, reste à faire, évolutions

### 11.1 Terminé

- Cadrage complet des 9 phases : contexte, stack, architecture, conventions, schéma v2, pages par rôle, plans détaillés, risques et décisions à prendre.
- **Phase 1 (2026-12-23)** : projet initialisé, design system, en-tête, pied de page, boutons WhatsApp et appel, FR/EN, page 404, PWA de base. Voir le journal (§9).
- **Phase 2 (2026-12-23)** : site vitrine FR/EN complet (accueil, catalogue de 25 formations, fiches, Entreprises, Élèves, Test de niveau, Réserver, À propos, Contact, FAQ, pages légales), formulaires vers WhatsApp, SEO local. Voir le journal (§9).

### 11.2 Reste à faire

**1. Côté agence : informations à fournir**
- Validation des décisions de §10.2 (ou corrections).
- Grille de tarifs, frais de déplacement par commune, paliers de remise, taux USD → CDF initial.
- Nom de domaine, adresse e-mail publique, liens des réseaux sociaux, horaires.
- RCCM, ID national, NIF, régime de TVA, numéros Mobile Money et coordonnées bancaires à afficher.
- Adresse ou point de repère de l'agence (si les clients peuvent venir payer).
- Textes définitifs, photos (avec accord des personnes), vrais témoignages.
- Relecture des banques de questions par des formateurs.

**2. Côté agence : comptes à créer (gratuits)**
- GitHub, Supabase (2 projets), Resend, Vercel (ou autre hébergeur).
- Google Search Console, Google Business Profile.

**3. Côté développement**
- Construire les Phases 3 à 9 dans l'ordre, chacune validée puis journalisée.

**4. Avant la mise en ligne**
- Choix de l'hébergeur commercial (Q15).
- Relecture juridique des pages légales.
- `GUIDE_ADMIN.md` et formation de l'administrateur.

### 11.3 Idées d'évolution (hors périmètre actuel)

- **WhatsApp automatisé** (Cloud API) pour les rappels et confirmations, une fois le budget validé.
- **Français langue étrangère (FLE)**, en particulier pour les expatriés des entreprises minières (chinois, anglophones). Swahili en option.
- **Extension à d'autres villes** du Katanga (Likasi, Kolwezi) : le modèle `zones` le permet.
- **Mode hors ligne pour les formateurs** : faire l'appel et le compte rendu sans réseau, synchronisés ensuite.
- **Calendrier public de sessions de groupe** inter-entreprises (Excel, Power BI, SPSS) avec places limitées.
- **Exercices de révision** entre les séances (petits quiz par niveau).
- **Rapport mensuel automatique** envoyé aux entreprises (présences, heures, progression).
- **Enquête de satisfaction** en fin de formation (score de recommandation).
- **Codes de parrainage** et remises de fidélité.
- **Ajout à l'agenda** (.ics ou Google Agenda) pour les séances.
- **Blog ou ressources gratuites** (astuces Excel, vocabulaire anglais) pour le SEO local.
- **SMS de secours** via un agrégateur local, si le budget le permet.
