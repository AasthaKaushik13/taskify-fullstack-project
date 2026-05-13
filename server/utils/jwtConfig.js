const DEFAULT_DEV_JWT_SECRET = "dev-only-taskify-jwt-secret-change-in-production";

const getJwtSecret = () =>
  process.env.JWT_SECRET || DEFAULT_DEV_JWT_SECRET;

export { getJwtSecret };
