export interface CarSharedState {
  throttle: number;
  steer: number;
  mode: "stop" | "manual" | "auto";
}

export const defaultCarSharedState: CarSharedState = {
  throttle: 0,
  steer: 0,
  mode: "stop"
};
