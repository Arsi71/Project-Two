import { Types } from "mongoose";

export type Role = "author" | "reader";
export type PostStatus = "draft" | "published";

export interface IUser {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  role: Role;
  avatar?: string;
  createdAt: Date;
}

export interface IPost {
  _id: Types.ObjectId;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  coverImage?: string;
  author: Types.ObjectId | IUser;
  status: PostStatus;
  tags: string[];
  likes: Types.ObjectId[];
  commentsCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IComment {
  _id: Types.ObjectId;
  post: Types.ObjectId;
  author: Types.ObjectId | IUser;
  content: string;
  createdAt: Date;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}
