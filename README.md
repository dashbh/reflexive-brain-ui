# The Reflexive Brain

> An AI-Powered Cognitive Extension for High-Speed Capture & Execution

Speak your thoughts into your Apple Watch. AI processes and auto-organizes them into tasks, ideas, and blockers.

## Current Status: Phase 1 — UI Dashboard

A dark-mode dashboard with mock data, featuring:
- Text input simulating voice capture
- Three category sections: Tasks, Ideas, Blockers
- Priority badges (high/medium/low) with color coding
- Checkbox completion with strikethrough + fade
- Stats bar with pending counts
- Responsive layout (mobile + desktop)

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React, Next.js 16, Tailwind CSS v4 |
| **Backend** | Next.js API Routes (Node.js) — *Phase 2* |
| **AI Processing** | OpenAI Whisper (Voice), GPT-4o (Logic) — *Phase 2* |
| **Databases** | Supabase (Relational + pgvector), Neo4j (Graph) — *Phase 2+* |
| **Entry Point** | Apple Watch (Shortcuts / SwiftUI) — *Phase 2+* |

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the dashboard.

## Project Structure

```
src/
├── app/              # Next.js App Router (layout, page, globals)
├── components/
│   ├── dashboard/    # Header, ThoughtInput, ThoughtCard, CategorySection, StatsBar
│   └── ui/           # Badge, Checkbox, EmptyState
├── data/             # Mock thoughts data
├── hooks/            # useThoughts state management
├── lib/              # Utility functions
└── types/            # TypeScript interfaces
```

## Roadmap

See [PROJECT.md](./PROJECT.md) for the full execution roadmap covering all 4 phases.
