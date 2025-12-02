#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

SERVICE_NAME="rpi.service"
UNIT_PATH="/etc/systemd/system/${SERVICE_NAME}"
WORKDIR="${1:-$ROOT_DIR}"

echo "[systemd] Installing service from $WORKDIR"
sudo mkdir -p "$(dirname "$UNIT_PATH")"

sed "s|@WORKDIR@|${WORKDIR}|g" "$SCRIPT_DIR/rpi.service" | sudo tee "$UNIT_PATH" >/dev/null

sudo systemctl daemon-reload
sudo systemctl enable "$SERVICE_NAME"
sudo systemctl restart "$SERVICE_NAME"

echo "[systemd] Service enabled: $SERVICE_NAME"
