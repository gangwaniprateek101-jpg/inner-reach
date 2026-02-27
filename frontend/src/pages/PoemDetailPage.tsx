import React from 'react';
import { useParams, Link } from '@tanstack/react-router';
import { ArrowLeft, Feather } from 'lucide-react';
import { useGetAllPoems } from '../hooks/useQueries';

export default function PoemDetailPage() {
  const { poemId } = useParams({ from: '/poem/$poemId' });
  const { data: poems = [], isLoading } = useGetAllPoems();

  const poem = poems.find((p) => p.poemId.toString() === poemId);

  if (isLoading) {
    return (
      <div className="bg-onyx-deep min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border border-gold/30 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Feather className="w-4 h-4 text-gold" />
          </div>
          <p className="font-cinzel text-xs tracking-widest text-gold-dim">Loading poem&hellip;</p>
        </div>
      </div>
    );
  }

  if (!poem) {
    return (
      <div className="bg-onyx-deep min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Feather className="w-10 h-10 text-gold/30 mx-auto mb-4" />
          <p className="font-garamond text-ivory/40 italic text-lg">Poem not found.</p>
          <Link
            to="/poetry"
            className="inline-flex items-center gap-2 font-cinzel text-xs tracking-widest text-gold-dim hover:text-gold transition-colors duration-300 mt-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Poetry
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-onyx-deep min-h-screen">
      {/* Header */}
      <div className="bg-onyx-surface border-b border-gold/20 py-6">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/poetry"
            className="inline-flex items-center gap-2 font-cinzel text-xs tracking-widest text-gold-dim hover:text-gold transition-colors duration-300 mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Poetry
          </Link>

          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="font-cinzel text-2xl md:text-3xl text-gold golden-glow-sm mb-2 leading-tight">
                {poem.title}
              </h1>
              <p className="font-cinzel text-xs tracking-widest text-gold-dim uppercase">
                &mdash; {poem.poetName}
              </p>
            </div>
            <div className="flex flex-col items-end gap-2 shrink-0">
              <span
                className={`font-cinzel text-xs tracking-widest px-2 py-0.5 border ${
                  poem.isIndian
                    ? 'border-gold/40 text-gold-dim bg-gold/5'
                    : 'border-ivory/20 text-ivory/40 bg-ivory/5'
                }`}
              >
                {poem.isIndian ? 'Indian' : 'International'}
              </span>
              <span className="font-cinzel text-xs tracking-widest text-ivory/30 border border-ivory/10 px-2 py-0.5">
                {poem.poemType}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Poem Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center mb-10">
          <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mb-4" />
          <span className="font-cinzel text-xs tracking-widest text-gold-dim uppercase">{poem.theme}</span>
          <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mt-4" />
        </div>

        <div className="bg-onyx-card border border-gold/20 p-8 md:p-12 relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

          <blockquote className="font-garamond text-ivory/85 text-lg md:text-xl italic leading-loose whitespace-pre-wrap text-center">
            {poem.content}
          </blockquote>

          <div className="flex items-center justify-center gap-4 mt-10">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/25" />
            <span className="font-cinzel text-sm text-gold-dim">&mdash; {poem.poetName}</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/25" />
          </div>
        </div>
      </div>
    </div>
  );
}
