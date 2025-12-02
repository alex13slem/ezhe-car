# RC Car Monorepo

Монорепозиторий-шаблон для RC-car: SvelteKit UI и Bun worker под Raspberry Pi. Jazz используется для синхронизации, но бизнес-логика, GPIO/PWM и связь UI↔Jazz пока не реализованы.

## Стек и структура
- pnpm workspaces, Bun runtime.
- `apps/web`: SvelteKit UI. Сейчас есть локальные Svelte stores для джойстика/руля (input → угол → PCA шаг); Jazz в UI не подключён.
- `apps/rpi`: Bun-воркер, стартующий `jazz-tools/worker` без параметров; graceful shutdown и логирование помечены TODO.
- `packages/shared`: общие типы (`CarSharedState`) и env-хелперы.
- `scripts`: systemd unit и helper-скрипты для Raspberry Pi.

## Требования
- Bun (https://bun.sh)
- pnpm через Corepack: `corepack enable && corepack prepare pnpm@9 --activate`
- Node.js ≥ 20 для Jazz sync-сервера (`jazz-run`).

## Установка
```bash
pnpm install
```

## Переменные окружения
- Web (`apps/web`): `PUBLIC_JAZZ_SYNC_SERVER` (по умолчанию `ws://localhost:4200`).
- RPi (`apps/rpi`): `JAZZ_SYNC_SERVER` (по умолчанию `ws://localhost:4200`), `JAZZ_ACCOUNT_ID`, `JAZZ_ACCOUNT_SECRET`. Подключение к Jazz в воркере пока не использует эти переменные — нужно внедрить.

## Запуск
- Dev: `pnpm dev:web`, `pnpm dev:rpi`.
- Прод-режим (без сборки воркера): `pnpm build:web`; затем `pnpm start:rpi`.
- Линт/проверки: `pnpm -r lint`, `pnpm --filter web check`.

## Self-hosted Jazz sync server
- Старт по умолчанию: `npx jazz-run sync` (использует `ws://localhost:4200`).
- Опции CLI:
  - `--host`, `-h`: хост (по умолчанию `127.0.0.1`).
  - `--port`, `-p`: порт (по умолчанию `4200`).
  - `--in-memory`: без персистенса (только sync).
  - `--db`: путь к SQLite-файлу (по умолчанию `sync-db/storage.db`).
- Можно проксировать WebSocket через reverse-proxy с TLS и использовать его endpoint.

## Raspberry Pi скрипты
- `scripts/install-rpi.sh`: ставит Bun, pnpm и зависимости на Pi.
- `scripts/enable-service.sh [path]`: устанавливает/включает systemd unit `scripts/rpi.service` (path=корень репо по умолчанию).
- `scripts/rpi.service`: запускает `pnpm --filter rpi start` от пользователя `pi`, с env для Jazz (порт 4200 по умолчанию).

## Состояние кода
- UI: локальные Svelte stores для руля; Jazz ещё не подключён; UI только выводит debug-инфо.
- Jazz: sync-server по умолчанию `ws://localhost:4200`; в RPi воркере параметры не передаются — требуется внедрить env-хелпер.
- Worker: нет graceful shutdown и логирования; подписка на connection callbacks оставлена TODO.

## Документация
- Дополнительное описание для агентов: `docs/AI_AGENTS.md`.
