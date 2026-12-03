# VAYORA — Travel & Experiences

> **Go further. Feel more.**  
> An independent travel platform concept designed & developed by [FortPixel](https://fortpixel.com/).  
> Production domain: https://vayora.fortpixel.com/

## Overview

VAYORA is a complete, static-exportable travel and tourism platform built with Next.js App Router, TypeScript, Tailwind CSS, Zustand, and Lucide icons. It demonstrates destination discovery, multi-category travel search, curated tour packages, fictional accommodation concepts, illustrative flight search, an interactive Trip Planner with integer-cent budget calculations, and a 5-step Booking Preview.

## Technology Stack

- **Framework:** Next.js 15 (App Router, `output: "export"`)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **State & Persistence:** Zustand (`localStorage` persistence for Saved Trips & Trip Planner)
- **Icons:** Lucide React
- **Hosting:** Cloudflare Workers Static Assets (`./out` via `wrangler.jsonc`)

## Local Development

```bash
npm install
npm run dev
```

## Build & Static Export

```bash
npm run typecheck
npm run build
```

The static site is exported to `./out`, ready for Cloudflare Workers Static Assets deployment.

## Image Assets

All photographic assets are configured to load from `public/images/...` (see [docs/image-prompts.md](docs/image-prompts.md) for the complete Google Flow AI prompt manifest).

## Concept-Project Disclosure

VAYORA is a self-initiated portfolio concept by FortPixel. All prices, flight schedules, hotel concepts, and booking previews are illustrative demonstrations. No real reservations or payments are processed.
