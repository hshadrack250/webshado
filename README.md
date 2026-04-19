# Shadrack Portfolio CMS (Next.js + MongoDB)

Modern dark-themed portfolio and CMS for a PCB Design Engineer.

## Stack
- Next.js 14 + TypeScript + TailwindCSS
- MongoDB + Mongoose
- JWT auth with HTTP-only cookies
- File uploads for images and CV

## Features
- Public pages: Home, About, Projects, Skills, Blog, Gallery, Contact
- SEO metadata for:
  - PCB Design Engineer
  - Electronics Engineer Portfolio
  - Embedded Systems Projects
- Admin login and protected dashboard
- Profile, CV, project, and media library management
- JPG/JPEG/PNG/GIF uploads with optimization for non-GIF images

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env.local`:
   ```bash
   MONGODB_URI=mongodb://127.0.0.1:27017/webshado
   JWT_SECRET=replace-with-strong-secret
   ADMIN_EMAIL=admin@webshado.com
   ADMIN_PASSWORD=ChangeMe123!
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```
3. Start app:
   ```bash
   npm run dev
   ```
4. Seed admin + starter content:
   ```bash
   curl -X POST http://localhost:3000/api/seed
   ```

Then login at `/admin/login` with your seeded admin credentials.

## Deploy
Compatible with Vercel (recommended). For static host flows, use Vercel/Node hosting because CMS uses server API routes and MongoDB.
