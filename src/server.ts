import { app } from "./app";
import { envConfig } from "./config/envConfig";
import { prisma } from "./lib/prisma";

const PORT = envConfig.PORT || 5000;

async function Server() {
  try {
    await prisma.$connect();
    console.log("Database connected successfully");

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log("Failed to start the server", error);

    process.exit(1);
  }
}

Server();
