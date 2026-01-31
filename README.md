# TravelMap - Social Travel Discovery Platform

A full-stack social travel application where users can bookmark locations on an interactive world map, write reviews with ratings and photos, and discover travel experiences from a community of wanderers.

## Features

### Core MVP Features
- **Interactive World Map** - Mapbox GL JS integration with zoomable, pannable world map
- **Place Bookmarking** - Save locations with heart/bookmark action
- **Reviews & Ratings** - Add detailed reviews with 1-5 star ratings, custom tags, and up to 5 photos
- **Photo Upload** - Cloudinary integration for seamless image uploads
- **User Profiles** - Display user maps, review history, and statistics
- **Social Following** - Follow other travelers to see their bookmarks and reviews
- **Social Feed** - Chronological feed showing "Following" (from followed users) and "Discover" (all public reviews)

### Additional Features
- **Authentication** - JWT-based auth with password hashing
- **Search & Discovery** - Search places by name or city using Mapbox Geocoding API
- **Responsive Design** - Mobile-first responsive UI with dark travel-inspired theme
- **Custom Design Theme** - Warm earth tones and deep greens matching travel aesthetic

## Tech Stack

### Frontend
- **Framework**: Next.js 16 with App Router
- **UI Library**: shadcn/ui with Tailwind CSS v4
- **Maps**: Mapbox GL JS for interactive maps
- **Forms**: React Hook Form + Zod validation
- **API Client**: Axios with automatic token refresh
- **Storage**: Cloudinary for photo uploads
- **State Management**: SWR for data fetching and local state

### Backend (Separate Service)
- **Runtime**: Node.js + Express
- **Database**: MongoDB with Mongoose
- **Auth**: JWT tokens with bcrypt password hashing
- **File Upload**: Multer for image handling
- **Email**: Optional email service for notifications

## Project Structure

```
/app
  /map           - Interactive map with place bookmarking
  /profile       - User profile with stats and tabs
  /feed          - Social feed with Following/Discover tabs
  /login         - Authentication pages
  /signup

/components
  /auth          - Login/signup forms
  /map           - Map component and place search
  /reviews       - Review form and display cards
  /profile       - Profile header and tabs
  /feed          - Feed items and layout
  /layout        - Navigation and shared layout

/lib
  - types.ts     - TypeScript types for all entities
  - api-client.ts - API client with endpoints
  - auth-context.tsx - Authentication context provider
  - config.ts    - Environment configuration
  - cloudinary.ts - Image upload utilities

/components/ui - shadcn/ui components
```

## Getting Started

### Prerequisites
- Node.js 18+
- Mapbox account and API token
- Cloudinary account with upload preset
- Backend API running on port 3001 (or configured URL)

### Environment Variables

Create `.env.local` in the root directory:

```env
# Mapbox
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_upload_preset

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3001/api

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm run start
```

Visit `http://localhost:3000` in your browser.

## API Endpoints (Backend Required)

### Authentication
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Sign in
- `POST /api/auth/logout` - Sign out
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update profile
- `POST /api/users/:id/follow` - Follow user
- `POST /api/users/:id/unfollow` - Unfollow user
- `GET /api/users/search` - Search users

### Places
- `GET /api/places/search` - Search places
- `GET /api/places/:id` - Get place details
- `GET /api/places/nearby` - Get nearby places
- `POST /api/places` - Create place

### Bookmarks
- `POST /api/bookmarks` - Create bookmark
- `GET /api/bookmarks/user/:id` - Get user bookmarks
- `DELETE /api/bookmarks/:id` - Remove bookmark
- `PUT /api/bookmarks/:id` - Update bookmark

### Reviews
- `POST /api/reviews` - Create review
- `GET /api/reviews/place/:id` - Get place reviews
- `GET /api/reviews/user/:id` - Get user reviews
- `DELETE /api/reviews/:id` - Delete review
- `PUT /api/reviews/:id` - Update review

### Feed
- `GET /api/feed/following` - Following feed
- `GET /api/feed/discover` - Discover feed

## Authentication Flow

1. User signs up with username, email, and password
2. Password is hashed with bcrypt on the backend
3. JWT token is returned and stored in httpOnly cookie
4. Token is automatically refreshed on expiration
5. Protected routes check for valid token
6. Logout clears the token

## Photo Upload

Photos are uploaded to Cloudinary using:
1. Form submission with file input
2. Direct upload to Cloudinary (client-side)
3. Secure URL returned and stored in database
4. Images optimized on-the-fly for different sizes

## Features for Future Development

- Custom travel lists (organize bookmarks into themed collections)
- City community pages (trending places, top lists by city)
- Advanced search filters (by category, rating, tags)
- User following approval (for private accounts)
- Photo galleries and lightbox views
- Map layers and filtered views
- Comments and replies on reviews
- Notifications for follows and likes
- Export maps as shareable links
- Trip planning tools

## Deployment

### Frontend (Vercel)
```bash
npm run build
vercel deploy
```

### Backend
Deploy to your preferred Node.js hosting (Heroku, Railway, AWS, etc.)

## Database Schema (MongoDB)

### Users
```javascript
{
  username: String,
  email: String,
  passwordHash: String,
  bio: String,
  avatar: String,
  followers: [String],
  following: [String],
  isPrivate: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Places
```javascript
{
  name: String,
  coordinates: { latitude: Number, longitude: Number },
  city: String,
  country: String,
  description: String,
  averageRating: Number,
  reviewCount: Number,
  bookmarkCount: Number,
  category: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Bookmarks
```javascript
{
  userId: String,
  placeId: String,
  rating: Number,
  reviewText: String,
  tags: [String],
  photoUrls: [String],
  createdAt: Date,
  updatedAt: Date
}
```

## Design Theme

- **Colors**: Dark background with warm earth tones (peach/gold) and deep greens
- **Typography**: Clean sans-serif fonts for modern feel
- **Interactions**: Smooth transitions and hover effects for discoverability
- **Accessibility**: WCAG compliant with proper color contrast and keyboard navigation

## Performance Optimizations

- Image optimization with Cloudinary transforms
- Lazy loading for feed items and images
- API request debouncing for search
- Local state management with SWR
- Responsive images with srcset
- Code splitting by route

## Contributing

This is a starter template. Feel free to extend it with additional features like:
- Advanced analytics
- Recommendation engine
- Real-time notifications
- Video reviews
- Offline mode support

## License

MIT License - feel free to use for personal or commercial projects.

## Support

For issues or questions, please create an issue on GitHub or contact support.
