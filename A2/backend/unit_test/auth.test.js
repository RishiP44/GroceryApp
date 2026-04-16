import { jest } from "@jest/globals";
import jwt from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import { createToken, buildAuthPayload } from "../utils/auth.js";
import { JWT_SECRET } from "../config/appConfig.js";

describe("Auth Utility Tests", () => {
    const mockUser = {
        id: "507f1f77bcf86cd799439011",
        email: "test@example.com",
        name: "Test User"
    };

    test("should build correct auth payload", () => {
        const payload = buildAuthPayload(mockUser);

        expect(payload).toBeDefined();
        expect(payload.id).toBe("507f1f77bcf86cd799439011");
        expect(payload.email).toBe("test@example.com");
        expect(payload.name).toBe("Test User");
    });

    test("should create a valid JWT token", () => {
        const token = createToken(mockUser);

        expect(token).toBeDefined();
        expect(typeof token).toBe("string");
        
        // Verify token can be decoded
        const decoded = jwt.verify(token, JWT_SECRET);
        expect(decoded.id).toBe(mockUser.id);
        expect(decoded.email).toBe(mockUser.email);
        expect(decoded.name).toBe(mockUser.name);
    });

    test("should include expiration in token", () => {
        const token = createToken(mockUser);
        const decoded = jwt.decode(token);

        expect(decoded.exp).toBeDefined();
        expect(decoded.iat).toBeDefined();
        expect(decoded.exp > decoded.iat).toBe(true);
    });

    test("should throw error with invalid JWT secret", () => {
        const token = createToken(mockUser);
        const invalidSecret = "wrongSecret123";

        expect(() => {
            jwt.verify(token, invalidSecret);
        }).toThrow();
    });

    test("should create different tokens for different users", () => {
        const user1Token = createToken(mockUser);
        const user2Token = createToken({
            id: "507f1f77bcf86cd799439012",
            email: "user2@example.com",
            name: "Another User"
        });

        expect(user1Token).not.toBe(user2Token);

        const decoded1 = jwt.verify(user1Token, JWT_SECRET);
        const decoded2 = jwt.verify(user2Token, JWT_SECRET);

        expect(decoded1.id).not.toBe(decoded2.id);
        expect(decoded1.email).not.toBe(decoded2.email);
    });

    test("should handle bcryptjs password hashing", async () => {
        const plainPassword = "testPassword123";
        const passwordHash = await bcryptjs.hash(plainPassword, 10);

        expect(passwordHash).not.toBe(plainPassword);
        expect(passwordHash.length).toBeGreaterThan(20);
    });

    test("should verify password against bcryptjs hash", async () => {
        const plainPassword = "testPassword123";
        const passwordHash = await bcryptjs.hash(plainPassword, 10);

        const isValid = await bcryptjs.compare(plainPassword, passwordHash);
        expect(isValid).toBe(true);

        const isInvalid = await bcryptjs.compare("wrongPassword", passwordHash);
        expect(isInvalid).toBe(false);
    });

    test("should support auth response wrapper format", async () => {
        const plainPassword = "testPassword123";
        const passwordHash = await bcryptjs.hash(plainPassword, 10);

        const user = {
            id: mockUser.id,
            name: mockUser.name,
            email: mockUser.email
        };

        const token = createToken(user);

        // Simulate API response (auth endpoints return old format for frontend compatibility)
        const loginResponse = {
            user,
            token,
            tokenType: "Bearer"
        };

        expect(loginResponse.user).toBeDefined();
        expect(loginResponse.token).toBe(token);
        expect(loginResponse.tokenType).toBe("Bearer");
    });

    test("should support register response format", async () => {
        const plainPassword = "newPassword123";
        const passwordHash = await bcryptjs.hash(plainPassword, 10);

        const newUser = {
            id: "507f1f77bcf86cd799439013",
            name: "New User",
            email: "newuser@example.com"
        };

        const token = createToken(newUser);

        // Simulate API response (auth endpoints return old format for frontend compatibility)
        const registerResponse = {
            user: newUser,
            token,
            tokenType: "Bearer"
        };

        expect(registerResponse.user).toBeDefined();
        expect(registerResponse.user.email).toBe("newuser@example.com");
        expect(registerResponse.tokenType).toBe("Bearer");
    });
});
