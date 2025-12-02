<script lang="ts">
	import { steeringAngle, steeringInput, steeringPcaStep } from '$lib/features/dir-control';

	let gamepadIndex: number | null = null;

	// DEADZONE на джойстике (в процентах)
	const DEADZONE = 0.12;

	function applyDeadzone(v: number) {
		return Math.abs(v) < DEADZONE ? 0 : v;
	}

	// ----------------------------
	// Инициализация gamepad
	// ----------------------------
	function onGamepadConnect(e: GamepadEvent) {
		if (gamepadIndex === null) {
			gamepadIndex = e.gamepad.index;
		}
	}
	function onGamepadDisconnect(e: GamepadEvent) {
		if (gamepadIndex === e.gamepad.index) {
			gamepadIndex = null;
		}
	}

	// ----------------------------
	// Основной polling-loop
	// ----------------------------
	$effect(() => {
		let running = true;

		function loop() {
			if (!running) return;

			const gp = navigator.getGamepads()[gamepadIndex ?? -1];
			if (gp) {
				const yRaw = gp.axes[3] ?? 0;
				const y = applyDeadzone(yRaw);

				$steeringInput = -y; // вверх = +1
			}

			requestAnimationFrame(loop);
		}

		loop();

		return () => {
			running = false;
		};
	});
</script>

<svelte:window ongamepadconnected={onGamepadConnect} ongamepaddisconnected={onGamepadDisconnect} />

<!-- Debug info -->
<div>
	<p>Joystick X: {$steeringInput.toFixed(2)}</p>
	<p>Angle: {$steeringAngle.toFixed(2)}°</p>
	<p>PCA Step: {$steeringPcaStep}</p>
</div>
