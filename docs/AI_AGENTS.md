# RC Car Monorepo — AI Agent Briefing

## Mission & Scope
- RC car control skeleton: SvelteKit web UI and Bun/TypeScript worker for Raspberry Pi.
- Shared pieces live in `packages/shared`; hardware/PWM logic is deliberately absent.
- Keep the workspace buildable, document behaviors, avoid hardware assumptions, and prefer incremental changes.

## Project Map (current state)
- `apps/web`: SvelteKit (Vite). Gamepad polling feeds local Svelte stores for steering (input → angle → PCA step). Jazz is not wired into the UI yet; SSR is disabled at the root layout.
- `apps/rpi`: Bun worker calling `jazz-tools/worker` with no options; env usage, connection logging, and graceful shutdown are TODO.
- `packages/shared`: `CarSharedState` shape and `loadJazzEnv` helper (defaults to `ws://localhost:4200`).
- `scripts`: Systemd unit and setup helpers for Raspberry Pi deployments.

## Setup & Commands
- Package manager: `pnpm` (workspace root). Runtime: `bun`.
- Install: `pnpm install`.
- Dev: `pnpm dev:web`, `pnpm dev:rpi`.
- Prod-ish: `pnpm build:web`; `pnpm start:rpi`.
- Lint/check: `pnpm -r lint`; web app: `pnpm --filter web check`.

## Environment Contracts
- Web: `PUBLIC_JAZZ_SYNC_SERVER` (default `ws://localhost:4200`).
- RPi worker: `JAZZ_SYNC_SERVER`, `JAZZ_ACCOUNT_ID`, `JAZZ_ACCOUNT_SECRET` (defaults exist, but the worker currently ignores them and passes no options to `startWorker`).
- `loadJazzEnv` provides defaults and should be reused when wiring Jazz into the worker.

## Data & Control
- Steering pipeline (web): joystick `-1..1` → steering angle (±30°) → PCA9685 step (12-bit, 50 Hz assumptions).
- Shared state shape: `{ throttle: number; steer: number; mode: "stop" | "manual" | "auto" }`.
- Jazz worker skeleton: subscribes to connection changes and error handling are TODO; no business logic implemented.

## Sync Server (self-hosted)
- Default endpoint: `ws://localhost:4200`.
- Start locally: `npx jazz-run sync` (Node.js ≥ 20).
- Options: `--host/-h`, `--port/-p`, `--in-memory`, `--db` (SQLite path, default `sync-db/storage.db`). Can sit behind a TLS WebSocket proxy.

## Guardrails for AI Changes
- No secrets or hardware-specific constants beyond the existing servo bounds.
- Preserve workspace setup; prefer `workspace:*` ranges for local packages.
- Keep browser-only APIs client-side; SSR remains disabled at root layout.
- Scripts must stay idempotent and Pi-friendly (avoid sudo additions and heavy deps).
- Add comments only where logic is non-obvious; keep docs in sync across README and this briefing.
