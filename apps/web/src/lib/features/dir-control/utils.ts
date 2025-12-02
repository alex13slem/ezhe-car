import {
	FRAME_US,
	PCA_STEPS,
	SERVO_MAX_US,
	SERVO_MIN_US,
	STEERING_MAX_ANGLE,
	STEERING_MIN_ANGLE
} from './consts';

function angleToPulseUs(angle: number) {
	const ratio = (angle - STEERING_MIN_ANGLE) / (STEERING_MAX_ANGLE - STEERING_MIN_ANGLE);

	return SERVO_MIN_US + ratio * (SERVO_MAX_US - SERVO_MIN_US);
}

export function pulseUsToPcaStep(us: number) {
	return Math.round((us / FRAME_US) * PCA_STEPS);
}

export function angleToPcaStep(angle: number) {
	const us = angleToPulseUs(angle);
	return pulseUsToPcaStep(us);
}
