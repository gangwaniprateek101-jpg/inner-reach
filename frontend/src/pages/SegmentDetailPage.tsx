import React from 'react';
import { useParams, Link } from '@tanstack/react-router';
import { ArrowLeft, BookOpen, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useGetAllSegments, useGetAllBooks } from '../hooks/useQueries';

const PAYPAL_URL = 'https://www.paypal.com/paypalme/gangwaniprateek101';

export default function SegmentDetailPage() {
  const { segmentId } = useParams({ from: '/segment/$segmentId' });
  const { data: segments = [], isLoading: segmentsLoading } = useGetAllSegments();
  const { data: books = [], isLoading: booksLoading } = useGetAllBooks();

  const isLoading = segmentsLoading || booksLoading;

  const currentSegment = segments.find((s) => s.segmentId.toString() === segmentId);
  const bookId = currentSegment?.bookId;
  const book = books.find((b) => bookId !== undefined && b.bookId === bookId);

  const bookSegments = bookId !== undefined
    ? segments
        .filter((s) => s.bookId === bookId)
        .sort((a, b) => Number(a.order) - Number(b.order))
    : [];

  const currentIndex = bookSegments.findIndex((s) => s.segmentId.toString() === segmentId);
  const prevSegment = currentIndex > 0 ? bookSegments[currentIndex - 1] : null;
  const nextSegment = currentIndex < bookSegments.length - 1 ? bookSegments[currentIndex + 1] : null;

  const handleBuyViaPayPal = () => {
    window.open(PAYPAL_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-onyx-deep min-h-screen">
      {/* Header */}
      <div className="bg-onyx-surface border-b border-gold/20 py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/ebooks"
            className="inline-flex items-center gap-2 font-cinzel text-xs tracking-widest text-gold-dim hover:text-gold transition-colors duration-300 mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to eBooks
          </Link>

          {book && (
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 border border-gold/30 flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-gold" />
                  </div>
                  <p className="font-cinzel text-xs tracking-widest text-gold-dim uppercase">
                    {bookSegments.length} {bookSegments.length === 1 ? 'Segment' : 'Segments'}
                  </p>
                </div>
                <h1 className="font-cinzel text-2xl md:text-3xl text-gold golden-glow-sm">{book.title}</h1>
                {book.description && (
                  <p className="font-garamond text-ivory/55 italic text-base mt-2 leading-relaxed">
                    {book.description}
                  </p>
                )}
              </div>

              {/* Buy via PayPal button */}
              <div className="shrink-0">
                <button
                  onClick={handleBuyViaPayPal}
                  className="inline-flex items-center gap-2 font-cinzel text-xs tracking-[0.2em] uppercase py-3 px-6 bg-gold text-onyx-deep hover:bg-gold/90 hover:shadow-gold-md transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-gold/50 shadow-gold-sm"
                  aria-label={`Buy ${book.title} via PayPal`}
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z"/>
                  </svg>
                  Buy via PayPal
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-6 h-6 text-gold animate-spin mr-3" />
            <span className="font-cinzel text-xs tracking-widest text-gold-dim">Loading&hellip;</span>
          </div>
        ) : bookSegments.length === 0 ? (
          <div className="text-center py-16 border border-gold/15 bg-onyx-card/50">
            <BookOpen className="w-10 h-10 text-gold/30 mx-auto mb-4" />
            <p className="font-garamond text-ivory/40 italic text-lg">No segments found for this book.</p>
          </div>
        ) : (
          <div className="space-y-10">
            {bookSegments.map((segment) => (
              <article key={segment.segmentId.toString()} className="relative">
                {/* Segment header */}
                <div className="flex items-center gap-4 mb-5">
                  <span className="font-cinzel text-xs tracking-widest text-gold-dim border border-gold/25 px-3 py-1">
                    Page {segment.pageNumber.toString()}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-gold/25 to-transparent" />
                </div>

                {/* Segment text */}
                <div className="relative bg-onyx-card border border-gold/15 p-7 hover:border-gold/30 transition-colors duration-300">
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
                  <p className="font-garamond text-ivory/75 text-base leading-loose whitespace-pre-wrap">
                    {segment.text}
                  </p>
                </div>

                {/* Ornamental divider between segments */}
                <div className="flex items-center gap-4 mt-8">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
                  <span className="text-gold/30 text-xs">&#10022;</span>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Navigation between segments */}
        {!isLoading && (prevSegment || nextSegment) && (
          <div className="flex items-center justify-between mt-14 pt-8 border-t border-gold/15">
            {prevSegment ? (
              <Link
                to="/segment/$segmentId"
                params={{ segmentId: prevSegment.segmentId.toString() }}
                className="inline-flex items-center gap-2 font-cinzel text-xs tracking-widest text-gold-dim hover:text-gold transition-colors duration-300"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Previous
              </Link>
            ) : (
              <span />
            )}
            {nextSegment ? (
              <Link
                to="/segment/$segmentId"
                params={{ segmentId: nextSegment.segmentId.toString() }}
                className="inline-flex items-center gap-2 font-cinzel text-xs tracking-widest text-gold-dim hover:text-gold transition-colors duration-300"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <span />
            )}
          </div>
        )}

        {/* Bottom PayPal CTA */}
        {!isLoading && bookSegments.length > 0 && (
          <div className="mt-14 pt-8 border-t border-gold/15 text-center">
            <p className="font-garamond text-ivory/50 italic text-base mb-5">
              Enjoyed this reading? Support the author and receive the full collection.
            </p>
            <button
              onClick={handleBuyViaPayPal}
              className="inline-flex items-center gap-2 font-cinzel text-sm tracking-[0.2em] uppercase py-3.5 px-8 bg-gold text-onyx-deep hover:bg-gold/90 hover:shadow-gold-md transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-gold/50 shadow-gold-sm"
              aria-label="Purchase the full book via PayPal"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z"/>
              </svg>
              Purchase via PayPal
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
