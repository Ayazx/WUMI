import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import wumiLogo from '@/assets/wumi-logo-header.png';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import ThemeToggle from '@/components/ThemeToggle';
import { Magnetic } from '@/components/magic/Magnetic';

const NAV_LINKS = [
  { href: '/', label: 'Product' },
  { href: '/security', label: 'Security' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

// The clinic workstation is a separate app with its own password + TOTP sign-in. The CTA exists only
// when a deployment URL has been configured; a link to nothing is worse than no link.
const WORKSTATION_URL: string | undefined = import.meta.env.VITE_WORKSTATION_URL;

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [entered, setEntered] = useState(false);
  const { user, signOut } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const { pathname } = useLocation();

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  useEffect(() => {
    // Entrance slide on first paint
    const t = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(t);
  }, []);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Re-show only on scroll-up or near top — no mid-scroll resurrection
      if (currentScrollY < lastScrollY || currentScrollY < 100) {
        setIsVisible(true);
      } else if (Math.abs(currentScrollY - lastScrollY) > 10) {
        setIsVisible(false);
      }

      setScrolled(currentScrollY > 24);
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Check admin status
  useEffect(() => {
    let mounted = true;

    const checkAdmin = async () => {
      if (!user) {
        setIsAdmin(false);
        return;
      }

      try {
        const { data, error } = await supabase.rpc('has_role', {
          _user_id: user.id,
          _role: 'admin'
        });

        if (mounted && data && !error) {
          setIsAdmin(true);
        } else if (mounted) {
          setIsAdmin(false);
        }
      } catch (error) {
        if (mounted) {
          setIsAdmin(false);
        }
      }
    };

    checkAdmin();

    return () => {
      mounted = false;
    };
  }, [user]);

  return (
    <header
      className={`nav-shell ${entered && isVisible ? 'translate-y-0' : '-translate-y-full'}`}
      style={{ transition: 'transform 700ms var(--easing)' }}
    >
      {/* Wrapper matches pill width so the mobile panel aligns with the pill */}
      <div className="relative w-full max-w-[1120px]">
        <div className={`nav-pill ${scrolled ? 'nav-pill--scrolled' : ''}`}>
          {/* Logo — pops on hover */}
          <a href="/" className="group flex-shrink-0 flex items-center" aria-label="Wumi Health — home">
            <img
              src={wumiLogo}
              alt="Wumi Health"
              className="h-11 w-auto transition-transform duration-medium ease-wumi group-hover:scale-[1.07] group-hover:-rotate-1 group-focus-visible:scale-[1.07]"
            />
          </a>

          {/* Desktop links — centered between logo and actions */}
          <nav className="hidden md:flex items-center gap-1 mx-auto" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`nav-link ${isActive(link.href) ? 'nav-link--active' : ''}`}
                aria-current={isActive(link.href) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Theme toggle + auth actions */}
          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            <ThemeToggle />
            {WORKSTATION_URL && (
              <a href={WORKSTATION_URL} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm">Clinic sign-in</Button>
              </a>
            )}
            {user ? (
              <>
                <Link to="/demo">
                  <Button variant="ghost" size="sm">Demo</Button>
                </Link>
                {isAdmin && (
                  <Link to="/admin/access-requests">
                    <Button variant="ghost" size="sm">Admin</Button>
                  </Link>
                )}
                <span className="text-sm max-w-[150px] truncate" style={{ color: 'var(--text-muted)' }}>
                  {user.email}
                </span>
                <Button variant="outline" size="sm" onClick={signOut}>Sign Out</Button>
              </>
            ) : (
              <>
                <Link to="/signin">
                  <Button variant="ghost" size="sm">Sign In</Button>
                </Link>
                <Magnetic strength={6}>
                  <Link to="/request-demo">
                    <Button variant="hero" size="sm">Request a demo</Button>
                  </Link>
                </Magnetic>
              </>
            )}
          </div>

          {/* Mobile: toggle + burger only */}
          <div className="md:hidden flex items-center gap-1 flex-shrink-0 ml-auto">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5 icon-tumble" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu — glass dropdown below the pill */}
        {isMenuOpen && (
          <div
            id="mobile-menu"
            className="md:hidden absolute inset-x-0 top-full mt-2 p-3"
            style={{
              pointerEvents: 'auto',
              borderRadius: 'var(--radius-card)',
              background: 'color-mix(in srgb, var(--canvas) 90%, transparent)',
              backdropFilter: 'blur(22px) saturate(1.4)',
              WebkitBackdropFilter: 'blur(22px) saturate(1.4)',
              border: '1px solid var(--hairline)',
              boxShadow: '0 18px 50px -12px color-mix(in srgb, var(--deep) 70%, transparent)',
            }}
          >
            <nav aria-label="Mobile" className="space-y-1">
              {NAV_LINKS.map((link, i) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2.5 font-medium rounded-lg transition-colors hover:bg-surface2"
                  style={{
                    color: isActive(link.href) ? 'var(--text)' : 'var(--text-muted)',
                    animation: `menu-rise 420ms var(--easing) ${i * 60}ms both`,
                  }}
                >
                  {link.label}
                 </Link>
               ))}
             </nav>
            <div className="pt-3 mt-2 space-y-2 px-1" style={{ borderTop: '1px solid var(--hairline)' }}>
              {WORKSTATION_URL && (
                <a href={WORKSTATION_URL} target="_blank" rel="noopener noreferrer" className="block"
                   onClick={() => setIsMenuOpen(false)}>
                  <Button variant="outline" size="sm" className="w-full">Clinic sign-in</Button>
                </a>
              )}
              {user ? (
              <>
                <Link to="/demo" className="block" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="outline" size="sm" className="w-full">Demo</Button>
                </Link>
                  {isAdmin && (
                    <Link to="/admin/access-requests" className="block" onClick={() => setIsMenuOpen(false)}>
                      <Button variant="outline" size="sm" className="w-full">Admin</Button>
                    </Link>
                  )}
                  <div className="px-3 py-2 text-sm truncate" style={{ color: 'var(--text-muted)' }}>
                    {user.email}
                  </div>
                  <Button variant="outline" size="sm" className="w-full" onClick={signOut}>
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/signin" className="block" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="outline" size="sm" className="w-full">Sign In</Button>
                  </Link>
                  <Link to="/request-demo" className="block" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="hero" size="sm" className="w-full">Request a demo</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
