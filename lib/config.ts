// Environment configuration
export const config = {
  // API Configuration
  API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
  
  // Mapbox Configuration
  MAPBOX_TOKEN: process.env.NEXT_PUBLIC_MAPBOX_TOKEN || '',
  
  // Cloudinary Configuration
  CLOUDINARY_CLOUD_NAME: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || '',
  CLOUDINARY_UPLOAD_PRESET: process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || '',
  
  // Auth Configuration
  JWT_SECRET: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
  
  // App Configuration
  APP_NAME: 'TravelMap',
  APP_URL: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
};

export const validateConfig = (): string[] => {
  const errors: string[] = [];

  if (!config.MAPBOX_TOKEN) {
    errors.push('NEXT_PUBLIC_MAPBOX_TOKEN is required');
  }

  if (!config.CLOUDINARY_CLOUD_NAME) {
    errors.push('NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is required');
  }

  if (!config.CLOUDINARY_UPLOAD_PRESET) {
    errors.push('NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET is required');
  }

  return errors;
};
