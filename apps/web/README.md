# Web UI (SvelteKit)

Минимальный UI для RC-car. Сейчас страница `+page.svelte` опрашивает геймпад и прокидывает ось в локальные Svelte stores:
- `steeringInput` (`-1..1`) → `steeringAngle` (±30°) → `steeringPcaStep` (12-bit PCA9685 расчёт).
- Рендерится только отладочный вывод (ось/угол/шаг).

## Jazz
- Клиент Jazz пока не подключён. Следующий шаг — заменить локальные Svelte stores на Jazz-документ/bridge и синхронизировать состояние.
- Синхрон по умолчанию идёт на `PUBLIC_JAZZ_SYNC_SERVER` (`ws://localhost:4200`), значение можно переопределить в `.env`.

## Команды
- Dev: `pnpm dev` (через корневой скрипт `pnpm dev:web`).
- Сборка: `pnpm build`.
- Проверки: `pnpm check`, `pnpm lint`.

## Клиентские ограничения
- SSR отключён в root layout — работа с `navigator`/gamepad допустима только на клиенте.
- Старайтесь держать ввод с контроллера в диапазоне `-1..1`, deadzone задаётся в компоненте.
