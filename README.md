# Blog Platform

A simple blog platform backend built with **Node.js**, **Express**, and **PostgreSQL** using **MVC architecture**.

---

## Features Implemented

### User Authentication (Session-based)
- Registration with **bcrypt-hashed passwords**
- Login / Logout with session support
- Role-based authorization (`USER`, `ADMIN`)
- Session stored in PostgreSQL (`connect-pg-simple`)
- Protected routes: only logged-in users can create posts

### Posts Management
- Create posts (title + content)
- Each post belongs to the logged-in user
- Server-side validation: title and content are required
- Deletion and editing are possible (if requested post belongs to corresponding user and they authorized)

### Security & Middleware
- Authentication middleware (`requireAuth`)
- Role-based authorization middleware (`requireRole`)
- Global error handler (`errorHandler`) for safe error responses
- 404 handler for unmatched routes

### Database
- PostgreSQL tables: `users`, `posts`, `session`
- `users` table includes `role` and `password_hash`
- `posts` table includes `user_id` foreign key
- Session table used by `connect-pg-simple`

## scripts
npm run dev - for running.
npm run test - for testing.