# Charte Graphique — Bastien Festor (v2.0)

> **Positionnement** : Designer & Développeur Web Freelance (Création d'identité visuelle + Développement Web)  
> **Identité** : Bastien Festor — Namur & Hainaut, Belgique  
> **Direction** : Minimalisme éditorial suisse × chaleur Crème & Charbon (inspiré de l'architecture d'`adinaa.me`, avec vrai mode clair/sombre et contraste WCAG AA+).

---

## 1. Plateforme de marque

- **Promesse** : *Une image claire et un site web performant, conçus ensemble par Bastien Festor.*
- **Cible** :
  1. PME, indépendants et artisans locaux (Belgique / France) qui veulent un interlocuteur direct, fiable et accessible.
  2. Recruteurs et agences digitales cherchant un profil hybride capable de designer et coder proprement.
- **Personnalité** : Direct, authentique, humain, rigoureux — on parle en « je », sans façade d'agence artificielle.
- **Règle d'or** : *Le contenu, la clarté et les réalisations priment toujours sur la décoration.*

---

## 2. Logotype, Monogramme & Usages

- **Logotype principal** : `BASTIEN FESTOR.` (ou `Bastien Festor` en barre de navigation, en `DM Sans` Bold 700, chasse `-0.03em`, avec le point final `.` en couleur d'accent ambre ou forêt).
- **Monogramme / Favicon (`1:1`)** : Initiales `BF.` centrées dans un carré arrondi (`border-radius: 22%`), fonds inversés selon thème :
  - Version claire : fond `#161614`, texte `#F7F4EE`, point `#E7B27D`.
  - Version sombre : fond `#F7F4EE`, texte `#161614`, point `#B46924`.
- **Zone de protection** : marge minimale égale à la hauteur de la lettre `B` sur les 4 côtés.
- **Tailles minimales** : `96px` de large en web pour le logotype complet ; `24px` pour le monogramme.
- **Interdictions** : pas de dégradé sur le logotype, pas d'ombre portée floue, pas d'étirement, pas de contour ajouté.

---

## 3. Système de Couleurs (Règle 60 / 30 / 10)

### 3.1 Mode Clair (Par défaut — chaleur éditoriale)

| Rôle | Token CSS | Hex / RGBA | Usage | Contraste sur `--bg-canvas` |
| :--- | :--- | :--- | :--- | :--- |
| **Fond principal (60%)** | `--bg-canvas` | `#F7F4EE` | Fond global crème papier | — |
| **Surface élevée** | `--bg-surface` | `#FFFFFF` | Cartes projets, modales, inputs | — |
| **Surface secondaire** | `--bg-subtle` | `#EFEAE0` | Fond vignettes, hover léger, pills | — |
| **Texte principal (30%)** | `--text-primary` | `#161614` | Titres H1/H3, corps principal | **16.5 : 1** (AAA) |
| **Texte secondaire** | `--text-secondary` | `#54524C` | Descriptions, sous-titres | **7.1 : 1** (AAA) |
| **Texte discret / Titres section** | `--text-muted` | `#78756E` | Grands titres `PROJECTS`, métadonnées | **4.2 : 1** (AA grand) |
| **Bordure subtile** | `--border-subtle` | `rgba(22, 22, 20, 0.10)` | Filets séparateurs, contours cartes | — |
| **Bordure forte** | `--border-strong` | `rgba(22, 22, 20, 0.24)` | Hover cartes, focus inputs | — |

### 3.2 Mode Sombre (`html.dark` — charbon architectural)

| Rôle | Token CSS | Hex / RGBA | Usage | Contraste sur `--bg-canvas` |
| :--- | :--- | :--- | :--- | :--- |
| **Fond principal** | `--bg-canvas` | `#111110` | Fond global noir charbon | — |
| **Surface élevée** | `--bg-surface` | `#1A1A18` | Cartes, modales, inputs | — |
| **Surface secondaire** | `--bg-subtle` | `#242421` | Vignettes, tags neutres | — |
| **Texte principal** | `--text-primary` | `#F4F1EA` | Titres, texte principal | **15.8 : 1** (AAA) |
| **Texte secondaire** | `--text-secondary` | `#B0ADA4` | Descriptions, corps secondaire | **8.4 : 1** (AAA) |
| **Texte discret** | `--text-muted` | `#7A776F` | Grands titres de section, dates | **4.3 : 1** (AA grand) |
| **Bordure subtile** | `--border-subtle` | `rgba(244, 241, 234, 0.10)` | Filets séparateurs | — |
| **Bordure forte** | `--border-strong` | `rgba(244, 241, 234, 0.24)` | Hover, focus | — |

### 3.3 Couleurs d'accent sémantiques (10% max)

| Pôle / État | Mode Clair | Mode Sombre | Fond doux (`--*-soft`) | Usage exclusif |
| :--- | :--- | :--- | :--- | :--- |
| **Créa & Identité** | `#B46924` *(Ambre foncé, 4.6:1)* | `#E7B27D` *(Or doux)* | `#F5E6D3` / `rgba(231,178,125,0.14)` | Badges `[Design]`, tags Créa, liens pôle Créa |
| **Développement Web** | `#2F5E3B` *(Vert forêt, 7.0:1)* | `#8BB896` *(Vert sauge)* | `#E1EDE4` / `rgba(139,184,150,0.14)` | Badges `[Web]`, tags Dev, liens pôle Dev |
| **Disponible** | `#16A34A` | `#22C55E` | — | Point indicateur du badge `DISPONIBLE` |

---

## 4. Système Typographique

- **Police principale (Titres & Corps)** : `DM Sans` (`400`, `500`, `700`) — géométrique, nette, contemporaine.
- **Police technique (Labels, Badges, Code)** : `JetBrains Mono` (`400`, `500`, `600`).

| Niveau | Police & Graisse | Taille fluide | Interligne | Chasse (`letter-spacing`) |
| :--- | :--- | :--- | :--- | :--- |
| **Display Hero (`H1`)** | `DM Sans` 700 | `clamp(2.5rem, 6vw, 5.25rem)` | `0.96` | `-0.035em` (Capitales) |
| **Titre de section (`H2`)** | `DM Sans` 500 | `clamp(2rem, 5vw, 4.25rem)` | `1.00` | `-0.025em` (Capitales, couleur `--text-muted`) |
| **Titre carte (`H3`)** | `DM Sans` 700 | `1.25rem` (`20px`) | `1.20` | `-0.015em` |
| **Accroche / Lead** | `DM Sans` 500 | `clamp(1.125rem, 2vw, 1.45rem)` | `1.45` | `-0.015em` |
| **Corps de texte** | `DM Sans` 400 | `1rem` (`16px`) | `1.65` | `0` (max `65ch`) |
| **Micro / Tags / Dates** | `JetBrains Mono` 500 | `0.75rem` (`12px`) | `1.20` | `+0.08em` (Capitales) |

---

## 5. Grille, Espacements & Géométrie

- **Largeur max du conteneur** : `1152px` (`72rem`), marges latérales `clamp(20px, 4vw, 48px)`.
- **Unité de base** : `8px` (`0.5rem`).
- **Rythme vertical entre sections** : `clamp(80px, 10vw, 136px)`.
- **Rayons (`border-radius`)** :
  - Vignettes et cartes : `14px`
  - Boutons secondaires / Inputs : `8px`
  - Pills (`DISPONIBLE`, filtres, CTA principal) : `9999px`
- **Élévation** : Style plat éditorial — aucune ombre diffuse lourde ; la profondeur se fait par contraste `--bg-canvas` / `--bg-surface` et bordure `1px solid var(--border-subtle)`.

---

## 6. Direction Visuelle des Projets (Mockups)

1. **Ratios fixes** :
   - Projet phare (pleine largeur) : `16 / 9` (`max-height: 540px`)
   - Grille 2 colonnes : `16 / 10`
2. **Présentation** :
   - Sites web : capture d'écran propre dans un cadre neutre `--bg-subtle` avec léger padding ou plein cadre sans texte parasite.
   - Identité visuelle / Print : brandboard, carte de visite ou mockup papier sur fond neutre `--bg-subtle`.
3. **Structure d'une étude de cas (Modale / Fiche)** :
   - Visuel grand format en haut + Tag pôle (`[Web]` ou `[Design]`)
   - Résumé 3 temps : **Contexte / Besoin** → **Direction Créa & Technique** → **Résultat / Lien live**
   - Stack technique en pills `JetBrains Mono` + Bouton action (`Visiter le site ↗` / `Voir le code`).

---

## 7. Composants UI & Motion

- **Navigation fixe** : hauteur `64px`, fond transparent en haut puis `backdrop-filter: blur(12px)` au scroll avec filet `1px`. Contient uniquement : Logotype à gauche, 4–5 ancres/liens au centre, bouton thème Clair/Sombre à droite.
- **Courbe d'animation standard** : `cubic-bezier(0.22, 1, 0.36, 1)` (décélération douce, jamais élastique).
- **Durées** : `180ms` (couleurs/bordures), `360ms` (zoom vignette / apparition section).
- **Accessibilité** : focus visible `2px solid var(--text-primary)` avec `outline-offset: 3px`, fermeture modale via `Échap`, respect strict de `@media (prefers-reduced-motion: reduce)`.
