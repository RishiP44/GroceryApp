import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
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
    await Task.deleteMany({});
    await User.deleteMany({});
});

describe("Task Model Tests", () => {
    let userId;

    beforeEach(async () => {
        const user = await User.create({
            name: "Test User",
            email: "testuser@example.com",
            passwordHash: "hashedPassword123"
        });
        userId = user._id;
    });

    test("should create a task with valid data", async () => {
        const task = await Task.create({
            ownerUserId: userId,
            name: "Milk",
            quantity: 2,
            category: "Dairy",
            purchased: false
        });

        expect(task).toBeDefined();
        expect(task.name).toBe("Milk");
        expect(task.quantity).toBe(2);
        expect(task.category).toBe("Dairy");
        expect(task.purchased).toBe(false);
    });

    test("should set default quantity to 1 if not provided", async () => {
        const task = await Task.create({
            ownerUserId: userId,
            name: "Bread",
            category: "Bakery"
        });

        expect(task.quantity).toBe(1);
    });

    test("should set default category to 'Other' if not provided", async () => {
        const task = await Task.create({
            ownerUserId: userId,
            name: "Unknown Item"
        });

        expect(task.category).toBe("Other");
    });

    test("should set purchased to false by default", async () => {
        const task = await Task.create({
            ownerUserId: userId,
            name: "Eggs",
            quantity: 12,
            category: "Dairy"
        });

        expect(task.purchased).toBe(false);
    });

    test("should reject negative or zero quantity", async () => {
        await expect(
            Task.create({
                ownerUserId: userId,
                name: "Item",
                quantity: 0,
                category: "Test"
            })
        ).rejects.toThrow();
    });

    test("should support API response wrapper format for item creation", async () => {
        const task = await Task.create({
            ownerUserId: userId,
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

        const apiResponse = success({ item: task }, "Item created successfully");

        expect(apiResponse.success).toBe(true);
        expect(apiResponse.data.item).toBeDefined();
        expect(apiResponse.data.item.name).toBe("Milk");
        expect(apiResponse.data.item.quantity).toBe(2);
        expect(apiResponse.message).toBe("Item created successfully");
    });

    test("should support API response wrapper for listing items", async () => {
        await Task.create({
            ownerUserId: userId,
            name: "Milk",
            quantity: 2,
            category: "Dairy"
        });

        await Task.create({
            ownerUserId: userId,
            name: "Bread",
            quantity: 1,
            category: "Bakery"
        });

        const tasks = await Task.find({ ownerUserId: userId });

        // Simulate API response wrapper
        const success = (data, message = null) => ({
            success: true,
            data,
            ...(message && { message })
        });

        const apiResponse = success({ items: tasks });

        expect(apiResponse.success).toBe(true);
        expect(Array.isArray(apiResponse.data.items)).toBe(true);
        expect(apiResponse.data.items).toHaveLength(2);
    });

    test("should support API response wrapper for item toggle", async () => {
        const task = await Task.create({
            ownerUserId: userId,
            name: "Eggs",
            quantity: 12,
            category: "Dairy",
            purchased: false
        });

        task.purchased = !task.purchased;
        await task.save();

        // Simulate API response wrapper
        const success = (data, message = null) => ({
            success: true,
            data,
            ...(message && { message })
        });

        const apiResponse = success({ item: task });

        expect(apiResponse.success).toBe(true);
        expect(apiResponse.data.item.purchased).toBe(true);
    });
});
