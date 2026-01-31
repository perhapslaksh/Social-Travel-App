'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { MapPin, Share2, Users, Sparkles, ArrowRight } from 'lucide-react';

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push('/map');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-card">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <MapPin className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-foreground">TravelMap</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-8 text-center">
          <div className="space-y-4">
            <h1 className="text-balance text-5xl font-bold text-foreground sm:text-6xl">
              Your Personal World Map
            </h1>
            <p className="text-balance text-lg text-muted-foreground">
              Discover, bookmark, and share travel experiences with a community
              of wanderers. Create your travel story on an interactive world map.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/signup">
              <Button className="h-12 gap-2 bg-primary px-8 text-primary-foreground hover:bg-primary/90">
                Start Exploring
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button
                variant="outline"
                className="h-12 border-border px-8 bg-transparent"
              >
                Already Have an Account
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-balance text-center text-3xl font-bold text-foreground mb-12">
            What You Can Do
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Feature 1 */}
            <div className="space-y-3 rounded-lg border border-border bg-card p-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Interactive Map
              </h3>
              <p className="text-muted-foreground">
                Pin your favorite locations on a beautiful, zoomable world map.
                See your travel history at a glance.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="space-y-3 rounded-lg border border-border bg-card p-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <Sparkles className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Rich Reviews
              </h3>
              <p className="text-muted-foreground">
                Share detailed reviews with photos, ratings, and custom tags to
                help others discover amazing places.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="space-y-3 rounded-lg border border-border bg-card p-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                <Users className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Follow Friends
              </h3>
              <p className="text-muted-foreground">
                Connect with fellow travelers, follow their journeys, and
                discover where they've been and what they loved.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="space-y-3 rounded-lg border border-border bg-card p-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Share2 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Custom Lists
              </h3>
              <p className="text-muted-foreground">
                Organize your bookmarks into themed lists like "Dream Europe
                Trip" or "Best Cafes in Tokyo."
              </p>
            </div>

            {/* Feature 5 */}
            <div className="space-y-3 rounded-lg border border-border bg-card p-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <Sparkles className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                City Pages
              </h3>
              <p className="text-muted-foreground">
                Explore community-curated pages showing trending places, top
                lists, and what travelers loved most.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="space-y-3 rounded-lg border border-border bg-card p-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                <Users className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Social Feed
              </h3>
              <p className="text-muted-foreground">
                Stay updated with reviews and discoveries from your followed
                travelers and the wider community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-card px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <h2 className="text-balance text-3xl font-bold text-foreground">
            Ready to Start Your Journey?
          </h2>
          <p className="text-muted-foreground">
            Join thousands of travelers sharing their discoveries around the world.
          </p>
          <Link href="/signup">
            <Button className="gap-2 bg-primary px-8 text-primary-foreground hover:bg-primary/90">
              Create Your Free Account
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 py-8 text-center text-sm text-muted-foreground">
        <p>&copy; 2026 TravelMap. All rights reserved.</p>
      </footer>
    </main>
  );
}
