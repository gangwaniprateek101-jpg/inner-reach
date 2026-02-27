import React from 'react';
import { Link } from '@tanstack/react-router';
import { Leaf, ArrowRight, Loader2 } from 'lucide-react';
import { useGetAllBooks, useGetAllSegments } from '../hooks/useQueries';

const AYURVEDA_QUOTES = [
  {
    text: 'When diet is wrong, medicine is of no use. When diet is correct, medicine is of no need.',
    author: 'Ayurvedic Proverb',
  },
  {
    text: 'The body is the temple of the soul. Treat it with reverence, nourish it with wisdom.',
    author: 'Ancient Vedic Teaching',
  },
];

const DOSHAS = [
  {
    name: 'Vata',
    element: 'Air & Space',
    symbol: '🌬️',
    desc: 'The force of movement — governing breath, circulation, and the creative impulse of the mind.',
    qualities: ['Light', 'Dry', 'Mobile', 'Subtle'],
  },
  {
    name: 'Pitta',
    element: 'Fire & Water',
    symbol: '🔥',
    desc: 'The force of transformation — governing digestion, metabolism, and the fire of intelligence.',
    qualities: ['Hot', 'Sharp', 'Light', 'Oily'],
  },
  {
    name: 'Kapha',
    element: 'Earth & Water',
    symbol: '🌊',
    desc: 'The force of cohesion — governing structure, lubrication, and the deep nourishment of the body.',
    qualities: ['Heavy', 'Slow', 'Cool', 'Oily'],
  },
];

const AYURVEDA_PRINCIPLES = [
  {
    title: 'Dinacharya',
    subtitle: 'Daily Rhythm',
    desc: 'Align your daily routine with the natural cycles of the sun and moon — the foundation of lasting health.',
  },
  {
    title: 'Ritucharya',
    subtitle: 'Seasonal Living',
    desc: "Each season brings its own wisdom. Adapt your diet, sleep, and practice to nature's changing rhythms.",
  },
  {
    title: 'Ahara',
    subtitle: 'Sacred Nourishment',
    desc: "Food is medicine. Eat with awareness, gratitude, and alignment with your unique constitution.",
  },
  {
    title: 'Sattva',
    subtitle: 'Pure Consciousness',
    desc: 'Cultivate clarity of mind through pure thoughts, pure food, and pure intention in all actions.',
  },
];

