'use client';

import { Heart, MessageCircle, Share2, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import Link from 'next/link';
import type { FeedItem } from '@/lib/types';

interface FeedItemProps {
  item: FeedItem;
  onLike?: () => void;
  isLiked?: boolean;
}

export const FeedItemComponent = ({
  item,
  onLike,
  isLiked = false,
}: FeedItemProps) => {
  const typeLabel = item.type === 'review' ? 'wrote a review' : 'bookmarked';

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-border">
        <Link href={`/profile?id=${item.userId}`}>
          <div className="flex items-center gap-3 cursor-pointer hover:opacity-80">
            <Avatar className="h-10 w-10">
              <AvatarImage src={item.userAvatar || "/placeholder.svg"} />
              <AvatarFallback>
                {item.userName.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="font-semibold text-foreground text-sm">
                {item.userName}
              </div>
              <div className="text-xs text-muted-foreground">
                {typeLabel}
              </div>
            </div>
          </div>
        </Link>
        <div className="text-xs text-muted-foreground">
          {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Place Info */}
        <Link href={`/place/${item.placeId}`}>
          <div className="flex items-center gap-2 text-primary hover:underline cursor-pointer">
            <MapPin className="h-4 w-4" />
            <span className="font-semibold">{item.placeName}</span>
          </div>
        </Link>

        {/* Rating (if review) */}
        {item.type === 'review' && item.rating && (
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={`text-lg ${
                    i < item.rating! ? 'text-accent' : 'text-muted-foreground'
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="text-sm font-semibold text-foreground">
              {item.rating}/5
            </span>
          </div>
        )}

        {/* Text Content */}
        {item.text && (
          <p className="text-sm text-foreground leading-relaxed line-clamp-3">
            {item.text}
          </p>
        )}

        {/* Photos */}
        {item.photoUrls && item.photoUrls.length > 0 && (
          <div className="grid gap-2 grid-cols-2 sm:grid-cols-3">
            {item.photoUrls.slice(0, 3).map((photo, i) => (
              <div
                key={i}
                className="aspect-square rounded-lg overflow-hidden bg-muted"
              >
                <img
                  src={photo || "/placeholder.svg"}
                  alt={`${item.placeName} photo ${i + 1}`}
                  className="h-full w-full object-cover hover:scale-105 transition-transform cursor-pointer"
                />
              </div>
            ))}
            {item.photoUrls.length > 3 && (
              <div className="relative aspect-square rounded-lg overflow-hidden bg-muted flex items-center justify-center">
                <div className="text-sm font-semibold text-foreground">
                  +{item.photoUrls.length - 3}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="px-4 py-3 border-t border-border flex gap-2 text-xs text-muted-foreground">
        <Button
          variant="ghost"
          size="sm"
          onClick={onLike}
          className={`gap-1 h-8 px-2 ${isLiked ? 'text-accent' : ''}`}
        >
          <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
          Like
        </Button>
        <Button variant="ghost" size="sm" className="gap-1 h-8 px-2">
          <MessageCircle className="h-4 w-4" />
          Reply
        </Button>
        <Button variant="ghost" size="sm" className="gap-1 h-8 px-2 ml-auto">
          <Share2 className="h-4 w-4" />
          Share
        </Button>
      </div>
    </div>
  );
};
