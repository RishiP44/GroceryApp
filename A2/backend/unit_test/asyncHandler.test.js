import { jest } from "@jest/globals";
import { asyncHandler } from "../utils/asyncHandler.js";

describe("AsyncHandler Middleware Tests", () => {
    test("should execute handler successfully", async () => {
        const mockReq = {};
        const mockRes = { json: jest.fn() };
        const mockNext = jest.fn();

        const handler = jest.fn((req, res, next) => {
            res.json({ success: true });
        });

        const wrappedHandler = asyncHandler(handler);

        await wrappedHandler(mockReq, mockRes, mockNext);

        expect(handler).toHaveBeenCalledWith(mockReq, mockRes, mockNext);
        expect(mockRes.json).toHaveBeenCalledWith({ success: true });
    });

    test("should catch errors and pass to next middleware", async () => {
        const mockReq = {};
        const mockRes = {};
        const mockNext = jest.fn();

        const error = new Error("Test error");
        const handler = jest.fn(async (req, res, next) => {
            throw error;
        });

        const wrappedHandler = asyncHandler(handler);

        await wrappedHandler(mockReq, mockRes, mockNext);

        expect(mockNext).toHaveBeenCalledWith(error);
    });

    test("should handle async handler that rejects", async () => {
        const mockReq = {};
        const mockRes = {};
        const mockNext = jest.fn();

        const error = new Error("Async error");
        const handler = jest.fn(async (req, res, next) => {
            throw error;
        });

        const wrappedHandler = asyncHandler(handler);

        await wrappedHandler(mockReq, mockRes, mockNext);

        expect(mockNext).toHaveBeenCalledWith(error);
    });

    test("should handle successful async operations", async () => {
        const mockReq = { body: { test: "data" } };
        const mockRes = { status: jest.fn().mockReturnThis(), json: jest.fn() };
        const mockNext = jest.fn();

        const handler = jest.fn(async (req, res, next) => {
            const result = await Promise.resolve({ success: true, data: { test: "data" } });
            res.status(200).json(result);
        });

        const wrappedHandler = asyncHandler(handler);

        await wrappedHandler(mockReq, mockRes, mockNext);

        expect(handler).toHaveBeenCalled();
        expect(mockRes.status).toHaveBeenCalledWith(200);
        expect(mockRes.json).toHaveBeenCalledWith({ success: true, data: { test: "data" } });
    });

    test("should not call next when handler succeeds without error", async () => {
        const mockReq = {};
        const mockRes = { json: jest.fn() };
        const mockNext = jest.fn();

        const handler = jest.fn((req, res, next) => {
            res.json({ data: "test" });
            return Promise.resolve();
        });

        const wrappedHandler = asyncHandler(handler);

        await wrappedHandler(mockReq, mockRes, mockNext);

        expect(mockNext).not.toHaveBeenCalled();
    });

    test("should handle response with success wrapper format", async () => {
        const mockReq = {};
        const mockRes = { json: jest.fn() };
        const mockNext = jest.fn();

        const handler = jest.fn((req, res) => {
            const success = (data, message = null) => ({
                success: true,
                data,
                ...(message && { message })
            });
            res.json(success({ user: { id: "123" } }, "User created successfully"));
        });

        const wrappedHandler = asyncHandler(handler);

        await wrappedHandler(mockReq, mockRes, mockNext);

        expect(mockRes.json).toHaveBeenCalledWith({
            success: true,
            data: { user: { id: "123" } },
            message: "User created successfully"
        });
        expect(mockNext).not.toHaveBeenCalled();
    });
});
