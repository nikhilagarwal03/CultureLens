 <div align="center">

<img src="https://culturelensai.vercel.app/logo_2.png" alt="CultureLens" width="88" />

# CultureLens

**The internet speaks many languages. Culture is another story.**

An experiment in making the internet a little less confusing.

CultureLens helps you understand memes, slang, traditions, and cultural references from around the world — explained through the lens of your own culture.

[Live App](https://culturelensai.vercel.app) · [Launch Video](docs/media/launch-video.mp4) · [Read the Story](https://medium.com/@agarwalnikhil909/the-internet-is-global-but-culture-isnt-building-culturelens-016daef78f68)

</div>

---

## The idea

<<<<<<< HEAD
- [Overview](#overview)
- [How It Works](#how-it-works)
- [Launch Video & Screenshots](#launch-video--screenshots)
- [Features](#features)
- [Engineering Highlights](#engineering-highlights)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Testing & Quality](#testing--quality)
- [Benchmark Highlights](#benchmark-highlights)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
=======
Ever come across a meme, slang, or reference on the internet that everyone seems to understand except you?
>>>>>>> 2c6195e07fe7ae5a8c515fb112fc7e85817dff65

You can translate the words. You can even look up their definitions. But that doesn't necessarily mean you'll understand the joke, the reference, or why it matters to people.

That's the gap CultureLens tries to solve.

Instead of simply explaining what something means, it explores where it comes from, why people relate to it, and how it compares to something familiar in your own culture.

For example:

**What is the Super Bowl?**

An explanation for someone from India might compare it to the IPL Final, combined with the scale of a national festival.

Not just a translation. A little cultural context.

## See it in action

The quickest way to understand CultureLens is to try it yourself.

https://github.com/user-attachments/assets/768a3d53-bf34-46f7-abc8-747f993a37aa

[Try CultureLens →](https://culturelensai.vercel.app)

## What it does

- **Cultural interpretation** — Understand references, memes, slang, traditions, and trending topics.
- **Local analogies** — Relates unfamiliar cultural concepts to things you already know.
- **Interactive globe** — Choose your cultural background through a world map.
- **Trending references** — Discover what people are searching for.
- **Shareable cards** — Turn explanations into shareable links.
- **Multiple languages** — Localize explanations using Lingo.dev.
- **Guest experience** — Get started without creating an account.

## How it works

I wanted the output to feel more like a cultural breakdown than another generic AI response.

Every query goes through a pipeline:

```text
        Your Question
              |
              v
    Reference & Context Detection
              |
              v
      Culture-aware Prompt
              |
              v
       OpenRouter (LLM)
              |
              v
       Lingo.dev Localization
              |
              v
       Structured Response
              |
              v
         Cached Result
```

The final explanation is organized into five layers:

| Layer | What it explains |
|---|---|
| Reference | What are we actually talking about? |
| Origin Culture | Where did it come from? |
| Cultural Impact | Why does it matter? |
| Local Analogy | What is something similar in your culture? |
| Context | What else should you know? |

## A little about what's under the hood

CultureLens is built as a single full-stack Next.js application. The frontend and backend live in the same codebase, with API routes handling the server-side logic.

A few implementation decisions worth mentioning:

- **Caching:** Upstash Redis helps avoid repeated LLM calls for previously processed queries, reducing unnecessary latency and API usage.
- **Structured API layer:** Shared validation, error handling, and response utilities keep API routes consistent.
- **Server/client separation:** Database operations and API keys stay within server-side code.
- **Testing:** Jest and Testing Library for unit tests, with Playwright for end-to-end flows.
- **Performance:** Lighthouse CI and autocannon are used for performance checks and API load testing.
- **Configuration:** Startup checks help identify missing environment variables instead of letting configuration issues fail silently later.

## Built with

| Area | Tools |
|---|---|
<<<<<<< HEAD
| ![CultureLens — Country Switcher](docs/media/poster.jpg) | ![CultureLens — Share Card](docs/media/screen-share.jpg) |

## Features

| Feature | Description |
|---|---|
| **Cultural Analogy Engine** | Converts a cultural reference into a structured, relatable explanation grounded in the user's own culture |
| **Interactive Globe Onboarding** | Culture/country selection through a D3-geo + TopoJSON world map |
| **Trending References** | Surfaces recently searched cultural references |
| **Shareable Cultural Cards** | Every result can be turned into a permalinked, social-ready card at `/cards/[slug]` |
| **Multi-Language Output** | Explanations localized in real time via Lingo.dev |
| **Guest Mode** | No account required — name + country is enough to personalize results |
| **Usage Metrics** | Lightweight visitor-count and metrics endpoints for product analytics |

## Engineering Highlights

Notes for anyone reviewing this as a technical artifact rather than a product:

- **Caching strategy** — An in-memory `globalThis` LRU-style cache (`lib/server/ai/cache.ts`) caches normalized explanations for 1 hour to skip repeat LLM calls, while Upstash Redis powers atomic visitor counting (`/api/visitor-count`).
- **Structured, validated API layer** — every route handler goes through a shared validation/error/response layer (`lib/server/api`) instead of ad hoc `try/catch` blocks per route.
- **Separation of client and server concerns** — despite being a single Next.js app, browser-side logic (`lib/client`) and server-only logic (`lib/server`) are cleanly separated, keeping API keys and DB access out of the client bundle.
- **Automated testing at two levels** — unit tests (Jest + Testing Library) for logic and components, and Playwright E2E specs covering the real user flow (dashboard search, mobile responsiveness).
- **Performance budget enforced in CI** — Lighthouse CI runs against the built app, and `autocannon` is used for load testing the API routes.
- **Config-aware startup** — the app detects missing environment configuration at boot (`getPhase1ConfigStatus`) rather than failing silently at request time.

## Tech Stack

CultureLens is a single full-stack **Next.js 16** application (App Router) — there is no separate backend service; API routes and server logic live in the same codebase as the UI.

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript) |
| Styling / Motion | Tailwind CSS 4, Framer Motion |
| Map Visualization | D3-geo, TopoJSON, world-atlas |
| AI / LLM | OpenRouter |
=======
| Framework | Next.js 16, TypeScript |
| Styling | Tailwind CSS 4 |
| Animations | Framer Motion |
| Maps | D3-geo, TopoJSON, world-atlas |
| AI | OpenRouter |
>>>>>>> 2c6195e07fe7ae5a8c515fb112fc7e85817dff65
| Localization | Lingo.dev SDK |
| Database | MongoDB, Mongoose |
| Caching | Upstash Redis |
| Testing | Jest, Testing Library, Playwright |
| Deployment | Vercel, GitHub Actions |

## Project structure

```text
CultureLens/
└── client/
    ├── app/
    │   ├── api/              # API routes
    │   ├── app/              # Main experience
    │   ├── cards/[slug]/     # Shareable cards
    │   └── onboarding/       # Guest onboarding
    ├── components/           # UI components
    ├── lib/
    │   ├── client/           # Browser-side utilities
    │   └── server/
    │       ├── ai/           # AI pipeline and prompts
    │       ├── api/          # Validation and responses
    │       ├── db/           # Database services
    │       └── localization/ # Lingo.dev integration
    ├── e2e/                  # Playwright tests
    └── scripts/              # Utility scripts
```

## Running it locally

Want to explore the code or run your own instance?

You'll need Node.js, a MongoDB connection, and API credentials for the services listed below.

**1. Clone the repository**

```bash
git clone https://github.com/nikhilagarwal03/CultureLens.git
cd CultureLens/client
npm install
```

**2. Configure environment variables**

Create a `.env.local` file inside the `client` directory.

```env
# Database
MONGODB_URI=your_mongodb_connection_string
MONGODB_DB_NAME=culturelens

# AI
OPENROUTER_API_KEY=your_openrouter_api_key

# Localization
LINGO_API_KEY=your_lingo_api_key
LINGO_ENGINE_ID=your_lingo_engine_id

# Caching
UPSTASH_REDIS_REST_URL=your_upstash_redis_rest_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_rest_token

# App configuration
NEXT_PUBLIC_APP_NAME=CultureLens
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
NEXT_PUBLIC_DEFAULT_USER_LANGUAGE=en
```

Make sure your MongoDB cluster is accessible and your credentials are configured correctly.

**3. Start the development server**

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## Testing

A few commands for exploring the project's testing and development utilities:

```bash
npm run test
npm run test:coverage
npm run test:e2e
npm run lint
npm run perf:frontend
npm run perf:load
npm run db:init
npm run lingo:check
```

<<<<<<< HEAD
## Benchmark Highlights

Evaluated on a **40-reference labelled dataset** (internet slang, global events, regional expressions, ambiguous terms, and paraphrased repeats) using live OpenRouter `:free` routing and `2.2s` rate-limit pacing ([full report](docs/benchmark-results.md)):

| Metric | Measured Result |
|---|---|
| **Reference Detection** | **100.0%** candidate match (`40/40`) · **95.0%** kind match (`38/40`) |
| **Output Reliability** | **97.5%** valid 5-field JSON (`39/40`) · **1** graceful fallback on upstream hang |
| **Non-LLM Request Share** | **22.5%** (`8/8` paraphrased repeats served from cache + `1` fallback) |
| **Latency (`P50` / `P95`)** | **0.1 ms / 0.6 ms** (cache hit) · **21.1 s / 82.2 s** (cold `:free` LLM) |
| **Token Usage** | **1,893** avg tokens/call (`58,672` total across 31 live calls · `$0.00` on `:free`) |

> **Key takeaways from the run:** Adding an `AbortController` fetch timeout to `openrouter.ts`, scoping country analogy anchors by domain (`slang` vs. `sports`), and backing `cache.ts` with Upstash Redis will cut tail latency and improve analogy diversity in production.

## Deployment
=======
## What's next?
>>>>>>> 2c6195e07fe7ae5a8c515fb112fc7e85817dff65

There are a few directions I'd like to explore:

- A browser extension for explaining references while browsing.
- A mobile version of CultureLens.
- A cultural knowledge graph to connect related references.
- A personalized cultural discovery feed.
- AI-powered trend analytics.

## A note from the builder

CultureLens started with a simple observation: the internet has made content global, but understanding it still depends heavily on where you come from.

I built this project during the Lingo.dev Hackathon, exploring how AI and localization could work together to make cultural context more accessible.

It was also a good opportunity to experiment with building a complete product — from the user experience and AI workflow to APIs, caching, and deployment.

It's still a work in progress, but that's part of the fun.

---

<div align="center">

**Made by [Nikhil Agarwal](https://github.com/nikhilagarwal03)**

[GitHub](https://github.com/nikhilagarwal03) · [Portfolio](https://nikhilagarwalportfolio.vercel.app) · [Medium](https://medium.com/@agarwalnikhil909/the-internet-is-global-but-culture-isnt-building-culturelens-016daef78f68)

</div>
