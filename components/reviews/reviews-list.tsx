'use client';

import { useState } from 'react';
import { ReviewCard } from './review-card';
import { Button } from '@/components/ui/button';
import { Loader } from 'lucide-react';
import type { ReviewWithUser } from '@/lib/types';

interface ReviewsListProps {
  reviews: ReviewWithUser[];
  isLoading?: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
  onLike?: (reviewId: string) => void;
  onReply?: (reviewId: string) => void;
  likedReviewIds?: string[];
}

export const ReviewsList = ({
  reviews,
  isLoading = false,
  hasMore = false,
  onLoadMore,
  onLike,
  onReply,
  likedReviewIds = [],
}: ReviewsListProps) => {
  const [expandedReplies, setExpandedReplies] = useState<Set<string>>(
    new Set()
  );

  if (reviews.length === 0 && !isLoading) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No reviews yet. Be the first!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <ReviewCard
          key={review._id}
          review={review}
          onLike={() => onLike?.(review._id)}
          onReply={() => {
            setExpandedReplies((prev) => {
              const newSet = new Set(prev);
              if (newSet.has(review._id)) {
                newSet.delete(review._id);
              } else {
                newSet.add(review._id);
              }
              return newSet;
            });
            onReply?.(review._id);
          }}
          isLiked={likedReviewIds.includes(review._id)}
        />
      ))}

      {isLoading && (
        <div className="flex items-center justify-center py-8">
          <Loader className="h-5 w-5 animate-spin text-muted-foreground" />
        </div>
      )}

      {hasMore && !isLoading && (
        <Button
          variant="outline"
          className="w-full border-border bg-transparent"
          onClick={onLoadMore}
        >
          Load More Reviews
        </Button>
      )}
    </div>
  );
};
