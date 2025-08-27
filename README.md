# Nike E-commerce Landing Page

A modern, responsive Nike e-commerce landing page built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- **Hero Section**: Full-screen video background with compelling call-to-action
- **Seasonal Campaigns**: Three seasonal collections (Summer, Fall, Winter) with hover effects
- **Featured Collections**: Running, Basketball, and Lifestyle categories with ratings and reviews
- **Newsletter Signup**: Email subscription section
- **Responsive Design**: Mobile-first approach with beautiful animations

## Required Assets

To run this project, you'll need to add the following images to your `public` folder:

### Hero Section

- `hero-video.mp4` - Hero background video (optional, fallback image will be used)
- `hero-fallback.jpg` - Hero fallback image (required)

### Seasonal Collections

- `summer-collection.jpg` - Summer collection image
- `fall-collection.jpg` - Fall collection image
- `winter-collection.jpg` - Winter collection image

### Featured Collections

- `running-collection.jpg` - Running collection image
- `basketball-collection.jpg` - Basketball collection image
- `lifestyle-collection.jpg` - Lifestyle collection image

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Set up environment variables:

   ```bash
   cp env.example .env.local
   # Edit .env.local with your Neon database credentials
   ```

3. Set up the database:

   ```bash
   # Generate database migrations
   npm run db:generate

   # Push schema to database (for development)
   npm run db:push

   # Or run migrations (for production)
   npm run db:migrate
   ```

4. Add the required images to the `public` folder

5. Run the development server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Database Setup

This project uses **Neon** (serverless Postgres) with **Drizzle ORM**. To get started:

1. Create a Neon account at [neon.tech](https://neon.tech)
2. Create a new project and get your connection string
3. Add your `DATABASE_URL` to `.env.local`
4. Run the database setup commands above

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:generate` - Generate database migrations
- `npm run db:push` - Push schema changes to database
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Drizzle Studio for database management

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono
- **Database**: Neon (serverless Postgres)
- **ORM**: Drizzle ORM
- **Backend**: Next.js Route Handlers & Server Actions

## Project Structure

```
src/
├── app/
│   ├── api/            # API route handlers
│   │   ├── products/   # Products API endpoints
│   │   ├── categories/ # Categories API endpoints
│   │   └── cart/       # Shopping cart API endpoints
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Landing page component
│   └── globals.css     # Global styles and Tailwind imports
├── lib/
│   └── db/            # Database configuration and utilities
│       ├── index.ts    # Database connection
│       ├── schema.ts   # Database schema definitions
│       └── utils.ts    # Database utility functions
```

## Customization

The landing page is fully customizable through:

- Tailwind CSS classes for styling
- Component structure for layout changes
- Image assets for visual content
- Text content in the component

## Performance Features

- Optimized images with Next.js Image component
- Responsive video background with fallback
- Smooth hover animations and transitions
- Mobile-first responsive design
