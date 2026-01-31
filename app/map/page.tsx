'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { WorldMap } from '@/components/map/world-map';
import { PlaceSearch } from '@/components/map/place-search';
import { PlaceDetailsCard } from '@/components/map/place-details-card';
import { Button } from '@/components/ui/button';
import { MapPin, Menu, Plus } from 'lucide-react';
import Link from 'next/link';
import type { Place } from '@/lib/types';

export default function MapPage() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();
  const [places, setPlaces] = useState<Place[]>([]);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [userBookmarks, setUserBookmarks] = useState<string[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showPlaceForm, setShowPlaceForm] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Load sample places (in production, fetch from API)
  useEffect(() => {
    const samplePlaces: Place[] = [
      {
        _id: '1',
        name: 'Eiffel Tower',
        coordinates: { latitude: 48.8584, longitude: 2.2945 },
        city: 'Paris',
        country: 'France',
        description: 'Iconic iron lattice tower',
        averageRating: 4.7,
        reviewCount: 1200,
        bookmarkCount: 5000,
        category: 'landmark',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        _id: '2',
        name: 'Statue of Liberty',
        coordinates: { latitude: 40.6892, longitude: -74.0445 },
        city: 'New York',
        country: 'USA',
        description: 'Symbol of freedom',
        averageRating: 4.5,
        reviewCount: 2100,
        bookmarkCount: 8000,
        category: 'landmark',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        _id: '3',
        name: 'Tokyo Tower',
        coordinates: { latitude: 35.6762, longitude: 139.7394 },
        city: 'Tokyo',
        country: 'Japan',
        description: 'Red tower with city views',
        averageRating: 4.6,
        reviewCount: 890,
        bookmarkCount: 3500,
        category: 'landmark',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        _id: '4',
        name: 'Big Ben',
        coordinates: { latitude: 51.4975, longitude: -0.1247 },
        city: 'London',
        country: 'UK',
        description: 'Historic clock tower',
        averageRating: 4.4,
        reviewCount: 1500,
        bookmarkCount: 6000,
        category: 'landmark',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        _id: '5',
        name: 'Christ the Redeemer',
        coordinates: { latitude: -22.9519, longitude: -43.2105 },
        city: 'Rio de Janeiro',
        country: 'Brazil',
        description: 'Massive statue overlooking the city',
        averageRating: 4.8,
        reviewCount: 2200,
        bookmarkCount: 7500,
        category: 'landmark',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        _id: '6',
        name: 'Colosseum',
        coordinates: { latitude: 41.8902, longitude: 12.4924 },
        city: 'Rome',
        country: 'Italy',
        description: 'Ancient Roman amphitheater',
        averageRating: 4.7,
        reviewCount: 3100,
        bookmarkCount: 9000,
        category: 'historical',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    setPlaces(samplePlaces);
    // In production: setUserBookmarks(user?.bookmarkIds || []);
  }, [user]);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <main className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <div
        className={`flex flex-col border-r border-border bg-card transition-all duration-300 ${
          sidebarOpen ? 'w-80' : 'w-0'
        }`}
      >
        {sidebarOpen && (
          <div className="flex flex-col h-full overflow-hidden">
            {/* Header */}
            <div className="border-b border-border p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-foreground">TravelMap</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSidebarOpen(false)}
                >
                  ✕
                </Button>
              </div>

              {/* Search */}
              <PlaceSearch
                onSelectPlace={(place) => {
                  const newPlace: Place = {
                    _id: Date.now().toString(),
                    name: place.name,
                    coordinates: {
                      latitude: place.latitude,
                      longitude: place.longitude,
                    },
                    city: place.city,
                    averageRating: 0,
                    reviewCount: 0,
                    bookmarkCount: 0,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                  };
                  setPlaces([...places, newPlace]);
                  setSelectedPlace(newPlace);
                }}
              />
            </div>

            {/* Place Details */}
            <div className="flex-1 overflow-y-auto">
              {selectedPlace ? (
                <PlaceDetailsCard
                  place={selectedPlace}
                  isBookmarked={userBookmarks.includes(selectedPlace._id)}
                  onBookmark={() => {
                    if (userBookmarks.includes(selectedPlace._id)) {
                      setUserBookmarks(
                        userBookmarks.filter((id) => id !== selectedPlace._id)
                      );
                    } else {
                      setUserBookmarks([...userBookmarks, selectedPlace._id]);
                    }
                  }}
                  onReview={() => setShowPlaceForm(true)}
                />
              ) : (
                <div className="p-4 text-center text-muted-foreground">
                  <p>Click on a pin or search for a place</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Map */}
      <div className="flex-1 flex flex-col relative">
        {/* Top Bar */}
        <div className="border-b border-border bg-card p-4 flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <Button
            size="sm"
            className="ml-auto gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" />
            New Place
          </Button>
          <Link href="/profile">
            <Button variant="ghost" size="sm">
              Profile
            </Button>
          </Link>
        </div>

        {/* Map Container */}
        <WorldMap
          places={places}
          selectedPlace={selectedPlace}
          onPlaceClick={setSelectedPlace}
          userBookmarks={userBookmarks}
        />
      </div>
    </main>
  );
}
