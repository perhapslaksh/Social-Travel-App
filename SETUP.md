# TravelMap Setup Guide

This guide walks you through setting up all required integrations for the TravelMap application.

## Prerequisites

- Node.js 18 or higher
- npm or yarn package manager
- Git for version control

## Step 1: Mapbox Setup

### Create a Mapbox Account
1. Go to [mapbox.com](https://www.mapbox.com)
2. Click "Sign Up" and create a free account
3. Verify your email address

### Get Your API Token
1. In the Mapbox dashboard, go to "Account" → "Tokens"
2. Click "Create a token"
3. Name it "TravelMap Frontend"
4. Enable these scopes:
   - `maps:read`
   - `geocoding:read`
5. Set restrictions (optional):
   - URL: `localhost:3000` and your deployment domain
6. Copy the token

### Add to Environment
```env
NEXT_PUBLIC_MAPBOX_TOKEN=pk_test_your_token_here
```

## Step 2: Cloudinary Setup

### Create a Cloudinary Account
1. Go to [cloudinary.com](https://cloudinary.com)
2. Click "Sign Up for free"
3. Verify your email

### Get Your Cloud Name
1. In the Cloudinary dashboard, find your **Cloud Name** at the top
2. Copy it

### Create an Upload Preset
1. Go to Settings → Upload
2. Scroll to "Upload Presets"
3. Click "Add upload preset"
4. Set Signing Mode to "Unsigned"
5. Name it "travelmap"
6. Copy the name

### Add to Environment
```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=travelmap
```

## Step 3: Backend Setup

The frontend expects a backend API running at:
```
http://localhost:3001/api
```

### Backend Requirements
- Node.js Express server
- MongoDB database connection
- JWT secret for authentication
- CORS enabled for `http://localhost:3000`

### Minimal Backend Example Structure
```
/backend
  /routes
    - auth.js
    - users.js
    - places.js
    - bookmarks.js
    - reviews.js
    - feed.js
  /models
    - User.js
    - Place.js
    - Bookmark.js
    - Review.js
  /middleware
    - auth.js
    - errorHandler.js
  - server.js
  - .env
```

### Backend Environment Variables
```env
PORT=3001
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/travelmap
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_KEY=your_key
CLOUDINARY_SECRET=your_secret
NODE_ENV=development
```

## Step 4: Frontend Setup

### 1. Clone/Download the Project
```bash
git clone <repo-url>
cd travelmap
npm install
```

### 2. Create `.env.local`
```env
# Mapbox
NEXT_PUBLIC_MAPBOX_TOKEN=pk_test_your_token

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=travelmap

# API
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` and test the application.

## Testing Checklist

### Authentication
- [ ] Sign up with new email
- [ ] Sign in with credentials
- [ ] Token persists after refresh
- [ ] Logout clears session
- [ ] Protected routes redirect to login

### Map Features
- [ ] Map loads with Mapbox style
- [ ] Can zoom and pan the map
- [ ] Search for places returns results
- [ ] Click on result centers map
- [ ] Click on map to add place (development)

### Photo Upload
- [ ] Upload image to review
- [ ] Progress indicator shows
- [ ] Image appears in gallery
- [ ] Cloudinary URL is saved
- [ ] Multiple images work (up to 5)

### Reviews
- [ ] Create review with rating
- [ ] Add tags and text
- [ ] Upload photos with review
- [ ] Review appears in feed
- [ ] Can delete own review

### Social Features
- [ ] Can follow other users
- [ ] Follower count updates
- [ ] Feed shows followed users' reviews
- [ ] Discover tab shows all public reviews

## Troubleshooting

### Mapbox Token Error
- **Problem**: "Mapbox token not found"
- **Solution**: 
  - Verify `NEXT_PUBLIC_MAPBOX_TOKEN` is in `.env.local`
  - Token must start with `pk_test_` (public token)
  - Restart dev server after adding env var

### Cloudinary Upload Fails
- **Problem**: "Failed to upload image"
- **Solution**:
  - Verify cloud name is correct
  - Verify upload preset is "Unsigned"
  - Check file size is under 5MB
  - Ensure JPEG/PNG/WebP format

### API Connection Error
- **Problem**: "Failed to connect to API"
- **Solution**:
  - Ensure backend is running on port 3001
  - Check `NEXT_PUBLIC_API_URL` is correct
  - Verify CORS is enabled on backend
  - Check network tab for actual error

### Authentication Issues
- **Problem**: "Token expired" or "Unauthorized"
- **Solution**:
  - Clear browser cookies and localStorage
  - Sign out and sign in again
  - Check JWT secret matches between frontend and backend
  - Verify token is stored in httpOnly cookies

### Image Not Showing
- **Problem**: "Failed to load image"
- **Solution**:
  - Check image URL is accessible
  - Verify Cloudinary public URL
  - Check CORS settings on Cloudinary
  - Images need `http://` or `https://` prefix

## Development Tips

### VS Code Extensions
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Thunder Client (for API testing)
- MongoDB for VS Code

### Debugging
1. Use browser DevTools Network tab to inspect API calls
2. Check browser Console for JavaScript errors
3. Use `console.log("[v0] ...")` for debugging
4. Check server logs for backend errors

### Performance
- Images are automatically optimized by Cloudinary
- Use React DevTools Profiler to check component renders
- Check Network tab to see bundle size
- Use Lighthouse for performance audits

## Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Connect GitHub to Vercel
3. Add environment variables in Vercel Settings
4. Deploy automatically on push

### Backend
1. Choose hosting (Heroku, Railway, AWS, etc.)
2. Set environment variables
3. Connect MongoDB Atlas
4. Deploy code
5. Update `NEXT_PUBLIC_API_URL` to production backend

## Getting Help

- Check the [Mapbox Documentation](https://docs.mapbox.com/)
- Check the [Cloudinary Documentation](https://cloudinary.com/documentation)
- Read the [Next.js Documentation](https://nextjs.org/docs)
- Review the [shadcn/ui Components](https://ui.shadcn.com/)

## Production Checklist

Before deploying to production:

- [ ] Change all `localhost` URLs to production domains
- [ ] Use production Mapbox token
- [ ] Enable Mapbox URL restrictions
- [ ] Use HTTPS for all URLs
- [ ] Set `NODE_ENV=production`
- [ ] Enable CORS only for production domain
- [ ] Review security headers
- [ ] Set up error monitoring (Sentry, etc.)
- [ ] Configure CDN for images
- [ ] Set up analytics
- [ ] Test all features in production domain
- [ ] Create database backups
- [ ] Monitor API usage and rate limits
