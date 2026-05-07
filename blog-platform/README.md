# Blog Platform

A full-featured blog platform built with Next.js 14 (App Router), TypeScript, and MongoDB.

## Features

- **Auth**: Register/login with author & reader roles (NextAuth.js + JWT)
- **Posts**: Create, edit, delete with draft/publish workflow
- **Rich Text Editor**: TipTap with bold, italic, headings, lists, blockquotes, code blocks, image upload
- **Image Upload**: Cover images + inline editor images saved to `/public/uploads`
- **Comments**: Any logged-in user can comment on published posts
- **Likes**: Toggle like/unlike on posts
- **Search**: Full-text search via MongoDB text index

## Stack

- Next.js 14 (App Router)
- TypeScript
- MongoDB + Mongoose
- NextAuth.js v5 (beta)
- TipTap rich text editor
- bcryptjs for password hashing

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables in `.env.local`:
   ```
   MONGODB_URI=mongodb://localhost:27017/blog-platform
   NEXTAUTH_SECRET=your-secret-key
   NEXTAUTH_URL=http://localhost:3000
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── app/
│   ├── (auth)/login/        # Login page
│   ├── (auth)/register/     # Register page
│   ├── api/
│   │   ├── auth/[...nextauth]/  # NextAuth handler
│   │   ├── posts/               # CRUD + like + comments
│   │   ├── search/              # Full-text search
│   │   ├── upload/              # Image upload
│   │   └── register/            # User registration
│   ├── dashboard/           # Author post management
│   ├── editor/              # Create/edit post
│   ├── posts/[slug]/        # Post view
│   └── search/              # Search results
├── components/
│   ├── editor/              # TipTap PostEditor + Toolbar
│   └── ui/                  # Navbar, LikeButton, CommentSection, DeletePostButton
├── lib/
│   ├── auth.ts              # NextAuth config
│   └── db.ts                # MongoDB connection
├── models/                  # User, Post, Comment schemas
├── types/                   # TypeScript interfaces
└── middleware.ts             # Route protection
```

## Roles

- **Reader**: Browse posts, search, like, comment
- **Author**: All reader permissions + create/edit/delete own posts, access dashboard
