import "dotenv/config";

export const applicationConfig = {
  environment: process.env.NODE_ENV,
  application: {
    port: Number(process.env.APPLICATION_PORT),
  },
  database: {
    host: process.env.DATABASE_HOST,
    port: Number(process.env.DATABASE_PORT),
    username: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
  },
  auth: {
    jwtSecret: process.env.JWT_SECRET,
    jwtAccessExpired: process.env.JWT_ACCESS_EXPIRED,
    jwtRefreshExpired: process.env.JWT_REFRESH_EXPIRED,
  },
};
