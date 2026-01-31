'use client';

import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MapPin, Users, MessageSquare, Settings } from 'lucide-react';
import Link from 'next/link';
import type { UserProfile } from '@/lib/types';

interface ProfileHeaderProps {
  profile: UserProfile;
  isOwnProfile?: boolean;
  isFollowing?: boolean;
  onFollowClick?: () => void;
  onSettingsClick?: () => void;
  isLoadingFollow?: boolean;
}

export const ProfileHeader = ({
  profile,
  isOwnProfile = false,
  isFollowing = false,
  onFollowClick,
  onSettingsClick,
  isLoadingFollow = false,
}: ProfileHeaderProps) => {
  return (
    <div className="border-b border-border bg-card p-6 space-y-6">
      {/* Top Section */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src={profile.avatar || "/placeholder.svg"} />
            <AvatarFallback>
              {profile.username.substring(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-foreground">
              {profile.username}
            </h1>
            {profile.bio && (
              <p className="text-muted-foreground text-sm">{profile.bio}</p>
            )}
            {profile.isPrivate && (
              <Badge variant="secondary" className="text-xs">
                Private Account
              </Badge>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          {isOwnProfile ? (
            <Button
              variant="outline"
              size="sm"
              onClick={onSettingsClick}
              className="gap-2 border-border bg-transparent"
            >
              <Settings className="h-4 w-4" />
              Settings
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={onFollowClick}
              disabled={isLoadingFollow}
              className={`gap-2 ${
                isFollowing
                  ? 'bg-secondary text-secondary-foreground hover:bg-secondary/90'
                  : 'bg-primary text-primary-foreground hover:bg-primary/90'
              }`}
            >
              <Users className="h-4 w-4" />
              {isFollowing ? 'Following' : 'Follow'}
            </Button>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="space-y-1">
          <div className="text-2xl font-bold text-foreground">
            {profile.bookmarkCount}
          </div>
          <div className="text-xs text-muted-foreground">Bookmarks</div>
        </div>
        <div className="space-y-1">
          <div className="text-2xl font-bold text-foreground">
            {profile.reviewCount}
          </div>
          <div className="text-xs text-muted-foreground">Reviews</div>
        </div>
        <div className="space-y-1">
          <div className="text-2xl font-bold text-foreground">
            {profile.followerCount}
          </div>
          <div className="text-xs text-muted-foreground">Followers</div>
        </div>
        <div className="space-y-1">
          <div className="text-2xl font-bold text-foreground">
            {profile.followingCount}
          </div>
          <div className="text-xs text-muted-foreground">Following</div>
        </div>
      </div>
    </div>
  );
};
