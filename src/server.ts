import { createServer } from "node:http";
import app from "./app.js";
import { prisma } from "./config/prisma.js";

const port = process.env.PORT || 5000;

const server = createServer(app);

async function startserver() {
    try {
        await prisma.$connect();
        console.log("PostgreSQL connected successfully");

        server.listen(port, () => {
            console.log(`WorkSphere server running on port ${port}`);
        });
    }
    catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startserver();

