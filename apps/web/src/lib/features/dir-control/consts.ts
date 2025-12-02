// pca9685.ts
export const PCA_STEPS = 4096; // 12-bit
export const PWM_FREQ = 50; // Гц, классика для серв
export const FRAME_US = 1_000_000 / PWM_FREQ; // 20 000 µs

// Servo pulse boundaries (нормальные значения для большинства сервоприводов)
export const SERVO_MIN_US = 1000; // 1.0 ms
export const SERVO_MAX_US = 2000; // 2.0 ms
export const SERVO_CENTER_US = 1500; // 1.5 ms

// Steering angle boundaries (по твоим словам)
export const STEERING_MIN_ANGLE = -30; // влево
export const STEERING_MAX_ANGLE = 30; // вправо
export const STEERING_CENTER_ANGLE = 0;

// Joystick interpretation (твой паттерн)
export const JOYSTICK_MAX = 1; // нормализуем вход
export const JOYSTICK_MIN = -1;
