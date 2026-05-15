import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        ownerUserId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
        name: { type: String, required: true, trim: true },
        quantity: { type: Number, required: true, min: 1, default: 1 },
        category: { type: String, default: "Other", trim: true },
        purchased: { type: Boolean, default: false }
    },
    {
        timestamps: { createdAt: true, updatedAt: true },
        versionKey: false,
        toJSON: {
            transform(_doc, ret) {
                ret.id = ret._id.toString();
                ret.ownerUserId = ret.ownerUserId ? ret.ownerUserId.toString() : ret.ownerUserId;
                delete ret._id;
                delete ret.__v;
                return ret;
            }
        }
    }
);

// Compound indexes for common query patterns
taskSchema.index({ ownerUserId: 1, purchased: 1 }, { name: "user_purchased_index" }); // Filter by user and status
taskSchema.index({ ownerUserId: 1, createdAt: -1 }, { name: "user_created_index" }); // Sort by creation date
taskSchema.index({ ownerUserId: 1, category: 1 }, { name: "user_category_index" }); // Filter by user and category
taskSchema.index({ purchased: 1 }, { name: "purchased_index" }); // Filter by purchase status
taskSchema.index({ category: 1 }, { name: "category_index" }); // Filter by category
taskSchema.index({ ownerUserId: 1, purchased: 1, createdAt: -1 }, { name: "user_purchased_created_index" }); // Complex sort query

export const Task = mongoose.model("Task", taskSchema);
