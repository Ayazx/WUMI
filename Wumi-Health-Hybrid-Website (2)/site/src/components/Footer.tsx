import { Button } from '@/components/ui/button';
import wumiLogo from '@/assets/wumi-logo-header.png';
import { BlurFade } from '@/components/magic/BlurFade';
import { Link } from 'react-router-dom';
import { ArrowRight, Twitter } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden" style={{ background: 'var(--deep)', borderTop: '1px solid var(--hairline)' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, var(--brand-ring), transparent)' }}></div>

      {/* Main CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-section relative">
        <div className="text-center mb-14">
          <h2 className="text-h2 mb-6" style={{ color: 'var(--text)' }}>
            Bring your clinic onto the <span className="accent-word">record</span>
          </h2>
          <p className="text-lead max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            See a live product and the security posture behind it — 20 minutes, your clinic's actual day.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="hero" size="lg" className="group" asChild>
            <Link to="/request-demo">
              Request a demo
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button variant="hero-secondary" size="lg" asChild>
            <Link to="/contact">Talk to the Team</Link>
          </Button>
        </div>
      </div>

      {/* Colophon */}
      <BlurFade>
        <div style={{ borderTop: '1px solid var(--hairline)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
              {/* Brand block */}
              <div className="md:col-span-6">
                <Link to="/" className="inline-block" aria-label="Wumi Health home">
                  <img src={wumiLogo} alt="Wumi Health" className="h-8 w-auto" />
                </Link>
                <p className="mt-4 max-w-md text-body leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  One consent-governed health record for every Pakistani patient —
                  with labs and pharmacies on the same rails.
                </p>
                <p
                  className="mt-5 text-xs tracking-wider"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: 'var(--text-muted)' }}
                >
                  Pre-seed build · 6 of 13 phases closed · Pakistan first
                </p>
              </div>

              {/* Product */}
              <nav className="md:col-span-3" aria-label="Product">
                <h3
                  className="mb-4 text-xs font-semibold uppercase tracking-wider"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: 'var(--text)' }}
                >
                  Product
                </h3>
                <ul className="space-y-3">
                  <li><Link to="/" className="link-slide text-sm hover:[color:var(--text)] transition-colors" style={{ color: 'var(--text-muted)' }}>Product</Link></li>
                  <li><Link to="/security" className="link-slide text-sm hover:[color:var(--text)] transition-colors" style={{ color: 'var(--text-muted)' }}>Security</Link></li>
                  <li><Link to="/request-demo" className="link-slide text-sm hover:[color:var(--text)] transition-colors" style={{ color: 'var(--text-muted)' }}>Request a demo</Link></li>
                </ul>
              </nav>

              {/* Company */}
              <nav className="md:col-span-3" aria-label="Company">
                <h3
                  className="mb-4 text-xs font-semibold uppercase tracking-wider"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: 'var(--text)' }}
                >
                  Company
                </h3>
                <ul className="space-y-3">
                  <li><Link to="/about" className="link-slide text-sm hover:[color:var(--text)] transition-colors" style={{ color: 'var(--text-muted)' }}>About</Link></li>
                  <li><Link to="/contact" className="link-slide text-sm hover:[color:var(--text)] transition-colors" style={{ color: 'var(--text-muted)' }}>Contact</Link></li>
                </ul>
              </nav>
            </div>

            {/* Connect + utility */}
            <div className="mt-12 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6" style={{ borderTop: '1px solid var(--hairline)' }}>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href="https://x.com/WumiHealth"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Wumi Health on X"
                  className="link-slide icon-nudge inline-flex items-center gap-2 text-sm hover:[color:var(--text)] transition-colors"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Twitter className="h-4 w-4" aria-hidden="true" />
                  @WumiHealth
                </a>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Made in Pakistan</p>
              </div>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                © {year} Wumi Health. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </BlurFade>
    </footer>
  );
};

export default Footer;
