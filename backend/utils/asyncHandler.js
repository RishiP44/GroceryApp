export function asyncHandler(handler) {
    return (req, res, next) => Promise.resolve(handler(req, res, next)).catch((err) => {
        // Handle Mongoose validation errors with user-friendly messages
        if (err && err.name === 'ValidationError' && err.errors) {
            const messages = Object.values(err.errors).map(e => e.message);
            return res.status(400).json({ error: messages.join('; ') });
        }
        next(err);
    });
}
