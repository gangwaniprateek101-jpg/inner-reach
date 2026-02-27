import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import Navigation from './components/layout/Navigation';
import { BookOpen, Leaf, Feather } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import LandingPage from './pages/LandingPage';
import EBooksPage from './pages/EBooksPage';
import AyurvedaPage from './pages/AyurvedaPage';
import PoetryPage from './pages/PoetryPage';
import SegmentDetailPage from './pages/SegmentDetailPage';
import PoemDetailPage from './pages/PoemDetailPage';
import AdminPage from './pages/AdminPage';

function RootLayout() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'lotus-wisdom');

  return (
    <div className="min-h-screen flex flex-col bg-onyx-deep text-ivory">
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="bg-onyx-deep border-t border-gold/20 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-gold text-xl font-cinzel golden-glow-sm">✦</span>
                <span className="font-cinzel text-ivory text-base tracking-[0.15em]">LOTUS WISDOM</span>
              </div>
              <p className="font-garamond text-ivory/50 text-sm italic leading-relaxed">
                Where ancient wisdom meets the eternal bloom — a sanctuary of Ayurveda, poetry, and the sacred journey within.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="font-cinzel text-xs tracking-[0.25em] text-gold-dim uppercase mb-4">Explore</h4>
              <ul className="space-y-2">
                {[
                  { to: '/ebooks' as const, label: 'eBooks', icon: BookOpen },
                  { to: '/ayurveda' as const, label: 'Ayurveda', icon: Leaf },
                  { to: '/poetry' as const, label: 'Poetry', icon: Feather },
                ].map(({ to, label, icon: Icon }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="flex items-center gap-2 font-cinzel text-xs tracking-widest text-ivory/50 hover:text-gold transition-colors duration-300"
                    >
                      <Icon className="w-3 h-3" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Philosophy */}
            <div>
              <h4 className="font-cinzel text-xs tracking-[0.25em] text-gold-dim uppercase mb-4">The Path</h4>
              <p className="font-garamond text-ivory/40 text-sm italic leading-relaxed">
                "As the lotus rises from muddy waters, so the soul rises through life's depths — pure, radiant, untouched."
              </p>
              <div className="mt-4 h-px bg-gradient-to-r from-gold/30 to-transparent" />
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-gold/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="font-cinzel text-xs tracking-widest text-ivory/30">
              © {year} Lotus Wisdom. All rights reserved.
            </p>
            <p className="font-garamond text-xs text-ivory/30 italic">
              Built with{' '}
              <span className="text-gold/60">♥</span>
              {' '}using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold/70 hover:text-gold transition-colors duration-300"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

const rootRoute = createRootRoute({
  component: RootLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: LandingPage,
});

const ebooksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/ebooks',
  component: EBooksPage,
});

const ayurvedaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/ayurveda',
  component: AyurvedaPage,
});

const poetryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/poetry',
  component: PoetryPage,
});

const segmentDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/segment/$segmentId',
  component: SegmentDetailPage,
});

const poemDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/poem/$poemId',
  component: PoemDetailPage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  ebooksRoute,
  ayurvedaRoute,
  poetryRoute,
  segmentDetailRoute,
  poemDetailRoute,
  adminRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
