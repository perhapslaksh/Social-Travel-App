'use client';

import { useEffect, useState, useRef } from 'react';
import { config } from '@/lib/config';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Search, Loader } from 'lucide-react';

interface SearchResult {
  id: string;
  name: string;
  place_name: string;
  center: [number, number];
  place_type: string[];
}

interface PlaceSearchProps {
  onSelectPlace?: (place: {
    name: string;
    latitude: number;
    longitude: number;
    city?: string;
  }) => void;
}

export const PlaceSearch = ({ onSelectPlace }: PlaceSearchProps) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const debounceTimer = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setIsLoading(true);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?access_token=${config.MAPBOX_TOKEN}&types=place,address,poi`
        );
        const data = await response.json();
        setResults(data.features || []);
      } catch (error) {
        console.error('[v0] Geocoding error:', error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [query]);

  const handleSelect = (result: SearchResult) => {
    const [longitude, latitude] = result.center;
    const placeParts = result.place_name.split(',');
    const city = placeParts.length > 1 ? placeParts[placeParts.length - 2].trim() : undefined;

    if (onSelectPlace) {
      onSelectPlace({
        name: result.name,
        latitude,
        longitude,
        city,
      });
    }

    setQuery('');
    setResults([]);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search places..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            className="pl-10"
          />
        </div>
      </PopoverTrigger>

      <PopoverContent className="w-full p-0" align="start">
        <Command>
          {isLoading && (
            <div className="flex items-center justify-center gap-2 p-4 text-sm text-muted-foreground">
              <Loader className="h-4 w-4 animate-spin" />
              Searching...
            </div>
          )}

          {!isLoading && results.length === 0 && query && (
            <CommandEmpty>No places found.</CommandEmpty>
          )}

          {results.length > 0 && (
            <CommandList>
              <CommandGroup>
                {results.map((result) => (
                  <CommandItem
                    key={result.id}
                    value={result.place_name}
                    onSelect={() => handleSelect(result)}
                  >
                    <div className="flex flex-col">
                      <span className="font-medium">{result.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {result.place_name}
                      </span>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          )}
        </Command>
      </PopoverContent>
    </Popover>
  );
};
