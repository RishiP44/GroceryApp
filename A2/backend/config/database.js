import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import { FALLBACK_DB_DIR } from "./appConfig.js";

let memoryMongoServer;

export async function resolveMongoUri() {
    if (process.env.MONGO_URI) {
        return process.env.MONGO_URI;
    }

    memoryMongoServer = await MongoMemoryServer.create({
        instance: {
            dbName: "groceryapp",
            dbPath: FALLBACK_DB_DIR,
            storageEngine: "wiredTiger"
        }
    });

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
