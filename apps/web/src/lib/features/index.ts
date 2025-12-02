export type Feature = (typeof ALL_FEATURES)[number];

// TODO: Вынести в бд (пока? обновлять пересборкой)
export const ALL_FEATURES = ['wheel_direction_control'] as const;
const ENABLED_FEATURES: Feature[] = ['wheel_direction_control'] as const;

export const features = ALL_FEATURES.filter((feature) => ENABLED_FEATURES.includes(feature));
