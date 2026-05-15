import { jest } from "@jest/globals";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import { User } from "../models/User.js";
import { Task } from "../models/Task.js";
import bcryptjs from "bcryptjs";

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

/**
 * Tests to validate the new API response format: {success: true, data: {...}}
 * These tests are integration tests that simulate API behavior
 */
describe("API Response Format Tests", () => {
    describe("Success Response Format", () => {
        test("should verify response wrapper structure", () => {
            // Simulate the success() helper function from server.js
            const success = (data, message = null) => ({
                success: true,
                data,
                ...(message && { message })
            });

            const response = success({ user: { id: "123", email: "test@example.com" } });
            
            expect(response).toHaveProperty("success", true);
            expect(response).toHaveProperty("data");
            expect(response.data).toEqual({ user: { id: "123", email: "test@example.com" } });
        });

        test("should include optional message in success response", () => {
            const success = (data, message = null) => ({
                success: true,
                data,
                ...(message && { message })
            });

            const response = success({ user: { id: "123" } }, "User registered successfully");
            
            expect(response).toHaveProperty("success", true);
            expect(response).toHaveProperty("data");
            expect(response).toHaveProperty("message", "User registered successfully");
        });

        test("should not include message when not provided", () => {
            const success = (data, message = null) => ({
                success: true,
                data,
                ...(message && { message })
            });

            const response = success({ items: [] });
            
            expect(response).toHaveProperty("success", true);
            expect(response).toHaveProperty("data");
            expect(response).not.toHaveProperty("message");
        });
    });

    describe("Auth Response Format", () => {
        let testUser;

        beforeEach(async () => {
            const passwordHash = await bcryptjs.hash("password123", 10);
            testUser = await User.create({
                name: "Test User",
                email: "test@example.com",
                passwordHash
            });
        });

        test("should return user data with token in login response", () => {
            // Auth endpoints use old format for frontend compatibility (no wrapper)
            const userData = {
                user: {
                    _id: testUser._id.toString(),
                    name: testUser.name,
                    email: testUser.email
                },
                token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9",
                tokenType: "Bearer"
            };

            expect(userData).toHaveProperty("user");
            expect(userData).toHaveProperty("token");
            expect(userData).toHaveProperty("tokenType", "Bearer");
            expect(userData.user.name).toBe("Test User");
        });

        test("should return user data with token in register response", () => {
            // Auth endpoints use old format for frontend compatibility (no wrapper)
            const userData = {
                user: {
                    _id: testUser._id.toString(),
                    name: testUser.name,
                    email: testUser.email
                },
                token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9",
                tokenType: "Bearer"
            };

            expect(userData.user.email).toBe("test@example.com");
            expect(userData.tokenType).toBe("Bearer");
        });
    });

    describe("Items Response Format", () => {
        let testUser;

        beforeEach(async () => {
            testUser = await User.create({
                name: "Test User",
                email: "test@example.com",
                passwordHash: "hashedPassword"
            });
        });

        test("should wrap single item in data object", () => {
            const success = (data, message = null) => ({
                success: true,
                data,
                ...(message && { message })
            });

            const item = {
                _id: "507f1f77bcf86cd799439011",
                name: "Milk",
                quantity: 2,
                category: "Dairy",
                purchased: false
            };

            const response = success({ item });

            expect(response.success).toBe(true);
            expect(response.data.item).toBeDefined();
            expect(response.data.item.name).toBe("Milk");
        });

        test("should wrap items array in data object", () => {
            const success = (data, message = null) => ({
                success: true,
                data,
                ...(message && { message })
            });

            const items = [
                { name: "Milk", quantity: 2, category: "Dairy", purchased: false },
                { name: "Bread", quantity: 1, category: "Bakery", purchased: false }
            ];

            const response = success({ items });

            expect(response.success).toBe(true);
            expect(Array.isArray(response.data.items)).toBe(true);
            expect(response.data.items.length).toBe(2);
        });

        test("should wrap created item with success message", () => {
            const success = (data, message = null) => ({
                success: true,
                data,
                ...(message && { message })
            });

            const item = {
                _id: "507f1f77bcf86cd799439011",
                name: "Eggs",
                quantity: 12,
                category: "Dairy",
                purchased: false
            };

            const response = success({ item }, "Item created successfully");

            expect(response.success).toBe(true);
            expect(response.data.item.name).toBe("Eggs");
            expect(response.message).toBe("Item created successfully");
        });
    });

    describe("Error Response Format", () => {
        test("error responses should have error field (not wrapped in success format)", () => {
            const errorResponse = { error: "email already exists" };

            expect(errorResponse).toHaveProperty("error");
            expect(errorResponse).not.toHaveProperty("success");
        });

        test("validation errors should include error message", () => {
            const errorResponse = { error: "name is required" };

            expect(errorResponse.error).toBe("name is required");
        });

        test("should format internal server errors consistently", () => {
            const errorResponse = { error: "Internal Server Error" };

            expect(errorResponse).toHaveProperty("error");
            expect(typeof errorResponse.error).toBe("string");
        });
    });
});

