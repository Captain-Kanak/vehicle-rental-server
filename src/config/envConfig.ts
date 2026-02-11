import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

export const envConfig = {
  DATABASE_URL: process.env.DATABASE_URL,
  PORT: process.env.PORT,
};
