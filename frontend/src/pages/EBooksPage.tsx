import React from 'react';
import { Link } from '@tanstack/react-router';
import { BookOpen, ArrowRight, Loader2 } from 'lucide-react';
import { useGetAllBooks, useGetAllSegments } from '../hooks/useQueries';

const PAYPAL_URL = 'https://www.paypal.com/paypalme/gangwaniprateek101';

const NATURE_QUOTE = {
  text: 'In every walk with nature, one receives far more than he seeks.',
  author: 'John Muir',
};

const NATURE_WISDOM = [
  {
    icon: '🌿',
    title: 'Forest Wisdom',
    desc: 'Ancient trees hold centuries of silence — their roots teach patience, their canopy teaches shelter.',
  },
  {
    icon: '🌊',
    title: 'River Knowledge',
    desc: 'The river never stops to ask if it is worthy of the sea. It simply flows, carving its path through stone.',
  },
  {
    icon: '🌙',
    title: 'Celestial Cycles',
    desc: 'The moon waxes and wanes, yet remains whole. So too does the soul through its seasons of light and shadow.',
  },
];

export default function EBooksPage() {
  const { data: books = [], isLoading: booksLoading } = useGetAllBooks();
  const { data: segments = [], isLoading: segmentsLoading } = useGetAllSegments();

  const isLoading = booksLoading || segmentsLoading;

  const getSegmentCount = (bookId: bigint) =>
    segments.filter((s) => s.bookId === bookId).length;

  const getFirstSegmentId = (bookId: bigint): string | null => {
    const bookSegments = segments
      .filter((s) => s.bookId === bookId)
      .sort((a, b) => Number(a.order) - Number(b.order));
    return bookSegments.length > 0 ? bookSegments[0].segmentId.toString() : null;
  };

  const handleBuyViaPayPal = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(PAYPAL_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-onyx-deep min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/nature-essence-hero.dim_1400x600.png"
            alt="Nature essence — misty forest"
            className="w-full h-full object-cover opacity-40 grayscale"
          />
          <div className="absolute inset-0 hero-dim-overlay" />
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at center bottom, oklch(0.12 0.03 70 / 0.4) 0%, transparent 60%)',
            }}
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <p className="font-cinzel text-xs tracking-[0.3em] text-gold-dim uppercase mb-3">&#10022; Sacred Texts &#10022;</p>
          <h1 className="font-cinzel text-4xl md:text-5xl lg:text-6xl text-ivory mb-4 leading-tight">
            Nature <span className="text-gold golden-glow">Essence</span>
          </h1>
          <p className="font-garamond text-ivory/60 text-xl italic max-w-2xl leading-relaxed">
            The living library of the natural world — where every leaf is a page, every river a verse, every mountain a chapter of eternal wisdom.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-onyx-deep to-transparent" />
      </section>

      {/* Nature Quote Banner */}
      <section className="bg-onyx-surface border-y border-gold/20 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mb-6" />
          <blockquote className="font-garamond text-xl md:text-2xl text-ivory/75 italic leading-relaxed mb-3">
            &ldquo;{NATURE_QUOTE.text}&rdquo;
          </blockquote>
          <cite className="font-cinzel text-xs tracking-widest text-gold-dim not-italic">
            &mdash; {NATURE_QUOTE.author}
          </cite>
          <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mt-6" />
        </div>
      </section>

      {/* Nature Wisdom Cards */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="font-cinzel text-xs tracking-[0.3em] text-gold-dim uppercase mb-2">&#10022; Nature&apos;s Teachings &#10022;</p>
          <h2 className="font-cinzel text-2xl text-gold golden-glow-sm">The Living Scriptures</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {NATURE_WISDOM.map((item, i) => (
            <div
              key={i}
              className="group bg-onyx-card border border-gold/20 p-6 hover:border-gold/50 hover:shadow-gold-sm transition-all duration-500"
            >
              <div className="text-3xl mb-4 opacity-70">{item.icon}</div>
              <h3 className="font-cinzel text-gold text-base mb-3 group-hover:golden-glow-sm transition-all duration-300">
                {item.title}
              </h3>
              <p className="font-garamond text-ivory/55 text-sm italic leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Books / Segments */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-gold/30 to-transparent" />
            <p className="font-cinzel text-xs tracking-[0.3em] text-gold-dim uppercase">&#10022; The Collection &#10022;</p>
            <div className="h-px flex-1 bg-gradient-to-l from-gold/30 to-transparent" />
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-6 h-6 text-gold animate-spin mr-3" />
              <span className="font-cinzel text-xs tracking-widest text-gold-dim">Loading the library&hellip;</span>
            </div>
          ) : books.length === 0 ? (
            <div className="text-center py-16 border border-gold/15 bg-onyx-card/50">
              <BookOpen className="w-10 h-10 text-gold/30 mx-auto mb-4" />
              <p className="font-garamond text-ivory/40 italic text-lg">The library awaits its first volumes.</p>
              <p className="font-garamond text-ivory/25 text-sm mt-2">Visit the admin panel to add books and segments.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {books.map((book) => {
                const segCount = getSegmentCount(book.bookId);
                const firstSegId = getFirstSegmentId(book.bookId);
                const bookIdStr = book.bookId.toString();

                return firstSegId ? (
                  <div key={bookIdStr} className="group relative bg-onyx-card border border-gold/20 hover:border-gold/55 hover:shadow-gold-md transition-all duration-500 flex flex-col">
                    {/* Top shimmer */}
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Card body — clickable link area */}
                    <Link
                      to="/segment/$segmentId"
                      params={{ segmentId: firstSegId }}
                      className="block p-6 pb-4 flex-1"
                    >
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="w-9 h-9 border border-gold/30 flex items-center justify-center shrink-0 group-hover:border-gold/60 transition-colors duration-300">
                          <BookOpen className="w-4 h-4 text-gold" />
                        </div>
                        <span className="font-cinzel text-xs tracking-widest text-gold-dim border border-gold/20 px-2 py-0.5">
                          {segCount} {segCount === 1 ? 'segment' : 'segments'}
                        </span>
                      </div>

                      <h3 className="font-cinzel text-gold text-base mb-2 group-hover:golden-glow-sm transition-all duration-300 leading-snug">
                        {book.title}
                      </h3>
                      <p className="font-garamond text-ivory/55 text-sm italic leading-relaxed mb-4">
                        {book.description.length > 120 ? book.description.slice(0, 120) + '…' : book.description}
                      </p>

                      <div className="flex items-center gap-2 font-cinzel text-xs tracking-widest text-gold/50 group-hover:text-gold transition-colors duration-300">
                        Read
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </Link>

                    {/* Buy via PayPal button */}
                    <div className="px-6 pb-6 pt-2 border-t border-gold/10">
                      <button
                        onClick={handleBuyViaPayPal}
                        className="w-full flex items-center justify-center gap-2 font-cinzel text-xs tracking-[0.2em] uppercase py-2.5 px-4 bg-gold text-onyx-deep hover:bg-gold/90 hover:shadow-gold-md transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-gold/50"
                        aria-label={`Buy ${book.title} via PayPal`}
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z"/>
                        </svg>
                        Buy via PayPal
                      </button>
                    </div>

                    {/* Bottom shimmer */}
                    <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                ) : (
                  <div
                    key={bookIdStr}
                    className="group relative bg-onyx-card border border-gold/20 p-6 opacity-60"
                  >
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-9 h-9 border border-gold/30 flex items-center justify-center shrink-0">
                        <BookOpen className="w-4 h-4 text-gold" />
                      </div>
                      <span className="font-cinzel text-xs tracking-widest text-gold-dim border border-gold/20 px-2 py-0.5">
                        0 segments
                      </span>
                    </div>
                    <h3 className="font-cinzel text-gold text-base mb-2 leading-snug">{book.title}</h3>
                    <p className="font-garamond text-ivory/55 text-sm italic leading-relaxed mb-5">
                      {book.description.length > 120 ? book.description.slice(0, 120) + '…' : book.description}
                    </p>
                    <p className="font-cinzel text-xs tracking-widest text-ivory/20 italic">No content yet</p>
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
