import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import { FALLBACK_DB_DIR } from "./appConfig.js";

let memoryMongoServer;

async function createFallbackMongoServer() {
    try {
        return await MongoMemoryServer.create({
            instance: {
                dbName: "groceryapp",
                dbPath: FALLBACK_DB_DIR,
                storageEngine: "wiredTiger"
            }
        });
    } catch (error) {
        console.warn("Persistent Mongo fallback failed. Retrying with in-memory storage.", error?.message || error);
        return MongoMemoryServer.create({
            instance: {
                dbName: "groceryapp"
            }
        });
    }
}

export async function resolveMongoUri() {
    if (process.env.MONGO_URI) {
        return process.env.MONGO_URI;
    }

    memoryMongoServer = await createFallbackMongoServer();

    return memoryMongoServer.getUri();
}

export async function connectDatabase() {
    const mongoUri = await resolveMongoUri();
    await mongoose.connect(mongoUri);
    return mongoUri;
}

export async function disconnectDatabase() {
    if (memoryMongoServer) {
        await memoryMongoServer.stop();
    }
    await mongoose.disconnect();
}
