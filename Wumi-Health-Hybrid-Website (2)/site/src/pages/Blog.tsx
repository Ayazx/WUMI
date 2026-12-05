import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { PenLine, ArrowRight } from 'lucide-react';

const Blog = () => {
  return (
    <div className="min-h-screen">
      <Header />

      <section className="pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="eyebrow-chip mb-5">Field notes</div>
          <h1 className="text-h1 mb-6" style={{ color: 'var(--text)' }}>
            Notes from the <span className="accent-word">build</span>
          </h1>
          <p className="text-lead max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            Engineering decisions, clinical workflow findings and what we learn onboarding
            the first clinics — written as we go.
          </p>
        </div>
      </section>

      {/* Empty state — static by design (motion spec: empty states are resting pages) */}
      <section className="pb-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ember-card max-w-2xl mx-auto p-12 text-center">
            <PenLine className="h-10 w-10 text-mint-core mx-auto mb-5" />
            <h2 className="text-h3 font-semibold mb-3" style={{ color: 'var(--text)' }}>
              First posts are in draft
            </h2>
            <p className="mb-8 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              We won't publish filler while we build. The first field notes land once the
              pharmacy vertical closes and the first cohort of clinics goes live.
            </p>
            <Button variant="hero" className="group" asChild>
              <a href="/join-waitlist">
                Get notified via the waitlist
                <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
