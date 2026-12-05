import { Link as RouterLink } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

const BlogPost = () => {
  return (
    <div className="min-h-screen">
      <Header />

      <section className="pt-32 pb-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-h2 mb-4" style={{ color: 'var(--text)' }}>Post not published yet</h1>
          <p className="text-lead mb-8" style={{ color: 'var(--text-muted)' }}>
            This article is still in draft. Head back to field notes for what's live.
          </p>
          <Button variant="hero" asChild>
            <RouterLink to="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Field Notes
            </RouterLink>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPost;
