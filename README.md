# Ésque Trilogy

**An independent digital platform dedicated to photography, architecture, and editorial publishing.**

Ésque Trilogy brings together three interconnected collections: **Photogénésque**, **Architectésque**, and **Bibliothésque**. The platform explores places, visual culture, architectural heritage, and storytelling through original photography, curated architectural articles, and digital publications.

Built with React, TypeScript, and AWS serverless technologies, Ésque Trilogy combines a minimalist editorial interface with a scalable, cloud-based content architecture.

**Website:** [esque.se](https://esque.se)

---

## The Concept

Ésque Trilogy is conceived as a digital trilogy in which photography, architecture, and publishing complement one another.

Each collection has its own identity while contributing to a shared visual and editorial experience.

The platform focuses on timeless design, geographical exploration, architectural history, visual documentation, and accessible digital storytelling.

## The Three Collections

### 1. Photogénésque — Photography Archive

Photogénésque is an international photographic archive documenting cities, landscapes, architecture, and everyday environments.

The collection is organized geographically, allowing visitors to explore photographs by country and region.

**Features include:**

- Country and regional photography collections
- Dynamic geographical filters
- Image galleries with responsive masonry layouts
- Fullscreen photographic lightbox
- Transparent background blur and gallery navigation
- Keyboard navigation and image counters
- Sorting and image searching
- Incremental image loading
- Cloud-hosted photography through Amazon S3

The photography archive is designed to grow as new destinations and collections are added.

### 2. Architectésque — Architecture & Places

Architectésque is an editorial architecture collection examining the relationship between buildings, history, materials, culture, and geographical identity.

Articles explore architectural traditions, historic settlements, urban landscapes, and significant built environments across different countries.

**Features include:**

- Architecture articles organized by city and location
- Historical and architectural background
- Architectural styles, periods, and materials
- Geographical coordinates for featured locations
- Photography and editorial image layouts
- Architectural observations and quotations
- Video and multimedia sections
- Architecture Magazine integration
- Dynamic article delivery through AWS
- Searchable article metadata

Articles are stored as structured JSON documents in Amazon S3 and delivered through a serverless API.

This approach allows editorial content to be updated independently of the React application.

### 3. Bibliothésque — Digital Publications

Bibliothésque is the publishing component of Ésque Trilogy.

It provides a space for digital editions, publications, and editorial collections that bring together photography, architecture, research, and visual storytelling.

The collection is intended to extend the website beyond individual images and articles into more comprehensive editorial experiences.

**Key concepts include:**

- Digital editorial collections
- Publication discovery
- Searchable edition content
- Integration with the wider Ésque Trilogy experience
- A consistent visual language across publications

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, TSX |
| Build tooling | Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| Icons | Lucide React |
| Cloud platform | Amazon Web Services |
| Object storage | Amazon S3 |
| Backend | AWS Lambda, Node.js |
| API | Amazon API Gateway HTTP API |
| Hosting and deployment | Netlify |
| Content format | JSON |
| Version control | Git and GitHub |

## System Architecture

Ésque Trilogy follows a serverless architecture that separates the frontend interface from its cloud-hosted content and backend services.

```text
                  VISITOR
                     |
                     v
                esque.se
                     |
                     v
             NETLIFY HOSTING
                     |
                     v
           REACT + TYPESCRIPT
                     |
          +----------+----------+
          |                     |
          v                     v
   AWS API GATEWAY       AWS LAMBDA URL
          |                     |
          v                     v
      AWS LAMBDA             AWS LAMBDA
          |                     |
          +----------+----------+
                     |
                     v
                 AMAZON S3
                     |
          +----------+----------+
          |                     |
          v                     v
   Architecture JSON       Photography
       Articles              Images
```

### Serverless Content Management

Architecture articles are maintained as JSON files in Amazon S3.

AWS Lambda retrieves and processes the requested content, while API Gateway exposes endpoints for the React frontend.

This architecture provides several advantages:

- Separation of presentation and content
- Independent editorial updates
- Reduced reliance on hardcoded frontend data
- Scalable storage for images and articles
- Reusable API endpoints
- A foundation for future editorial features

## API Overview

The project uses AWS API Gateway and Lambda-based endpoints for retrieving content.

| Endpoint | Purpose |
|---|---|
| `GET /photogenesque/countries` | Retrieve available photography countries and geographical information |
| `GET /architectesque/cities` | Retrieve architecture locations |
| `GET /architectesque/images` | Retrieve architecture gallery images |
| `GET /architectesque/articles` | Retrieve architecture article summaries |
| `GET /architectesque/article?slug=...` | Retrieve an individual architecture article |

Additional photography gallery functionality is provided through an AWS Lambda Function URL.

The application uses environment variables to configure its backend endpoints.

## Global Search

Ésque Trilogy includes a unified search interface that connects the three collections.

Visitors can search across:

- Photogénésque
- Architectésque
- Bibliothésque

The search interface includes category filtering, asynchronous content retrieval, result aggregation, duplicate removal, and responsive interaction.

A modal overlay provides a focused search experience while preserving the visual context of the website through a blurred background.

## Design Philosophy

The visual identity of Ésque Trilogy is inspired by independent editorial publications, photography portfolios, architectural journals, and contemporary digital archives.

The interface emphasizes:

- Minimalist editorial composition
- Refined typography
- Neutral and warm background tones
- Spacious layouts
- Photography-led storytelling
- Subtle transitions and interactions
- Responsive design
- Restrained use of color and decorative elements

The objective is to create an environment where imagery and written content remain the central focus.

## Project Structure

A simplified overview of the frontend organization:

```text
src/
├── api/
│   ├── api-architectesque.ts
│   ├── api-photogenesque.ts
│   ├── api-edition.ts
│   └── api-search.ts
│
├── components/
│   ├── filters/
│   └── navigations/
│       └── navbarUI/
│           └── SearchOverlay.tsx
│
├── pages/
│   ├── Photogenesque.tsx
│   ├── PhotogenesqueCountry.tsx
│   ├── Architectesque.tsx
│   ├── ArchitectDetail.tsx
│   └── archdetail/
│
├── ts/
│   └── architectTypes.ts
│
├── layout/
│   └── Layout.tsx
│
└── index.css

scripts/
└── generate-ai-content.mjs
```

The complete repository may contain additional components, assets, routes, and supporting files.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git
- Access to the required backend services for live content

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd <repository-directory>
```

Install dependencies:

```bash
npm install
```

### Environment Configuration

Create a `.env.local` file in the project root.

```env
VITE_GALLERY_API_URL=your-gallery-lambda-url
VITE_PHOTOGENESE_COUNTRIES_API_URL=your-api-gateway-url
```

The first variable connects the gallery functionality to its Lambda Function URL.

The second connects the application to API Gateway for geographical and architecture content.

### Run Locally

```bash
npm run dev
```

Open the local development URL displayed by Vite.

### Production Build

```bash
npm run build
```

The compiled frontend is generated in the `dist/` directory.

## Content Management

### Architecture Articles

Architectésque articles are stored in Amazon S3 using the following structure:

```text
architectesque/
└── articles/
    ├── alberobello-trulli.json
    ├── cinque-terre.json
    ├── lycia-aegean.json
    └── ...
```

Each article contains structured metadata and editorial sections.

Example:

```json
{
  "slug": "alberobello-trulli",
  "title": "Alberobello Trulli",
  "city": "alberobello",
  "location": "Alberobello, Puglia, Italy",
  "year": "2026",
  "hero": "https://example.com/image.jpg",
  "sections": [
    {
      "type": "quote",
      "text": "Architecture reflects the relationship between place and tradition."
    },
    {
      "type": "arch-magazine",
      "archUrl": ""
    }
  ]
}
```

Article content can be updated in S3 without rebuilding the frontend, provided the existing API and data schema remain compatible.

### Architecture Magazine

The architecture article system supports links to external or cloud-hosted PDF publications.

The `archUrl` field controls whether the **Read the magazine** button is displayed.

A valid URL makes the publication accessible from its corresponding architecture article. An empty value hides the button until a publication is available.

### Photography Archive

Photographic assets are stored in S3 using geographical folder structures.

The backend retrieves image metadata and supports region-based gallery navigation, pagination, and incremental loading.

## Deployment

The frontend is deployed through Netlify and served through the project's public domain.

Production environment variables are configured separately in the Netlify project settings.

AWS provides the backend infrastructure and cloud content storage.

The separation between frontend deployment and cloud-hosted editorial content allows the website to evolve without requiring a frontend deployment for every content update.

## Future Development

Ésque Trilogy is an evolving project with opportunities for further development, including:

- Expanded international photography archives
- Additional architecture articles and locations
- Dedicated Architecture Magazine PDF editions
- More digital publications in Bibliothésque
- Improved geographical exploration
- Enhanced content discovery and search
- Additional editorial and multimedia experiences
- Continued improvements to accessibility, performance, and search engine visibility

## Project Status

**Active development**

The core frontend, photography archive, serverless architecture content delivery, and unified search functionality have been implemented.

New articles, photography collections, and publications will be added progressively.

---

## Website

**Ésque Trilogy**

[https://esque.se](https://esque.se)

*Photography · Architecture · Publishing*

---

© Ésque Trilogy. All rights reserved.

Photography, written content, visual assets, and editorial publications are not automatically licensed for reuse simply because the source code is publicly accessible.



















---
# Ésque Trilogy

**En oberoende digital plattform för fotografi, arkitektur och redaktionell publicering.**

Ésque Trilogy förenar tre sammanhängande samlingar: **Photogénésque**, **Architectésque** och **Bibliothésque**. Plattformen utforskar platser, visuell kultur, arkitektoniskt kulturarv och berättande genom fotografi, arkitekturartiklar och digitala publikationer.

Ésque Trilogy är utvecklad med React, TypeScript och serverless-teknik från AWS. Plattformen kombinerar ett minimalistiskt redaktionellt gränssnitt med en skalbar, molnbaserad innehållsarkitektur.

**Webbplats:** [esque.se](https://esque.se)

---

## Projektets idé

Ésque Trilogy är utformad som en digital trilogi där fotografi, arkitektur och publicering kompletterar varandra.

Varje samling har sin egen identitet men bidrar samtidigt till en gemensam visuell och redaktionell upplevelse.

Plattformen fokuserar på tidlös design, geografisk utforskning, arkitekturhistoria, visuell dokumentation och tillgängligt digitalt berättande.

## De tre samlingarna

### 1. Photogénésque – Fotografiskt arkiv

Photogénésque är ett internationellt fotografiskt arkiv som dokumenterar städer, landskap, arkitektur och vardagsmiljöer.

Samlingen är geografiskt organiserad och gör det möjligt för besökare att utforska fotografier efter land och region.

**Funktioner:**

- Fotografiska samlingar organiserade efter land och region
- Dynamiska geografiska filter
- Responsiva bildgallerier med masonry-layout
- Bildvisning i helskärm (lightbox)
- Transparent bakgrund med blur-effekt
- Navigering mellan fotografier
- Tangentbordsnavigering och bildräknare
- Sortering och sökning bland bilder
- Automatisk inläsning av ytterligare bilder
- Molnlagring av fotografier i Amazon S3

Fotografiarkivet är utformat för att kunna växa när nya resmål och samlingar läggs till.

### 2. Architectésque – Arkitektur och platser

Architectésque är en redaktionell arkitektursamling som undersöker förhållandet mellan byggnader, historia, material, kultur och geografisk identitet.

Artiklarna behandlar arkitektoniska traditioner, historiska bosättningar, stadsmiljöer och betydelsefulla byggda miljöer i olika länder.

**Funktioner:**

- Arkitekturartiklar organiserade efter stad och plats
- Historisk och arkitektonisk bakgrund
- Arkitekturstilar, tidsperioder och byggnadsmaterial
- Geografiska koordinater för utvalda platser
- Fotografier och redaktionella bildlayouter
- Arkitektoniska observationer och citat
- Video- och multimediasektioner
- Integration med Architecture Magazine
- Dynamisk hämtning av artiklar via AWS
- Sökbar artikelmetadata

Artiklarna lagras som strukturerade JSON-dokument i Amazon S3 och levereras genom ett serverless-API.

Detta gör att redaktionellt innehåll kan uppdateras oberoende av React-applikationen.

### 3. Bibliothésque – Digitala publikationer

Bibliothésque är publiceringsdelen av Ésque Trilogy.

Den erbjuder en plats för digitala utgåvor, publikationer och redaktionella samlingar som förenar fotografi, arkitektur, forskning och visuellt berättande.

Samlingen är avsedd att utveckla webbplatsen från enskilda fotografier och artiklar till mer omfattande redaktionella upplevelser.

**Centrala funktioner och idéer:**

- Digitala redaktionella samlingar
- Upptäckt och utforskning av publikationer
- Sökbart publikationsinnehåll
- Integration med övriga Ésque Trilogy
- Ett sammanhängande visuellt uttryck mellan publikationerna

---

## Teknikstack

| Område | Teknik |
|---|---|
| Frontend | React, TypeScript, TSX |
| Byggverktyg | Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| Ikoner | Lucide React |
| Molnplattform | Amazon Web Services |
| Objektlagring | Amazon S3 |
| Backend | AWS Lambda, Node.js |
| API | Amazon API Gateway HTTP API |
| Hosting och distribution | Netlify |
| Innehållsformat | JSON |
| Versionshantering | Git och GitHub |

## Systemarkitektur

Ésque Trilogy använder en serverless-arkitektur där frontendgränssnittet är separerat från molnlagrat innehåll och backendtjänster.

```text
                  BESÖKARE
                     |
                     v
                esque.se
                     |
                     v
               NETLIFY
                     |
                     v
           REACT + TYPESCRIPT
                     |
          +----------+----------+
          |                     |
          v                     v
   AWS API GATEWAY       AWS LAMBDA URL
          |                     |
          v                     v
      AWS LAMBDA             AWS LAMBDA
          |                     |
          +----------+----------+
                     |
                     v
                 AMAZON S3
                     |
          +----------+----------+
          |                     |
          v                     v
    Arkitekturartiklar      Fotografier
          JSON                Bilder
```

### Serverless-baserad innehållshantering

Arkitekturartiklarna lagras som JSON-filer i Amazon S3.

AWS Lambda hämtar och bearbetar det efterfrågade innehållet, medan API Gateway tillhandahåller API-endpoints som React-applikationen använder.

**Arkitekturens fördelar:**

- Separation mellan presentation och innehåll
- Oberoende uppdatering av redaktionellt material
- Mindre beroende av hårdkodad frontenddata
- Skalbar lagring av fotografier och artiklar
- Återanvändbara API-endpoints
- En grund för framtida redaktionella funktioner

## API-översikt

Projektet använder AWS API Gateway och Lambda-baserade endpoints för att hämta innehåll.

| Endpoint | Funktion |
|---|---|
| `GET /photogenesque/countries` | Hämtar tillgängliga fotoländer och geografisk information |
| `GET /architectesque/cities` | Hämtar arkitekturplatser |
| `GET /architectesque/images` | Hämtar bilder till arkitekturgalleriet |
| `GET /architectesque/articles` | Hämtar sammanfattningar av arkitekturartiklar |
| `GET /architectesque/article?slug=...` | Hämtar en enskild arkitekturartikel |

Ytterligare funktioner för fotografiska gallerier tillhandahålls genom en AWS Lambda Function URL.

Applikationen använder miljövariabler för att konfigurera sina backendanslutningar.

## Global sökfunktion

Ésque Trilogy har ett gemensamt sökgränssnitt som kopplar samman de tre samlingarna.

Besökaren kan söka inom:

- Photogénésque
- Architectésque
- Bibliothésque

Sökfunktionen omfattar kategorifiltrering, asynkron hämtning av innehåll, sammanställning av sökresultat, borttagning av dubbletter och responsiv interaktion.

Ett sökfönster med suddig bakgrund ger en fokuserad sökupplevelse samtidigt som webbplatsens visuella sammanhang bevaras.

## Designfilosofi

Ésque Trilogys visuella identitet hämtar inspiration från oberoende redaktionella publikationer, fotografiportföljer, arkitekturtidskrifter och moderna digitala arkiv.

Gränssnittet betonar:

- Minimalistisk redaktionell komposition
- Genomarbetad typografi
- Neutrala och varma bakgrundstoner
- Luftiga layouter
- Fotografibaserat berättande
- Diskreta övergångar och interaktioner
- Responsiv design
- Återhållsam användning av färger och dekorativa element

Målet är att skapa en miljö där bilder och skrivet innehåll står i centrum.

## Projektstruktur

En förenklad översikt över frontendprojektets organisation:

```text
src/
├── api/
│   ├── api-architectesque.ts
│   ├── api-photogenesque.ts
│   ├── api-edition.ts
│   └── api-search.ts
│
├── components/
│   ├── filters/
│   └── navigations/
│       └── navbarUI/
│           └── SearchOverlay.tsx
│
├── pages/
│   ├── Photogenesque.tsx
│   ├── PhotogenesqueCountry.tsx
│   ├── Architectesque.tsx
│   ├── ArchitectDetail.tsx
│   └── archdetail/
│
├── ts/
│   └── architectTypes.ts
│
├── layout/
│   └── Layout.tsx
│
└── index.css

scripts/
└── generate-ai-content.mjs
```

Det fullständiga projektet kan innehålla ytterligare komponenter, resurser, routes och stödfiler.

## Kom igång

### Förutsättningar

- Node.js
- npm
- Git
- Tillgång till relevanta backendtjänster för att hämta innehåll

### Installation

Klona projektet:

```bash
git clone <repository-url>
cd <repository-directory>
```

Installera beroenden:

```bash
npm install
```

### Konfigurera miljövariabler

Skapa filen `.env.local` i projektets rotmapp.

```env
VITE_GALLERY_API_URL=your-gallery-lambda-url
VITE_PHOTOGENESE_COUNTRIES_API_URL=your-api-gateway-url
```

Den första variabeln ansluter gallerifunktionerna till en AWS Lambda Function URL.

Den andra ansluter applikationen till API Gateway för geografiskt innehåll och arkitekturartiklar.

### Starta utvecklingsservern

```bash
npm run dev
```

Öppna den lokala adress som visas av Vite.

### Skapa en produktionsversion

```bash
npm run build
```

Den färdigbyggda frontendapplikationen genereras i mappen `dist/`.

## Innehållshantering

### Arkitekturartiklar

Architectésque-artiklarna lagras i Amazon S3 enligt följande struktur:

```text
architectesque/
└── articles/
    ├── alberobello-trulli.json
    ├── cinque-terre.json
    ├── lycia-aegean.json
    └── ...
```

Varje artikel innehåller strukturerad metadata och redaktionella sektioner.

Exempel:

```json
{
  "slug": "alberobello-trulli",
  "title": "Alberobello Trulli",
  "city": "alberobello",
  "location": "Alberobello, Puglia, Italy",
  "year": "2026",
  "hero": "https://example.com/image.jpg",
  "sections": [
    {
      "type": "quote",
      "text": "Architecture reflects the relationship between place and tradition."
    },
    {
      "type": "arch-magazine",
      "archUrl": ""
    }
  ]
}
```

Artikelinnehållet kan uppdateras direkt i S3 utan att frontendapplikationen behöver byggas om, förutsatt att befintligt API och dataschema fortfarande är kompatibla.

### Architecture Magazine

Systemet för arkitekturartiklar stöder länkar till externa eller molnlagrade PDF-publikationer.

Fältet `archUrl` avgör om knappen **Read the magazine** visas.

En giltig URL gör publikationen tillgänglig från den tillhörande arkitekturartikeln. Ett tomt värde döljer knappen tills en publikation finns tillgänglig.

### Fotografiskt arkiv

Fotografierna lagras i Amazon S3 med en geografiskt organiserad mappstruktur.

Backendtjänsterna hämtar bildmetadata och stöder regionbaserad gallerinavigering, paginering och stegvis inläsning av bilder.

## Publicering och distribution

Frontendapplikationen distribueras via Netlify och är tillgänglig genom projektets publika domän.

Miljövariabler för produktionsmiljön konfigureras separat i Netlify.

AWS tillhandahåller backendinfrastruktur och molnbaserad innehållslagring.

Separationen mellan frontend och molnlagrat redaktionellt innehåll gör att webbplatsen kan utvecklas utan att en ny frontenddistribution krävs vid varje innehållsuppdatering.

## Framtida utveckling

Ésque Trilogy är ett växande projekt med möjligheter till fortsatt utveckling, bland annat:

- Utökade internationella fotografiska arkiv
- Fler arkitekturartiklar och geografiska platser
- Dedikerade PDF-utgåvor av Architecture Magazine
- Fler digitala publikationer i Bibliothésque
- Förbättrad geografisk utforskning
- Utökade funktioner för sökning och innehållsupptäckt
- Ytterligare redaktionella och multimediala upplevelser
- Fortsatta förbättringar av tillgänglighet, prestanda och sökmotoroptimering

## Projektstatus

**Aktiv utveckling**

Den grundläggande frontendapplikationen, fotografiarkivet, serverless-baserad leverans av arkitekturinnehåll och den gemensamma sökfunktionen har implementerats.

Nya artiklar, fotografiska samlingar och publikationer kommer att läggas till successivt.

---

## Webbplats

**Ésque Trilogy**

[https://esque.se](https://esque.se)

*Fotografi · Arkitektur · Publicering*

---

© Ésque Trilogy. Alla rättigheter förbehållna.

Fotografier, texter, visuellt material och redaktionella publikationer omfattas inte automatiskt av någon fri återanvändningslicens enbart för att projektets källkod är offentligt tillgänglig.
