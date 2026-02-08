# The Reflexive Brain

> An AI-Powered Cognitive Extension for High-Speed Capture & Execution

---

## 1. Requirement Goal (Non-Technical)

The goal is to eliminate the **"thinking tax"** associated with organization.

Most productivity systems fail because they require too much manual effort to maintain. This project aims to create a **frictionless loop** where a user can speak a random thought into their Apple Watch and have it automatically processed into a useful format.

### The system must:

- **Capture instantly** — No opening apps, no typing. Just speak.
- **Understand intent** — Automatically distinguish between a task to do, an idea to save, or a problem (blocker) to solve.
- **Organize itself** — Tag and link related thoughts without manual folder management.
- **Drive action** — Proactively remind the user of high-priority tasks on their wrist.
- **Provide "Perfect Recall"** — Allow the user to ask their notes questions and get contextual answers.

---

## 2. Proposed Solution

A distributed **"Second Brain"** system using a high-speed WatchOS entry point, a Generative AI refinery, and a dual-database storage architecture.

| Component | Codename | Description |
|-----------|----------|-------------|
| **The Entry** | The "Ear" | An Apple Watch interface (via Shortcuts or Native App) that captures audio and sends it to a cloud "Refinery." |
| **The Refinery** | The "Pre-frontal Cortex" | A Next.js backend that uses OpenAI Whisper for transcription and GPT-4o to parse the text into a structured JSON schema. |
| **The Vault** | The "Memory" | **Supabase (SQL):** Manages the immediate "Action" layer (To-Dos, Reminders, User Auth). **Neo4j (Graph):** Manages the "Context" layer (Linking people, projects, and ideas together). |
| **The Dashboard** | The "Interface" | A clean, minimalist React web application to review organized notes and visualize the knowledge graph. |

---

## 3. Execution Roadmap

### Phase 1: The "Text-to-Task" MVP

*Build the pipeline from Watch to Database.*

1. **Shortcut Setup** — Create an Apple Shortcut: Dictate Text → URL POST to Backend.
2. **API Route** — Set up a Next.js `/api/triage` endpoint.
3. **Basic Prompting** — Send text to GPT-4o with instructions to return JSON `{ task, priority, category }`.
4. **Supabase Integration** — Save the JSON output into a `tasks` table.
5. **Simple FE** — Build a React page that fetches and displays these tasks with checkboxes.

### Phase 2: The "Audio & Semantic" Upgrade

*Improve the quality of capture and search.*

1. **Audio Capture** — Update the Shortcut to record audio and send the `.m4a` file to the backend.
2. **Transcription** — Implement OpenAI Whisper on the backend to transcribe the audio.
3. **Semantic Search** — Enable `pgvector` in Supabase to allow "meaning-based" searching (e.g., searching for "finance" finds notes about "budgeting").

### Phase 3: The "Action & Watch" Loop

*Make the system proactive.*

1. **Push Notifications** — Set up a worker that sends a "Top Task" notification to the Watch every morning.
2. **Reminders Sync** — Integrate the Apple Reminders API so tasks appear in the native iOS ecosystem.
3. **Watch Face** — Add a complication to the Apple Watch face that displays the most urgent "Blocker" or "Task."

### Phase 4: The "Graph Brain" (Neo4j)

*Connect the dots automatically.*

1. **Graph Schema** — Set up Neo4j nodes: `Note`, `Task`, `Entity` (Person/Project/Place).
2. **Entity Extraction** — Update the AI prompt to extract entities (e.g., "Meeting with Sarah about Project Phoenix").
3. **Linking** — Automatically create edges (relationships) in Neo4j between these entities.
4. **Visualizer** — Integrate `react-force-graph` in the FE to see the "web" of your thoughts.

---

## 4. Technical Stack Summary

| Layer | Technology |
|-------|------------|
| **Frontend** | React, Next.js, Tailwind CSS |
| **Backend** | Next.js API Routes (Node.js) |
| **AI Processing** | OpenAI Whisper (Voice), GPT-4o (Logic) |
| **Databases** | Supabase (Relational), Neo4j (Graph) |
| **Entry Point** | Apple Watch (Shortcuts / SwiftUI) |
