'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Map, MessageSquare, FolderOpen } from 'lucide-react';
import type { Place, Review, TravelList } from '@/lib/types';

interface ProfileTabsProps {
  bookmarks?: Place[];
  reviews?: Review[];
  lists?: TravelList[];
  isLoading?: boolean;
}

export const ProfileTabs = ({
  bookmarks = [],
  reviews = [],
  lists = [],
  isLoading = false,
}: ProfileTabsProps) => {
  const [activeTab, setActiveTab] = useState('map');

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent h-auto gap-0">
        <TabsTrigger
          value="map"
          className="rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:bg-transparent px-4 py-3"
        >
          <Map className="h-4 w-4 mr-2" />
          Map ({bookmarks.length})
        </TabsTrigger>
        <TabsTrigger
          value="reviews"
          className="rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:bg-transparent px-4 py-3"
        >
          <MessageSquare className="h-4 w-4 mr-2" />
          Reviews ({reviews.length})
        </TabsTrigger>
        <TabsTrigger
          value="lists"
          className="rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:bg-transparent px-4 py-3"
        >
          <FolderOpen className="h-4 w-4 mr-2" />
          Lists ({lists.length})
        </TabsTrigger>
      </TabsList>

      <TabsContent value="map" className="p-6">
        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">
            Loading...
          </div>
        ) : bookmarks.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            No bookmarks yet
          </div>
        ) : (
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {bookmarks.map((bookmark) => (
              <div
                key={bookmark._id}
                className="rounded-lg border border-border bg-card p-4 hover:shadow-md transition-shadow"
              >
                <h3 className="font-semibold text-foreground">
                  {bookmark.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {bookmark.city}
                  {bookmark.country && `, ${bookmark.country}`}
                </p>
                <div className="flex items-center gap-2 mt-2 text-sm">
                  <span className="text-accent">★ {bookmark.averageRating.toFixed(1)}</span>
                  <span className="text-muted-foreground">
                    ({bookmark.reviewCount})
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </TabsContent>

      <TabsContent value="reviews" className="p-6">
        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">
            Loading...
          </div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            No reviews yet
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div
                key={review._id}
                className="rounded-lg border border-border bg-card p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">
                    Place #{review.placeId}
                  </h3>
                  <div className="flex items-center text-accent">
                    {'★'.repeat(review.rating)}
                    <span className="text-sm text-muted-foreground ml-1">
                      {review.rating}/5
                    </span>
                  </div>
                </div>
                <p className="text-sm text-foreground">{review.text}</p>
                {review.tags && review.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {review.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-secondary text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </TabsContent>

      <TabsContent value="lists" className="p-6">
        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">
            Loading...
          </div>
        ) : lists.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            No lists yet
          </div>
        ) : (
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {lists.map((list) => (
              <div
                key={list._id}
                className="rounded-lg border border-border bg-card p-4 hover:shadow-md transition-shadow"
              >
                {list.coverPhoto && (
                  <div className="w-full h-32 rounded-lg overflow-hidden mb-3 bg-muted">
                    <img
                      src={list.coverPhoto || "/placeholder.svg"}
                      alt={list.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <h3 className="font-semibold text-foreground">{list.name}</h3>
                {list.description && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {list.description}
                  </p>
                )}
                <div className="text-xs text-muted-foreground mt-2">
                  {list.placeIds.length} places
                </div>
              </div>
            ))}
          </div>
        )}
      </TabsContent>
    </Tabs>
  );
};
