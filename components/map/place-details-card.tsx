'use client';

import { Heart, MapPin, Star, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Place } from '@/lib/types';

interface PlaceDetailsCardProps {
  place: Place;
  isBookmarked?: boolean;
  onBookmark?: () => void;
  onReview?: () => void;
}

export const PlaceDetailsCard = ({
  place,
  isBookmarked = false,
  onBookmark,
  onReview,
}: PlaceDetailsCardProps) => {
  return (
    <div className="space-y-4 p-4">
      {/* Header */}
      <div>
        <h3 className="text-xl font-semibold text-foreground text-balance">
          {place.name}
        </h3>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
          <MapPin className="h-4 w-4" />
          <span>
            {place.city}
            {place.country && `, ${place.country}`}
          </span>
        </div>
      </div>

      {/* Rating & Stats */}
      <div className="space-y-3 py-3 border-y border-border">
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.round(place.averageRating)
                    ? 'fill-accent text-accent'
                    : 'text-muted-foreground'
                }`}
              />
            ))}
          </div>
          <span className="font-semibold text-foreground">
            {place.averageRating.toFixed(1)}
          </span>
          <span className="text-sm text-muted-foreground">
            ({place.reviewCount} reviews)
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-muted-foreground">Bookmarks</div>
            <div className="font-semibold text-foreground">
              {place.bookmarkCount}
            </div>
          </div>
          <div>
            <div className="text-muted-foreground">Reviews</div>
            <div className="font-semibold text-foreground">
              {place.reviewCount}
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      {place.description && (
        <p className="text-sm text-muted-foreground">{place.description}</p>
      )}

      {/* Category */}
      {place.category && (
        <div className="flex gap-2">
          <Badge variant="secondary">{place.category}</Badge>
        </div>
      )}

      {/* Actions */}
      <div className="space-y-2 pt-4 border-t border-border">
        <Button
          onClick={onBookmark}
          className={`w-full gap-2 ${
            isBookmarked
              ? 'bg-accent text-accent-foreground hover:bg-accent/90'
              : 'bg-primary text-primary-foreground hover:bg-primary/90'
          }`}
        >
          <Heart
            className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`}
          />
          {isBookmarked ? 'Bookmarked' : 'Bookmark'}
        </Button>

        <Button
          onClick={onReview}
          variant="outline"
          className="w-full gap-2 border-border bg-transparent"
        >
          <MessageCircle className="h-4 w-4" />
          Write Review
        </Button>
      </div>
    </div>
  );
};
