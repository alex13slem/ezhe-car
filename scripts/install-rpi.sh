#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo "[setup] Ensuring Bun is installed..."
if ! command -v bun >/dev/null 2>&1; then
  curl -fsSL https://bun.sh/install | bash
  export PATH="$HOME/.bun/bin:$PATH"
fi

echo "[setup] Ensuring pnpm is available..."
if ! command -v pnpm >/dev/null 2>&1; then
  corepack enable
  corepack prepare pnpm@9 --activate
fi

echo "[setup] Installing workspace dependencies..."
cd "$ROOT_DIR"
pnpm install

echo "[setup] Installing Bun dependencies for RPi app..."
pnpm --filter rpi install

echo "[setup] Done. Start the worker with: pnpm --filter rpi start"
