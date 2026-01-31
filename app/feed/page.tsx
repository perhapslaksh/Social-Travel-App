'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FeedItemComponent } from '@/components/feed/feed-item';
import { Button } from '@/components/ui/button';
import { Users, Compass, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { FeedItem } from '@/lib/types';

export default function FeedPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  const [followingFeed, setFollowingFeed] = useState<FeedItem[]>([]);
  const [discoverFeed, setDiscoverFeed] = useState<FeedItem[]>([]);
  const [activeTab, setActiveTab] = useState('following');
  const [isLoadingFeed, setIsLoadingFeed] = useState(true);
  const [likedItems, setLikedItems] = useState<Set<string>>(new Set());

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Load feed data
  useEffect(() => {
    const loadFeed = async () => {
      setIsLoadingFeed(true);
      try {
        // Simulated feed data - in production, fetch from API
        const sampleFeedItems: FeedItem[] = [
          {
            _id: '1',
            type: 'review',
            userId: 'user1',
            placeId: 'place1',
            placeName: 'Eiffel Tower',
            userName: 'Sarah Chen',
            userAvatar: undefined,
            rating: 5,
            text: 'Absolutely breathtaking! The sunset views are incredible. Went at golden hour and it was worth every moment. Highly recommend booking tickets in advance!',
            photoUrls: [
              'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500&h=500&fit=crop',
              'https://images.unsplash.com/photo-1569163139394-de4798aa62b1?w=500&h=500&fit=crop',
            ],
            createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
          },
          {
            _id: '2',
            type: 'bookmark',
            userId: 'user2',
            placeId: 'place2',
            placeName: 'Statue of Liberty',
            userName: 'Marcus Johnson',
            userAvatar: undefined,
            rating: undefined,
            text: undefined,
            photoUrls: [],
            createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
          },
          {
            _id: '3',
            type: 'review',
            userId: 'user3',
            placeId: 'place3',
            placeName: 'Tokyo Tower',
            userName: 'Emma Rodriguez',
            userAvatar: undefined,
            rating: 4,
            text: 'Amazing views of Tokyo at night! The tower is beautifully illuminated. Perfect spot for photography. Food in the restaurants is a bit pricey but worth it for the experience.',
            photoUrls: [
              'https://images.unsplash.com/photo-1540959375944-7049f642e9a0?w=500&h=500&fit=crop',
            ],
            createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
          },
          {
            _id: '4',
            type: 'review',
            userId: 'user4',
            placeId: 'place4',
            placeName: 'Colosseum',
            userName: 'Alex Thompson',
            userAvatar: undefined,
            rating: 5,
            text: 'Walking through history! The Colosseum is even more magnificent in person. The crowds can be intense, so I recommend going early in the morning. Bring water and comfortable shoes!',
            photoUrls: [
              'https://images.unsplash.com/photo-1552832860-cfee9e4a0016?w=500&h=500&fit=crop',
              'https://images.unsplash.com/photo-1552832860-cfee9e4a0016?w=500&h=500&fit=crop',
              'https://images.unsplash.com/photo-1552832860-cfee9e4a0016?w=500&h=500&fit=crop',
              'https://images.unsplash.com/photo-1552832860-cfee9e4a0016?w=500&h=500&fit=crop',
            ],
            createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
          },
        ];

        setFollowingFeed(sampleFeedItems);
        setDiscoverFeed(sampleFeedItems);
      } catch (error) {
        console.error('[v0] Feed load error:', error);
      } finally {
        setIsLoadingFeed(false);
      }
    };

    if (!isLoading) {
      loadFeed();
    }
  }, [isLoading]);

  const handleLike = (itemId: string) => {
    setLikedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  if (isLoading || isLoadingFeed) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/map">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-foreground">Discover</h1>
          </div>
        </div>
      </div>

      {/* Feed Tabs */}
      <div className="max-w-2xl mx-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent h-auto gap-0 px-4 sm:px-6 lg:px-8">
            <TabsTrigger
              value="following"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:bg-transparent px-4 py-3"
            >
              <Users className="h-4 w-4 mr-2" />
              Following
            </TabsTrigger>
            <TabsTrigger
              value="discover"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:bg-transparent px-4 py-3"
            >
              <Compass className="h-4 w-4 mr-2" />
              Discover
            </TabsTrigger>
          </TabsList>

          {/* Following Feed */}
          <TabsContent value="following" className="p-4 sm:p-6 lg:p-8 space-y-4">
            {followingFeed.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">
                  Start following people to see their updates
                </p>
                <Link href="/profile">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Find People to Follow
                  </Button>
                </Link>
              </div>
            ) : (
              followingFeed.map((item) => (
                <FeedItemComponent
                  key={item._id}
                  item={item}
                  onLike={() => handleLike(item._id)}
                  isLiked={likedItems.has(item._id)}
                />
              ))
            )}
          </TabsContent>

          {/* Discover Feed */}
          <TabsContent value="discover" className="p-4 sm:p-6 lg:p-8 space-y-4">
            {discoverFeed.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No content available</p>
              </div>
            ) : (
              discoverFeed.map((item) => (
                <FeedItemComponent
                  key={item._id}
                  item={item}
                  onLike={() => handleLike(item._id)}
                  isLiked={likedItems.has(item._id)}
                />
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
