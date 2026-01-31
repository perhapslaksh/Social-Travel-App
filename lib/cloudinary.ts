import { config } from './config';

export interface CloudinaryUploadResponse {
  public_id: string;
  url: string;
  secure_url: string;
  width: number;
  height: number;
  bytes: number;
  format: string;
  error?: {
    message: string;
  };
}

/**
 * Upload a file to Cloudinary
 */
export const uploadToCloudinary = async (
  file: File,
  folder: string = 'travelmap'
): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', config.CLOUDINARY_UPLOAD_PRESET);
  formData.append('folder', folder);

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${config.CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    const data: CloudinaryUploadResponse = await response.json();

    if (data.error) {
      throw new Error(data.error.message);
    }

    return data.secure_url;
  } catch (error: any) {
    console.error('[v0] Cloudinary upload error:', error);
    throw new Error(
      error.message || 'Failed to upload image to cloud storage'
    );
  }
};

/**
 * Upload multiple files to Cloudinary in parallel
 */
export const uploadMultipleToCloudinary = async (
  files: File[],
  folder: string = 'travelmap'
): Promise<string[]> => {
  try {
    const uploadPromises = files.map((file) =>
      uploadToCloudinary(file, folder)
    );
    const urls = await Promise.all(uploadPromises);
    return urls;
  } catch (error) {
    console.error('[v0] Multiple upload error:', error);
    throw error;
  }
};

/**
 * Optimize image URL for different sizes
 */
export const optimizeImageUrl = (
  url: string,
  width?: number,
  height?: number,
  quality: 'auto' | 'low' | 'medium' | 'high' = 'auto'
): string => {
  if (!url.includes('cloudinary.com')) {
    return url;
  }

  const parts = url.split('/upload/');
  if (parts.length !== 2) {
    return url;
  }

  const transformations = [];

  if (width) {
    transformations.push(`w_${width}`);
  }

  if (height) {
    transformations.push(`h_${height}`);
  }

  if (width || height) {
    transformations.push('c_fill');
  }

  transformations.push(`q_${quality}`);
  transformations.push('f_auto');

  const transform = transformations.join(',');
  return `${parts[0]}/upload/${transform}/${parts[1]}`;
};
