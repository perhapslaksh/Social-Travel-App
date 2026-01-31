'use client';

import { Heart, MessageCircle, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import type { ReviewWithUser } from '@/lib/types';

interface ReviewCardProps {
  review: ReviewWithUser;
  onLike?: () => void;
  onReply?: () => void;
  isLiked?: boolean;
}

export const ReviewCard = ({
  review,
  onLike,
  onReply,
  isLiked = false,
}: ReviewCardProps) => {
  const tags = review.tags || [];

  return (
    <div className="space-y-4 rounded-lg border border-border bg-card p-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Avatar className="h-10 w-10">
          <AvatarImage src={review.user.avatar || "/placeholder.svg"} />
          <AvatarFallback>
            {review.user.username.substring(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-foreground truncate">
            {review.user.username}
          </div>
          <div className="text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(review.createdAt), {
              addSuffix: true,
            })}
          </div>
        </div>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-2">
        <div className="flex items-center">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={`text-lg ${
                i < review.rating ? 'text-accent' : 'text-muted-foreground'
              }`}
            >
              ★
            </span>
          ))}
        </div>
        <span className="text-sm font-semibold text-foreground">
          {review.rating}/5
        </span>
      </div>

      {/* Review Text */}
      <p className="text-sm text-foreground leading-relaxed">{review.text}</p>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      )}

      {/* Photos */}
      {review.photos && review.photos.length > 0 && (
        <div className="grid gap-2 grid-cols-3">
          {review.photos.slice(0, 3).map((photo, i) => (
            <div
              key={i}
              className="aspect-square rounded-lg overflow-hidden bg-muted"
            >
              <img
                src={photo || "/placeholder.svg"}
                alt={`Review photo ${i + 1}`}
                className="h-full w-full object-cover hover:scale-105 transition-transform cursor-pointer"
              />
            </div>
          ))}
          {review.photos.length > 3 && (
            <div className="relative aspect-square rounded-lg overflow-hidden bg-muted flex items-center justify-center">
              <div className="text-sm font-semibold text-foreground">
                +{review.photos.length - 3}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 text-xs text-muted-foreground pt-2 border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          onClick={onLike}
          className={`gap-1 h-8 px-2 ${
            isLiked ? 'text-accent' : ''
          }`}
        >
          <Heart
            className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`}
          />
          <span>{review.likes}</span>
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onReply}
          className="gap-1 h-8 px-2"
        >
          <MessageCircle className="h-4 w-4" />
          Reply
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1 h-8 px-2 ml-auto"
        >
          <Share2 className="h-4 w-4" />
          Share
        </Button>
      </div>
    </div>
  );
};
