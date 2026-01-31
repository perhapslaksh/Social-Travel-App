'use client';

import React from "react"

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Star, X, Loader } from 'lucide-react';
import { toast } from 'sonner';
import { uploadToCloudinary } from '@/lib/cloudinary';
import type { Place } from '@/lib/types';

const reviewSchema = z.object({
  rating: z.number().min(1, 'Please select a rating').max(5),
  text: z
    .string()
    .min(10, 'Review must be at least 10 characters')
    .max(500, 'Review must be less than 500 characters'),
  tags: z.string().default(''),
});

type ReviewFormValues = z.infer<typeof reviewSchema>;

interface ReviewFormProps {
  place: Place;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onSubmit?: (data: ReviewFormValues & { photos: File[] }) => Promise<void>;
}

export const ReviewForm = ({
  place,
  open = false,
  onOpenChange,
  onSubmit,
}: ReviewFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const [photos, setPhotos] = useState<File[]>([]);
  const [uploadProgress, setUploadProgress] = useState<Record<number, boolean>>({});

  const form = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: 0,
      text: '',
      tags: '',
    },
  });

  const handleSubmit = async (data: ReviewFormValues) => {
    if (photos.length === 0) {
      toast.info('Add at least one photo to your review');
      return;
    }

    setIsLoading(true);
    try {
      // Upload photos to Cloudinary first
      const uploadPromises = photos.map(async (photo, index) => {
        setUploadProgress((prev) => ({ ...prev, [index]: true }));
        try {
          const url = await uploadToCloudinary(photo, 'travelmap/reviews');
          setUploadProgress((prev) => ({ ...prev, [index]: false }));
          return url;
        } catch (error) {
          setUploadProgress((prev) => ({ ...prev, [index]: false }));
          throw error;
        }
      });

      const photoUrls = await Promise.all(uploadPromises);

      if (onSubmit) {
        // Pass URLs instead of File objects
        await onSubmit({
          ...data,
          photos: photoUrls.map((url) => {
            const file = new File([url], 'photo', { type: 'text/plain' });
            return file;
          }),
        });
      }

      form.reset();
      setPhotos([]);
      setUploadProgress({});
      toast.success('Review posted!');
      onOpenChange?.(false);
    } catch (error: any) {
      toast.error(error.message || 'Failed to post review');
      console.error('[v0] Review submission error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (photos.length + files.length > 5) {
      toast.error('Maximum 5 photos allowed');
      return;
    }

    // Validate file sizes (max 5MB each)
    const validFiles = files.filter((file) => {
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} is too large (max 5MB)`);
        return false;
      }
      return true;
    });

    setPhotos([...photos, ...validFiles]);
  };

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
    setUploadProgress((prev) => {
      const newProgress = { ...prev };
      delete newProgress[index];
      return newProgress;
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Review {place.name}</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6"
          >
            {/* Rating */}
            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Rating</FormLabel>
                  <FormControl>
                    <div className="flex gap-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => field.onChange(i + 1)}
                          onMouseEnter={() => setHoverRating(i + 1)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="transition-transform hover:scale-110"
                        >
                          <Star
                            className={`h-6 w-6 ${
                              (hoverRating || field.value) > i
                                ? 'fill-accent text-accent'
                                : 'text-muted-foreground'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Review Text */}
            <FormField
              control={form.control}
              name="text"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Review</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Share your experience..."
                      {...field}
                      disabled={isLoading}
                      rows={4}
                    />
                  </FormControl>
                  <FormDescription>
                    {field.value.length}/500 characters
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Tags */}
            <FormField
              control={form.control}
              name="tags"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tags</FormLabel>
                  <FormControl>
                    <input
                      type="text"
                      placeholder="e.g., cozy, romantic, budget-friendly"
                      {...field}
                      disabled={isLoading}
                      className="w-full px-3 py-2 bg-input border border-input rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </FormControl>
                  <FormDescription>
                    Separate tags with commas
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Photos */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Photos ({photos.length}/5)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {photos.map((photo, index) => (
                  <div
                    key={index}
                    className="relative w-full aspect-square rounded-lg overflow-hidden bg-muted"
                  >
                    <img
                      src={URL.createObjectURL(photo) || "/placeholder.svg"}
                      alt={`Photo ${index + 1}`}
                      className={`h-full w-full object-cover ${
                        uploadProgress[index] ? 'opacity-50' : ''
                      }`}
                    />
                    {uploadProgress[index] && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <Loader className="h-4 w-4 animate-spin text-foreground" />
                      </div>
                    )}
                    {!uploadProgress[index] && (
                      <button
                        type="button"
                        onClick={() => removePhoto(index)}
                        className="absolute top-1 right-1 p-1 bg-destructive rounded-full hover:bg-destructive/90"
                      >
                        <X className="h-3 w-3 text-destructive-foreground" />
                      </button>
                    )}
                  </div>
                ))}

                {photos.length < 5 && !isLoading && (
                  <label className="w-full aspect-square rounded-lg border-2 border-dashed border-border hover:border-primary cursor-pointer flex items-center justify-center transition-colors">
                    <span className="text-2xl">+</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                      disabled={isLoading}
                    />
                  </label>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange?.(false)}
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={isLoading}
              >
                {isLoading ? 'Posting...' : 'Post Review'}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
