'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MapPin, Compass, User, LogOut } from 'lucide-react';

export const AppNav = () => {
  const pathname = usePathname();
  const { user, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return null;
  }

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="border-b border-border bg-card sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Logo & Brand */}
        <Link href="/map" className="flex items-center gap-2 hover:opacity-80">
          <MapPin className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-foreground">TravelMap</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden sm:flex items-center gap-1">
          <Link href="/map">
            <Button
              variant="ghost"
              className={isActive('/map') ? 'bg-secondary' : ''}
            >
              <MapPin className="h-4 w-4 mr-2" />
              Map
            </Button>
          </Link>
          <Link href="/feed">
            <Button
              variant="ghost"
              className={isActive('/feed') ? 'bg-secondary' : ''}
            >
              <Compass className="h-4 w-4 mr-2" />
              Discover
            </Button>
          </Link>
        </div>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-2">
              <Avatar className="h-6 w-6">
                <AvatarImage src={user?.avatar || "/placeholder.svg"} />
                <AvatarFallback>
                  {user?.username.substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <span className="hidden sm:inline text-sm font-medium">
                {user?.username}
              </span>
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem disabled className="font-semibold">
              {user?.username}
            </DropdownMenuItem>
            <DropdownMenuSeparator />

            <Link href="/profile">
              <DropdownMenuItem>
                <User className="h-4 w-4 mr-2" />
                <span>My Profile</span>
              </DropdownMenuItem>
            </Link>

            <Link href="/map">
              <DropdownMenuItem>
                <MapPin className="h-4 w-4 mr-2" />
                <span>My Map</span>
              </DropdownMenuItem>
            </Link>

            <Link href="/feed">
              <DropdownMenuItem>
                <Compass className="h-4 w-4 mr-2" />
                <span>Discover</span>
              </DropdownMenuItem>
            </Link>

            <DropdownMenuSeparator />

            <DropdownMenuItem onClick={logout} className="text-destructive">
              <LogOut className="h-4 w-4 mr-2" />
              <span>Sign Out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Mobile Menu */}
        <div className="sm:hidden flex items-center gap-1">
          <Link href="/map">
            <Button
              variant="ghost"
              size="sm"
              className={isActive('/map') ? 'bg-secondary' : ''}
            >
              <MapPin className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/feed">
            <Button
              variant="ghost"
              size="sm"
              className={isActive('/feed') ? 'bg-secondary' : ''}
            >
              <Compass className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};
