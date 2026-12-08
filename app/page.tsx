'use client';

import { Authenticated, Unauthenticated } from 'convex/react';
import { useAuth } from '@workos-inc/authkit-nextjs/components';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero';
import { LogosSection } from '@/components/logos-section';
import { FeaturesSection } from '@/components/features-section';
import { ContentSection } from '@/components/content-section';
import { Integrations } from '@/components/integrations';
import { ShowcaseSection } from '@/components/showcase-section';
import { StatsSection } from '@/components/stats-section';
import { PricingSection } from '@/components/pricing-section';
import { CtaSection } from '@/components/cta-section';
import { Footer } from '@/components/footer';

export default function Home() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background font-outfit text-foreground">
      <Header />
      <Unauthenticated>
        <main>
          <HeroSection />
          <LogosSection />
          <FeaturesSection />
          <ContentSection />
          <Integrations />
          <ShowcaseSection />
          <StatsSection />
          <PricingSection />
          <CtaSection />
        </main>
        <Footer />
      </Unauthenticated>
      <Authenticated>
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="animate-pulse text-muted-foreground">Redirecting to dashboard…</p>
        </div>
      </Authenticated>
    </div>
  );
}
