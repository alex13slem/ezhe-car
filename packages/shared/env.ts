export type EnvGetter = (key: string, fallback?: string) => string;

export const getEnv: EnvGetter = (key, fallback = "") => {
  const value = Bun.env?.[key];
  return value === undefined ? fallback : value;
};

export interface JazzEnv {
  syncServer: string;
  accountSecret?: string;
  accountId?: string;
}

export const loadJazzEnv = (get: EnvGetter = getEnv): JazzEnv => ({
  syncServer: get("JAZZ_SYNC_SERVER", "ws://localhost:4200"),
  accountSecret: get("JAZZ_ACCOUNT_SECRET") || undefined,
  accountId: get("JAZZ_ACCOUNT_ID") || undefined
});
