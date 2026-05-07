import mongoose, { Schema, Model } from "mongoose";
import { IPost } from "@/types";

const PostSchema = new Schema<IPost>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    content: { type: String, required: true },
    excerpt: { type: String, required: true },
    coverImage: String,
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    tags: [String],
    likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
    commentsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

PostSchema.index({ title: "text", content: "text", tags: "text" });

export default (mongoose.models.Post as Model<IPost>) || mongoose.model<IPost>("Post", PostSchema);
