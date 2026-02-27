import React, { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Menu, X, BookOpen, Leaf, Feather, Shield, LogIn, LogOut, Loader2 } from 'lucide-react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useQueryClient } from '@tanstack/react-query';
import { useIsAdmin } from '../../hooks/useQueries';

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { data: isAdmin } = useIsAdmin();
  const navigate = useNavigate();

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === 'logging-in';

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
      navigate({ to: '/' });
    } else {
      try {
        await login();
      } catch (error: any) {
        if (error?.message === 'User is already authenticated') {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  const navLinks = [
    { to: '/ebooks', label: 'eBooks', icon: BookOpen },
    { to: '/ayurveda', label: 'Ayurveda', icon: Leaf },
    { to: '/poetry', label: 'Poetry', icon: Feather },
  ];

  return (
    <header className="sticky top-0 z-50 bg-onyx-deep/95 backdrop-blur-sm border-b border-gold/20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <span className="text-gold text-xl font-cinzel tracking-widest golden-glow-sm group-hover:golden-glow transition-all duration-300">
              ✦
            </span>
            <span className="font-cinzel text-ivory text-base tracking-[0.15em] group-hover:text-gold transition-colors duration-300">
              LOTUS WISDOM
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className="flex items-center gap-2 font-cinzel text-xs tracking-widest text-ivory/70 hover:text-gold transition-colors duration-300 relative group"
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </Link>
            ))}

            {isAdmin && (
              <Link
                to="/admin"
                className="flex items-center gap-2 font-cinzel text-xs tracking-widest text-gold-dim hover:text-gold transition-colors duration-300 relative group"
              >
                <Shield className="w-3.5 h-3.5" />
                Admin
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </Link>
            )}

            <button
              onClick={handleAuth}
              disabled={isLoggingIn}
              className="flex items-center gap-2 font-cinzel text-xs tracking-widest border border-gold/40 text-gold px-4 py-2 hover:bg-gold/10 hover:border-gold/70 transition-all duration-300 disabled:opacity-50"
            >
              {isLoggingIn ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : isAuthenticated ? (
                <LogOut className="w-3.5 h-3.5" />
              ) : (
                <LogIn className="w-3.5 h-3.5" />
              )}
              {isLoggingIn ? 'Entering…' : isAuthenticated ? 'Sign Out' : 'Sign In'}
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-ivory/70 hover:text-gold transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gold/20 py-4 space-y-1 bg-onyx-deep">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 font-cinzel text-xs tracking-widest text-ivory/70 hover:text-gold px-2 py-3 transition-colors duration-300"
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 font-cinzel text-xs tracking-widest text-gold-dim hover:text-gold px-2 py-3 transition-colors duration-300"
              >
                <Shield className="w-4 h-4" />
                Admin
              </Link>
            )}
            <div className="pt-2 border-t border-gold/15">
              <button
                onClick={() => { handleAuth(); setMobileOpen(false); }}
                disabled={isLoggingIn}
                className="flex items-center gap-3 font-cinzel text-xs tracking-widest text-gold px-2 py-3 transition-colors duration-300 disabled:opacity-50"
              >
                {isLoggingIn ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : isAuthenticated ? (
                  <LogOut className="w-4 h-4" />
                ) : (
                  <LogIn className="w-4 h-4" />
                )}
                {isLoggingIn ? 'Entering…' : isAuthenticated ? 'Sign Out' : 'Sign In'}
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
