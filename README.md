# Kimmo Näveri — Portfolio & CV

[![Deploy to GitHub Pages](https://github.com/herraKoo/portfolio-aistudio/actions/workflows/deploy-github-pages.yml/badge.svg)](https://github.com/herraKoo/portfolio-aistudio/actions/workflows/deploy-github-pages.yml)

🌐 **Live:** [https://portfolio.naveri.fi](https://portfolio.naveri.fi)

[🇫🇮 Suomeksi](#suomeksi) · [🇬🇧 In English](#in-english)

---

## Suomeksi

Henkilökohtainen portfolio- ja CV-verkkosivusto (**Kimmo Näveri**), jossa esitellään ICT-infrastruktuuriin, kyberturvallisuuteen, tietohallinnon projekteihin sekä uusien teknologioiden käyttöönottoon ja henkilöstökoulutukseen liittyvää työkokemusta, koulutusta, sertifikaatteja ja referenssejä.

### Ominaisuudet
- **Kaksikielinen käyttöliittymä (FI / EN):** Saumaton kielen vaihto yläpalkista koko sivuston sisällölle.
- **Vaalea ja tumma teema:** Järjestelmäasetuksen tunnistus sekä käyttäjän valinnan tallennus (`localStorage`), toteutettuna ilman välkkymistä sivun latautuessa.
- **Interaktiivinen CV & tulostusnäkymä:** Työkokemukset (mukaan lukien dynaamisesti laskettu nykyisen työsuhteen kesto), osaamisalueet, harrastukset sekä tulostukseen optimoitu PDF/tuloste-ulkoasu.
- **Koulutus ja sertifikaatit:** Tutkinnot ja sertifikaatit sekä interaktiivinen esikatselu- ja lähdelinkkinäkymä.
- **Suodatettava projektigalleria:** Projektien selaaminen kategorioittain sekä yksityiskohtainen projektinäkymä.
- **Responsiivinen ja sulava:** Mobiiliystävällinen rakenne ja kevyet siirtymäanimaatiot (`motion`).

### Teknologiapino
- **Käyttöliittymä:** React 19 + TypeScript
- **Rakennustyökalu:** Vite 6
- **Tyylittely:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animaatiot & ikonit:** Motion, Lucide React
- **Julkaisu:** GitHub Actions → GitHub Pages (`portfolio.naveri.fi`)

### Paikallinen kehitys

Vaatimukset: **Node.js 20+** (suositus Node 22 LTS).

```bash
# 1. Kloonaa repositorio
git clone https://github.com/herraKoo/portfolio-aistudio.git
cd portfolio-aistudio

# 2. Asenna riippuvuudet
npm ci

# 3. Käynnistä kehityspalvelin (http://localhost:3000)
npm run dev
```

Muut hyödylliset komennot:
- `npm run lint` — ajaa TypeScript-tyyppitarkistuksen (`tsc --noEmit`)
- `npm run build` — tuottaa tuotantoversion `dist/`-kansioon
- `npm run preview` — esikatselee rakennettua tuotantoversiota paikallisesti

### Julkaisu
Jokainen push `main`-haaraan käynnistää `.github/workflows/deploy-github-pages.yml` -työnkulun, joka tarkistaa riippuvuudet, rakentaa staattisen tuotantopaketin (`dist/` + `public/CNAME`) ja julkaisee sivuston automaattisesti GitHub Pagesiin osoitteeseen [portfolio.naveri.fi](https://portfolio.naveri.fi).

---

## In English

Personal portfolio and CV web application for **Kimmo Näveri**, showcasing experience, education, certifications, and projects in ICT infrastructure, cybersecurity, IT management projects, technology adoption, and staff training.

### Features
- **Bilingual UI (FI / EN):** Instant language switching across all sections and metadata.
- **Light & Dark Theme:** Automatic system-preference detection with persistent user toggle and flash-free initial load.
- **Interactive CV & Print View:** Work history with dynamically calculated current-role duration, categorized technical skills, and print-ready layout styling.
- **Education & Certifications:** Degrees and professional certificates with detailed preview modals and verification links.
- **Filterable Project Gallery:** Category-based filtering and detailed project case views.
- **Responsive Design:** Mobile-first layout with smooth transitions powered by `motion`.

### Tech Stack
- **Frontend:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations & Icons:** Motion, Lucide React
- **Hosting & CI/CD:** GitHub Actions → GitHub Pages (`portfolio.naveri.fi`)

### Local Development

Prerequisites: **Node.js 20+** (Node 22 LTS recommended).

```bash
# 1. Clone the repository
git clone https://github.com/herraKoo/portfolio-aistudio.git
cd portfolio-aistudio

# 2. Install dependencies
npm ci

# 3. Start the development server (http://localhost:3000)
npm run dev
```

Available scripts:
- `npm run lint` — runs TypeScript type checking (`tsc --noEmit`)
- `npm run build` — creates a production build in `dist/`
- `npm run preview` — previews the production build locally

### Deployment
Pushing to `main` automatically triggers `.github/workflows/deploy-github-pages.yml`, which builds the production bundle (`dist/` including `public/CNAME`) and deploys it to GitHub Pages at [portfolio.naveri.fi](https://portfolio.naveri.fi).
