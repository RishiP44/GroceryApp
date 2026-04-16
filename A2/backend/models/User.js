import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        passwordHash: { type: String, required: true }
    },
    {
        timestamps: true,
        versionKey: false,
        toJSON: {
            transform(_doc, ret) {
                ret.id = ret._id.toString();
                delete ret._id;
                delete ret.passwordHash;
                return ret;
            }
        }
    }
);

// Explicit indexes for performance optimization
userSchema.index({ email: 1 }, { name: "email_index" }); // Email lookups (auth queries)
userSchema.index({ createdAt: -1 }, { name: "created_at_index" }); // User creation timestamp

export const User = mongoose.model("User", userSchema);
