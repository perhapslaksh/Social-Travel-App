'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { ProfileHeader } from '@/components/profile/profile-header';
import { ProfileTabs } from '@/components/profile/profile-tabs';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { UserProfile, Place, Review, TravelList } from '@/lib/types';

export default function ProfilePage() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const userId = searchParams.get('id');

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [bookmarks, setBookmarks] = useState<Place[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [lists, setLists] = useState<TravelList[]>([]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [isLoadingFollow, setIsLoadingFollow] = useState(false);

  const isOwnProfile = !userId || userId === user?._id;

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Load profile data
  useEffect(() => {
    const loadProfile = async () => {
      setIsLoadingProfile(true);
      try {
        if (isOwnProfile && user) {
          // Load own profile
          setProfile({
            _id: user._id,
            username: user.username,
            bio: 'Travel enthusiast and adventure seeker',
            avatar: user.avatar,
            followerCount: user.followers?.length || 0,
            followingCount: user.following?.length || 0,
            reviewCount: 5, // Sample data
            bookmarkCount: 12, // Sample data
            isPrivate: user.isPrivate,
          });
        } else if (userId) {
          // Load other user's profile (simulated)
          setProfile({
            _id: userId,
            username: `Traveler ${userId.substring(0, 4)}`,
            bio: 'Exploring the world one place at a time',
            avatar: undefined,
            followerCount: 234,
            followingCount: 156,
            reviewCount: 32,
            bookmarkCount: 87,
            isPrivate: false,
          });
        }

        // Load sample data
        setBookmarks([
          {
            _id: '1',
            name: 'Eiffel Tower',
            coordinates: { latitude: 48.8584, longitude: 2.2945 },
            city: 'Paris',
            country: 'France',
            averageRating: 4.7,
            reviewCount: 1200,
            bookmarkCount: 5000,
            createdAt: new Date(),
            updatedAt: new Date(),
          },
          {
            _id: '2',
            name: 'Statue of Liberty',
            coordinates: { latitude: 40.6892, longitude: -74.0445 },
            city: 'New York',
            country: 'USA',
            averageRating: 4.5,
            reviewCount: 2100,
            bookmarkCount: 8000,
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        ]);

        setReviews([
          {
            _id: '1',
            userId: user?._id || '',
            placeId: '1',
            rating: 5,
            text: 'Absolutely stunning! Worth every penny. The views at sunset are incredible.',
            tags: ['romantic', 'photography'],
            photos: [],
            likes: 42,
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        ]);

        setLists([
          {
            _id: '1',
            userId: user?._id || '',
            name: 'My Europe Trip 2026',
            description: 'Places to visit on my dream Europe tour',
            placeIds: ['1', '2', '3'],
            coverPhoto: undefined,
            isPrivate: false,
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        ]);
      } catch (error) {
        console.error('[v0] Profile load error:', error);
      } finally {
        setIsLoadingProfile(false);
      }
    };

    if (!isLoading) {
      loadProfile();
    }
  }, [isLoading, isOwnProfile, user, userId]);

  const handleFollowClick = async () => {
    if (!userId) return;

    setIsLoadingFollow(true);
    try {
      // API call would go here
      // await api.users.follow(userId);
      setIsFollowing(!isFollowing);
    } catch (error) {
      console.error('[v0] Follow error:', error);
    } finally {
      setIsLoadingFollow(false);
    }
  };

  if (isLoading || isLoadingProfile || !profile) {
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
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2">
          <Link href="/map">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
        </div>
      </div>

      {/* Profile Content */}
      <div className="max-w-5xl mx-auto">
        <ProfileHeader
          profile={profile}
          isOwnProfile={isOwnProfile}
          isFollowing={isFollowing}
          onFollowClick={handleFollowClick}
          isLoadingFollow={isLoadingFollow}
        />
        <ProfileTabs
          bookmarks={bookmarks}
          reviews={reviews}
          lists={lists}
          isLoading={isLoadingProfile}
        />
      </div>
    </main>
  );
}
