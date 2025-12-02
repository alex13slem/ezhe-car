import { derived, writable } from 'svelte/store';
import { joystickToAngle } from './joystick-to-angle.util';
import { angleToPcaStep } from './utils';

// TODO: store перенести в Jazz

// храним текущее значение джойстика (ось X)
export const steeringInput = writable(0); // -1..1

// угол, выводимый из джойстика
export const steeringAngle = derived(steeringInput, ($x) => joystickToAngle($x));

// PCA9685 шаги
export const steeringPcaStep = derived(steeringAngle, ($angle) => angleToPcaStep($angle));
