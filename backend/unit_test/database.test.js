import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import bcryptjs from "bcryptjs";
import { User } from "../models/User.js";
import { Task } from "../models/Task.js";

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
    await Task.deleteMany({});
});

describe("Database Integration Tests", () => {
    test("should create user with hashed password", async () => {
        const plainPassword = "password123";
        const passwordHash = await bcryptjs.hash(plainPassword, 10);

        const user = await User.create({
            name: "Integration Test User",
            email: "integration@example.com",
            passwordHash: passwordHash
        });

        expect(user).toBeDefined();
        expect(user.passwordHash).not.toBe(plainPassword);
        expect(await bcryptjs.compare(plainPassword, user.passwordHash)).toBe(true);
    });

    test("should find user by email", async () => {
        const testEmail = "findme@example.com";
        await User.create({
            name: "Find Me User",
            email: testEmail,
            passwordHash: "hashedPassword123"
        });

        const foundUser = await User.findOne({ email: testEmail });

        expect(foundUser).toBeDefined();
        expect(foundUser.email).toBe(testEmail);
        expect(foundUser.name).toBe("Find Me User");
    });

    test("should associate tasks with user and retrieve them", async () => {
        const user = await User.create({
            name: "Shopping User",
            email: "shopping@example.com",
            passwordHash: "hashedPassword123"
        });

        await Task.create({
            ownerUserId: user._id,
            name: "Milk",
            quantity: 2,
            category: "Dairy"
        });

        await Task.create({
            ownerUserId: user._id,
            name: "Bread",
            quantity: 1,
            category: "Bakery"
        });

        const userTasks = await Task.find({ ownerUserId: user._id });

        expect(userTasks).toHaveLength(2);
        expect(userTasks[0].name).toMatch(/Milk|Bread/);
        expect(userTasks[1].name).toMatch(/Milk|Bread/);
    });

    test("should update task purchased status", async () => {
        const user = await User.create({
            name: "Update User",
            email: "update@example.com",
            passwordHash: "hashedPassword123"
        });

        const task = await Task.create({
            ownerUserId: user._id,
            name: "Eggs",
            quantity: 12,
            category: "Dairy",
            purchased: false
        });

        const updatedTask = await Task.findByIdAndUpdate(
            task._id,
            { purchased: true },
            { new: true }
        );

        expect(updatedTask.purchased).toBe(true);
    });

    test("should delete task from database", async () => {
        const user = await User.create({
            name: "Delete User",
            email: "delete@example.com",
            passwordHash: "hashedPassword123"
        });

        const task = await Task.create({
            ownerUserId: user._id,
            name: "To Delete",
            quantity: 1,
            category: "Test"
        });

        const taskId = task._id;
        await Task.findByIdAndDelete(taskId);

        const deletedTask = await Task.findById(taskId);

        expect(deletedTask).toBeNull();
    });

    test("should support API response wrapper format for items", async () => {
        const user = await User.create({
            name: "API Test User",
            email: "apitest@example.com",
            passwordHash: "hashedPassword123"
        });

        const createdTask = await Task.create({
            ownerUserId: user._id,
            name: "Milk",
            quantity: 2,
            category: "Dairy",
            purchased: false
        });

        // Simulate API response wrapper
        const success = (data, message = null) => ({
            success: true,
            data,
            ...(message && { message })
        });

        const apiResponse = success({ item: createdTask }, "Item created successfully");

        expect(apiResponse.success).toBe(true);
        expect(apiResponse.data.item.name).toBe("Milk");
        expect(apiResponse.message).toBe("Item created successfully");
    });

    test("should support API response wrapper for fetching multiple items", async () => {
        const user = await User.create({
            name: "Query Test User",
            email: "querytest@example.com",
            passwordHash: "hashedPassword123"
        });

        await Task.create({
            ownerUserId: user._id,
            name: "Milk",
            quantity: 2,
            category: "Dairy"
        });

        await Task.create({
            ownerUserId: user._id,
            name: "Bread",
            quantity: 1,
            category: "Bakery"
        });

        const items = await Task.find({ ownerUserId: user._id });

        // Simulate API response wrapper for data endpoints
        const success = (data, message = null) => ({
            success: true,
            data,
            ...(message && { message })
        });

        const apiResponse = success({ items });

        expect(apiResponse.success).toBe(true);
        expect(Array.isArray(apiResponse.data.items)).toBe(true);
        expect(apiResponse.data.items).toHaveLength(2);
    });

    test("should validate bcryptjs password handling", async () => {
        const plainPassword = "securePassword123";
        const passwordHash = await bcryptjs.hash(plainPassword, 10);

        const user = await User.create({
            name: "Bcrypt Test User",
            email: "bcrypttest@example.com",
            passwordHash
        });

        expect(user.passwordHash).not.toBe(plainPassword);

        const isValid = await bcryptjs.compare(plainPassword, user.passwordHash);
        expect(isValid).toBe(true);

        const isInvalid = await bcryptjs.compare("wrongPassword", user.passwordHash);
        expect(isInvalid).toBe(false);
    });
});