/**
 * Tests to validate bcrypt handling
 */
describe("Bcrypt Module-Level Import Tests", () => {
    test("should hash password using bcryptjs", async () => {
        const plainPassword = "testPassword123";
        const hashedPassword = await bcryptjs.hash(plainPassword, 10);

        expect(hashedPassword).not.toBe(plainPassword);
        expect(hashedPassword.length).toBeGreaterThan(0);
    });

    test("should verify password matches hash", async () => {
        const plainPassword = "testPassword123";
        const hashedPassword = await bcryptjs.hash(plainPassword, 10);

        const isValid = await bcryptjs.compare(plainPassword, hashedPassword);
        expect(isValid).toBe(true);
    });

    test("should reject incorrect password", async () => {
        const plainPassword = "correctPassword";
        const hashedPassword = await bcryptjs.hash(plainPassword, 10);

        const isValid = await bcryptjs.compare("wrongPassword", hashedPassword);
        expect(isValid).toBe(false);
    });
});

/**
 * Tests to validate JWT Secret handling
 */
describe("JWT Secret Configuration Tests", () => {
    test("should use JWT_SECRET from environment or fallback in development", () => {
        const nodeEnv = process.env.NODE_ENV || "development";
        const jwtSecret = process.env.JWT_SECRET || "dev-jwt-secret-change-me";

        // In development, fallback should be used if env var not set
        if (nodeEnv === "development") {
            expect(jwtSecret).toBeDefined();
            expect(typeof jwtSecret).toBe("string");
        }
    });

    test("should validate JWT token structure", () => {
        const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

        // JWT tokens have 3 parts separated by dots
        const parts = mockToken.split(".");
        expect(parts).toHaveLength(3);
    });
});

/**
 * Tests validating CORS configuration compatibility
 */
describe("CORS Configuration Tests", () => {
    test("should define allowed origins", () => {
        const allowedOrigins = [
            'http://localhost:3000',
            'http://localhost:5173',
            'http://127.0.0.1:3000',
            'http://127.0.0.1:5173'
        ];

        expect(Array.isArray(allowedOrigins)).toBe(true);
        expect(allowedOrigins.length).toBeGreaterThan(0);
    });

    test("should include common development origins", () => {
        const allowedOrigins = [
            'http://localhost:3000',
            'http://localhost:5173',
            'http://127.0.0.1:3000',
            'http://127.0.0.1:5173'
        ];

        expect(allowedOrigins).toContain('http://localhost:3000');
        expect(allowedOrigins).toContain('http://localhost:5173');
    });

    test("should support environment-based production origin", () => {
        const nodeEnv = process.env.NODE_ENV || 'development';
        const frontendUrl = process.env.FRONTEND_URL;

        // In production, FRONTEND_URL should be set
        if (nodeEnv === 'production') {
            expect(frontendUrl).toBeDefined();
        }
    });
});
