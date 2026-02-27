import React from 'react';
import type { Poem } from '../backend';

interface PoemCardProps {
  poem: Poem;
  onClick?: () => void;
}

export default function PoemCard({ poem, onClick }: PoemCardProps) {
  const isIndian = poem.isIndian;
  const preview = poem.content.length > 220 ? poem.content.slice(0, 220) + '…' : poem.content;

  return (
    <article
      onClick={onClick}
      className={`group relative bg-onyx-card border border-gold/20 p-6 transition-all duration-500 cursor-pointer
        hover:border-gold/55 hover:shadow-gold-md hover:bg-onyx-surface`}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <h3 className="font-cinzel text-gold text-base leading-snug group-hover:golden-glow-sm transition-all duration-300 flex-1">
          {poem.title}
        </h3>
        <span
          className={`shrink-0 font-cinzel text-xs tracking-widest px-2 py-0.5 border ${
            isIndian
              ? 'border-gold/40 text-gold-dim bg-gold/5'
              : 'border-ivory/20 text-ivory/50 bg-ivory/5'
          }`}
        >
          {isIndian ? 'Indian' : 'International'}
        </span>
      </div>

      {/* Poet name */}
      <p className="font-cinzel text-xs tracking-widest text-gold-dim uppercase mb-3">
        — {poem.poetName}
      </p>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-gold/30 via-gold/15 to-transparent mb-4" />

      {/* Poem preview */}
      <blockquote className="font-garamond text-ivory/75 text-base italic leading-relaxed whitespace-pre-line">
        {preview}
      </blockquote>

      {/* Footer */}
      <div className="flex items-center justify-between mt-5 pt-4 border-t border-gold/10">
        <span className="font-cinzel text-xs tracking-widest text-ivory/35 uppercase">
          {poem.poemType}
        </span>
        <span className="font-cinzel text-xs tracking-widest text-gold/50 uppercase">
          {poem.theme}
        </span>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </article>
  );
}
