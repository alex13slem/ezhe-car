import { STEERING_MAX_ANGLE } from './consts';

export function joystickToAngle(x: number) {
	if (x < -1) x = -1;
	if (x > 1) x = 1;
	return x * STEERING_MAX_ANGLE; // симметрия
}