export default function AyurvedaPage() {
  const { data: books = [], isLoading: booksLoading } = useGetAllBooks();
  const { data: segments = [], isLoading: segmentsLoading } = useGetAllSegments();

  const isLoading = booksLoading || segmentsLoading;

  const ayurvedaBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes('ayur') ||
      b.description.toLowerCase().includes('ayur') ||
      b.description.toLowerCase().includes('dosha') ||
      b.description.toLowerCase().includes('veda')
  );

  const displayBooks = ayurvedaBooks.length > 0 ? ayurvedaBooks : books;

  const getSegmentCount = (bookId: bigint) =>
    segments.filter((s) => s.bookId === bookId).length;

  const getFirstSegmentId = (bookId: bigint): string | null => {
    const bookSegments = segments
      .filter((s) => s.bookId === bookId)
      .sort((a, b) => Number(a.order) - Number(b.order));
    return bookSegments.length > 0 ? bookSegments[0].segmentId.toString() : null;
  };

  return (
    <div className="bg-onyx-deep min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/ayurveda-essence-hero.dim_1400x600.png"
            alt="Ayurveda botanical essence"
            className="w-full h-full object-cover opacity-35 grayscale"
          />
          <div className="absolute inset-0 hero-dim-overlay" />
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at center bottom, oklch(0.14 0.04 70 / 0.4) 0%, transparent 60%)',
            }}
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <p className="font-cinzel text-xs tracking-[0.3em] text-gold-dim uppercase mb-3">&#10022; The Science of Life &#10022;</p>
          <h1 className="font-cinzel text-4xl md:text-5xl lg:text-6xl text-ivory mb-4 leading-tight">
            Ayurveda <span className="text-gold golden-glow">Essence</span>
          </h1>
          <p className="font-garamond text-ivory/60 text-xl italic max-w-2xl leading-relaxed">
            Five thousand years of healing wisdom — the sacred science that sees the body as a microcosm of the universe, and health as harmony with all of life.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-onyx-deep to-transparent" />
      </section>

      {/* Ayurvedic Quote Banners */}
      <section className="bg-onyx-surface border-y border-gold/20 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {AYURVEDA_QUOTES.map((q, i) => (
              <div key={i} className="text-center">
                <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mb-5" />
                <blockquote className="font-garamond text-lg text-ivory/75 italic leading-relaxed mb-3">
                  &ldquo;{q.text}&rdquo;
                </blockquote>
                <cite className="font-cinzel text-xs tracking-widest text-gold-dim not-italic">
                  &mdash; {q.author}
                </cite>
                <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mt-5" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Doshas */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="font-cinzel text-xs tracking-[0.3em] text-gold-dim uppercase mb-2">&#10022; The Three Forces &#10022;</p>
          <h2 className="font-cinzel text-2xl md:text-3xl text-gold golden-glow-sm mb-3">The Tridosha</h2>
          <p className="font-garamond text-ivory/50 italic text-base max-w-xl mx-auto">
            The three biological energies that govern all physical and mental processes in the body.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {DOSHAS.map((dosha, i) => (
            <div
              key={i}
              className="group relative bg-onyx-card border border-gold/20 p-7 hover:border-gold/55 hover:shadow-gold-md transition-all duration-500"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="text-4xl mb-4 opacity-70">{dosha.symbol}</div>
              <h3 className="font-cinzel text-gold text-xl mb-1 group-hover:golden-glow-sm transition-all duration-300">
                {dosha.name}
              </h3>
              <p className="font-cinzel text-xs tracking-widest text-gold-dim uppercase mb-4">{dosha.element}</p>

              <div className="h-px bg-gradient-to-r from-gold/30 to-transparent mb-4" />

              <p className="font-garamond text-ivory/60 text-sm italic leading-relaxed mb-5">{dosha.desc}</p>

              <div className="flex flex-wrap gap-2">
                {dosha.qualities.map((q) => (
                  <span key={q} className="font-cinzel text-xs tracking-widest text-gold-dim border border-gold/20 px-2 py-0.5">
                    {q}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Ayurveda Principles */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-gold/30 to-transparent" />
            <p className="font-cinzel text-xs tracking-[0.3em] text-gold-dim uppercase">&#10022; Sacred Principles &#10022;</p>
            <div className="h-px flex-1 bg-gradient-to-l from-gold/30 to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AYURVEDA_PRINCIPLES.map((p, i) => (
              <div
                key={i}
                className="group bg-onyx-card border border-gold/15 p-5 hover:border-gold/45 hover:shadow-gold-sm transition-all duration-500"
              >
                <h4 className="font-cinzel text-gold text-base mb-1 group-hover:golden-glow-sm transition-all duration-300">
                  {p.title}
                </h4>
                <p className="font-cinzel text-xs tracking-widest text-gold-dim uppercase mb-3">{p.subtitle}</p>
                <div className="h-px bg-gradient-to-r from-gold/25 to-transparent mb-3" />
                <p className="font-garamond text-ivory/50 text-sm italic leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Books Collection */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-gold/30 to-transparent" />
            <p className="font-cinzel text-xs tracking-[0.3em] text-gold-dim uppercase">&#10022; The Texts &#10022;</p>
            <div className="h-px flex-1 bg-gradient-to-l from-gold/30 to-transparent" />
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-6 h-6 text-gold animate-spin mr-3" />
              <span className="font-cinzel text-xs tracking-widest text-gold-dim">Loading sacred texts&hellip;</span>
            </div>
          ) : displayBooks.length === 0 ? (
            <div className="text-center py-16 border border-gold/15 bg-onyx-card/50">
              <Leaf className="w-10 h-10 text-gold/30 mx-auto mb-4" />
              <p className="font-garamond text-ivory/40 italic text-lg">The Ayurvedic library awaits its first texts.</p>
              <p className="font-garamond text-ivory/25 text-sm mt-2">Visit the admin panel to add Ayurvedic content.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {displayBooks.map((book) => {
                const segCount = getSegmentCount(book.bookId);
                const firstSegId = getFirstSegmentId(book.bookId);
                return firstSegId ? (
                  <Link
                    key={book.bookId.toString()}
                    to="/segment/$segmentId"
                    params={{ segmentId: firstSegId }}
                    className="group relative bg-onyx-card border border-gold/20 p-6 hover:border-gold/55 hover:shadow-gold-md transition-all duration-500 block"
                  >
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-9 h-9 border border-gold/30 flex items-center justify-center shrink-0 group-hover:border-gold/60 transition-colors duration-300">
                        <Leaf className="w-4 h-4 text-gold" />
                      </div>
                      <span className="font-cinzel text-xs tracking-widest text-gold-dim border border-gold/20 px-2 py-0.5">
                        {segCount} {segCount === 1 ? 'segment' : 'segments'}
                      </span>
                    </div>

                    <h3 className="font-cinzel text-gold text-base mb-2 group-hover:golden-glow-sm transition-all duration-300 leading-snug">
                      {book.title}
                    </h3>
                    <p className="font-garamond text-ivory/55 text-sm italic leading-relaxed mb-5">
                      {book.description.length > 120 ? book.description.slice(0, 120) + '…' : book.description}
                    </p>

                    <div className="flex items-center gap-2 font-cinzel text-xs tracking-widest text-gold/50 group-hover:text-gold transition-colors duration-300">
                      Read
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </Link>
                ) : (
                  <div
                    key={book.bookId.toString()}
                    className="group relative bg-onyx-card border border-gold/20 p-6 opacity-60"
                  >
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-9 h-9 border border-gold/30 flex items-center justify-center shrink-0">
                        <Leaf className="w-4 h-4 text-gold" />
                      </div>
                      <span className="font-cinzel text-xs tracking-widest text-gold-dim border border-gold/20 px-2 py-0.5">
                        0 segments
                      </span>
                    </div>
                    <h3 className="font-cinzel text-gold text-base mb-2 leading-snug">{book.title}</h3>
                    <p className="font-garamond text-ivory/55 text-sm italic leading-relaxed">
                      {book.description.length > 120 ? book.description.slice(0, 120) + '…' : book.description}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
