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

export const Task = mongoose.model("Task", taskSchema);
