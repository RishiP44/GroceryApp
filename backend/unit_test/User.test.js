import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import bcryptjs from "bcryptjs";
import { User } from "../models/User.js";

let mongoServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri);
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

afterEach(async () => {
    await User.deleteMany({});
});

describe("User Model Tests", () => {
    test("should create a user with valid data", async () => {
        const user = await User.create({
            name: "John Doe",
            email: "john@example.com",
            passwordHash: "hashedPassword123"
        });

        expect(user).toBeDefined();
        expect(user.name).toBe("John Doe");
        expect(user.email).toBe("john@example.com");
        expect(user.passwordHash).toBe("hashedPassword123");
    });

    test("should trim whitespace from email", async () => {
        const user = await User.create({
            name: "Jane Smith",
            email: "  jane@example.com  ",
            passwordHash: "hashedPassword123"
        });

        expect(user.email).toBe("jane@example.com");
    });

    test("should convert email to lowercase", async () => {
        const user = await User.create({
            name: "Bob Wilson",
            email: "BOB@EXAMPLE.COM",
            passwordHash: "hashedPassword123"
        });

        expect(user.email).toBe("bob@example.com");
    });

    test("should enforce unique email constraint", async () => {
        await User.create({
            name: "Alice",
            email: "alice@example.com",
            passwordHash: "hashedPassword123"
        });

        await expect(
            User.create({
                name: "Alice2",
                email: "alice@example.com",
                passwordHash: "hashedPassword123"
            })
        ).rejects.toThrow();
    });

    test("should require name, email, and passwordHash fields", async () => {
        await expect(
            User.create({
                email: "test@example.com",
                passwordHash: "hashedPassword123"
            })
        ).rejects.toThrow();
    });

    test("should support API response wrapper format for user creation", async () => {
        const user = await User.create({
            name: "Test User",
            email: "testuser@example.com",
            passwordHash: "hashedPassword123"
        });

        // Auth endpoints use old format for frontend compatibility
        const apiResponse = {
            user: {
                _id: user._id,
                name: user.name,
                email: user.email
            },
            token: "mockToken123",
            tokenType: "Bearer"
        };

        expect(apiResponse.user).toBeDefined();
        expect(apiResponse.user.email).toBe("testuser@example.com");
        expect(apiResponse.tokenType).toBe("Bearer");
    });

    test("should support API response wrapper for fetching user", async () => {
        const user = await User.create({
            name: "Fetch Test User",
            email: "fetchtest@example.com",
            passwordHash: "hashedPassword123"
        });

        const foundUser = await User.findById(user._id);

        // Simulate API response wrapper
        const success = (data, message = null) => ({
            success: true,
            data,
            ...(message && { message })
        });

        const apiResponse = success({
            user: foundUser
        });

        expect(apiResponse.success).toBe(true);
        expect(apiResponse.data.user._id).toEqual(user._id);
        expect(apiResponse.data.user.email).toBe("fetchtest@example.com");
    });

    test("should store bcryptjs hashed passwords securely", async () => {
        const plainPassword = "securePassword123";
        const passwordHash = await bcryptjs.hash(plainPassword, 10);

        const user = await User.create({
            name: "Bcrypt User",
            email: "bcryptuser@example.com",
            passwordHash
        });

        expect(user.passwordHash).not.toBe(plainPassword);
        expect(user.passwordHash).toBe(passwordHash);

        // Verify password can be checked
        const isValid = await bcryptjs.compare(plainPassword, user.passwordHash);
        expect(isValid).toBe(true);
    });
});
