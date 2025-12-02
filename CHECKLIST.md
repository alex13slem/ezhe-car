# RC Car Monorepo Checklist

## Готово
- [x] Workspace на pnpm + Bun, базовые скрипты (`dev:web`, `dev:rpi`, `build:web`, `start:rpi`).
- [x] Общие типы и env-хелпер (`CarSharedState`, `loadJazzEnv` с `ws://localhost:4200` по умолчанию).
- [x] UI: локальные Svelte stores для руля (gamepad → угол → PCA шаг) с SSR off.
- [x] Self-hosted Jazz sync server описан (`npx jazz-run sync`, порт 4200) и systemd unit для RPi.

## В работе / TODO
- [ ] Подключить Jazz в вебе вместо локальных Svelte stores (общий документ/bridge на `CarSharedState`).
- [ ] Пробросить env в RPi worker (`JAZZ_SYNC_SERVER`, `JAZZ_ACCOUNT_ID`, `JAZZ_ACCOUNT_SECRET`) и передать их в `startWorker`.
- [ ] Добавить обработку соединения/ошибок в RPi worker (callbacks, retry policy, логи).
- [ ] Реализовать graceful shutdown воркера (перехват сигналов, `shutdownWorker`).
- [ ] Завести осмысленное логирование (cron).
- [ ] Расширить UI помимо отладочной панели (режимы, throttle, telemetry once Jazz подключён). - нужна камера наклинте (условно дев. комп и стриминг из камеры устройства на на дев. сервер (в дальнейшем и то и другое будет на rpi))
