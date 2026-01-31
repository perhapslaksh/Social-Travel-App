'use client';

import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import { config } from '@/lib/config';
import type { Place } from '@/lib/types';
import 'mapbox-gl/dist/mapbox-gl.css';

interface WorldMapProps {
  places: Place[];
  selectedPlace?: Place | null;
  onPlaceClick?: (place: Place) => void;
  onMapClick?: (coordinates: { latitude: number; longitude: number }) => void;
  userBookmarks?: string[]; // place IDs that user has bookmarked
}

export const WorldMap = ({
  places,
  selectedPlace,
  onPlaceClick,
  onMapClick,
  userBookmarks = [],
}: WorldMapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markers = useRef<mapboxgl.Marker[]>([]);

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current || !config.MAPBOX_TOKEN) return;

    mapboxgl.accessToken = config.MAPBOX_TOKEN;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [0, 20],
      zoom: 2,
      pitch: 0,
      bearing: 0,
    });

    const navigationControl = new mapboxgl.NavigationControl();
    map.current.addControl(navigationControl, 'top-right');

    // Handle map clicks for adding new places
    map.current.on('click', (e) => {
      if (onMapClick) {
        onMapClick({
          latitude: e.lngLat.lat,
          longitude: e.lngLat.lng,
        });
      }
    });

    return () => {
      map.current?.remove();
    };
  }, [onMapClick]);

  // Update markers when places change
  useEffect(() => {
    if (!map.current) return;

    // Clear existing markers
    markers.current.forEach((marker) => marker.remove());
    markers.current = [];

    // Add new markers
    places.forEach((place) => {
      const isBookmarked = userBookmarks.includes(place._id);

      const el = document.createElement('div');
      el.className = 'w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all hover:scale-110';

      if (selectedPlace?._id === place._id) {
        el.className += ' bg-primary scale-110 shadow-lg';
      } else if (isBookmarked) {
        el.className += ' bg-accent';
      } else {
        el.className += ' bg-secondary';
      }

      el.innerHTML = `
        <svg class="w-5 h-5 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
          <path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 107.753 1.977A4.5 4.5 0 1113.5 13H11V9.413l1.293 1.293a1 1 0 001.414-1.414l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13H5.5z" />
        </svg>
      `;

      const marker = new mapboxgl.Marker({ element: el })
        .setLngLat([place.coordinates.longitude, place.coordinates.latitude])
        .addTo(map.current!);

      el.addEventListener('click', () => {
        if (onPlaceClick) {
          onPlaceClick(place);
        }
      });

      markers.current.push(marker);
    });
  }, [places, selectedPlace, userBookmarks, onPlaceClick]);

  // Pan to selected place
  useEffect(() => {
    if (map.current && selectedPlace) {
      map.current.flyTo({
        center: [
          selectedPlace.coordinates.longitude,
          selectedPlace.coordinates.latitude,
        ],
        zoom: 8,
        duration: 1000,
      });
    }
  }, [selectedPlace]);

  return (
    <div
      ref={mapContainer}
      className="relative h-full w-full rounded-lg border border-border overflow-hidden"
    />
  );
};
