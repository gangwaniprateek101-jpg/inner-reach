import React, { useState } from 'react';
import { Sparkles, Loader2, RefreshCw } from 'lucide-react';
import { useLotusReflection } from '../hooks/useQueries';
import type { PoemResponse } from '../backend';

const INTROSPECTIVE_PROMPTS = [
  'How do you see your journey unfolding?',
  'What wisdom are you seeking today?',
  'Where does your heart find stillness?',
  'What truth are you ready to embrace?',
  'Which season of life are you walking through?',
];

function ReflectionCard({ poem, index }: { poem: PoemResponse; index: number }) {
  return (
    <div
      className="relative border border-gold/30 bg-onyx-card p-6 transition-all duration-700 hover:border-gold/60 hover:shadow-gold-md fade-in-slow"
      style={{ animationDelay: `${index * 0.2}s` }}
    >
      {/* Golden top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="mb-3 flex items-start justify-between gap-4">
        <h3 className="font-cinzel text-gold text-lg golden-glow-sm leading-tight">{poem.title}</h3>
        <span className="shrink-0 text-xs font-cinzel tracking-widest text-gold-dim border border-gold/20 px-2 py-0.5">
          {poem.theme}
        </span>
      </div>

      <blockquote className="font-garamond text-ivory/85 text-base italic leading-relaxed whitespace-pre-line mb-4">
        {poem.content.length > 300 ? poem.content.slice(0, 300) + '…' : poem.content}
      </blockquote>

      <div className="flex items-center gap-2 mt-4">
        <div className="h-px flex-1 bg-gradient-to-r from-gold/30 to-transparent" />
        <span className="font-cinzel text-xs text-gold-dim tracking-widest">— {poem.poetName}</span>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
    </div>
  );
}

export default function LotusReflectionJourney() {
  const [query, setQuery] = useState('');
  const [activePrompt, setActivePrompt] = useState<string | null>(null);
  const { reflections, isSearching, isError, searchReflections, reset } = useLotusReflection();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    searchReflections({ searchText: query.trim() });
  };

  const handlePromptClick = (prompt: string) => {
    setActivePrompt(prompt);
    setQuery(prompt);
    searchReflections({ searchText: prompt });
  };

  const handleReset = () => {
    setQuery('');
    setActivePrompt(null);
    reset();
  };

  return (
    <section className="relative w-full overflow-hidden bg-onyx-deep py-20 md:py-28">
      {/* Radiant background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Lotus Image */}
        <div className="flex justify-center mb-10">
          <div className="relative w-48 h-48 md:w-64 md:h-64">
            <img
              src="/assets/generated/lotus-reflection-hero.dim_1400x800.png"
              alt="Blooming Lotus"
              className="w-full h-full object-cover rounded-full lotus-bloom"
              style={{
                maskImage: 'radial-gradient(circle, black 60%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(circle, black 60%, transparent 100%)',
              }}
            />
            {/* Outer golden ring */}
            <div className="absolute inset-0 rounded-full border border-gold/30 pulse-gold" />
            <div className="absolute -inset-3 rounded-full border border-gold/15" />
            <div className="absolute -inset-6 rounded-full border border-gold/08" />
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-10">
          <p className="font-cinzel text-xs tracking-[0.3em] text-gold-dim uppercase mb-3">
            ✦ Inner Reflection ✦
          </p>
          <h2 className="font-cinzel text-3xl md:text-4xl text-gold golden-glow mb-4 leading-tight">
            The Lotus Journey
          </h2>
          <p className="font-garamond text-ivory/70 text-lg md:text-xl italic max-w-2xl mx-auto leading-relaxed">
            As the lotus blooms untouched by muddy waters, so too does the soul rise through life's depths.
            Share your query — receive the wisdom of poets and sages.
          </p>
        </div>

        {/* Introspective Prompt Chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {INTROSPECTIVE_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handlePromptClick(prompt)}
              className={`font-garamond text-sm px-4 py-2 border transition-all duration-300 italic ${
                activePrompt === prompt
                  ? 'border-gold/70 text-gold bg-gold/10 shadow-gold-sm'
                  : 'border-gold/25 text-ivory/60 hover:border-gold/50 hover:text-ivory/90 hover:bg-gold/5'
              }`}
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Query Form */}
        <form onSubmit={handleSubmit} className="mb-10">
          <div className="relative">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Write your reflection, question, or the theme you seek wisdom on…"
              rows={3}
              className="w-full bg-onyx-card border border-gold/30 text-ivory/90 font-garamond text-base italic placeholder:text-ivory/30 px-5 py-4 resize-none focus:outline-none focus:border-gold/60 focus:shadow-gold-sm transition-all duration-300"
            />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
          </div>

          <div className="flex items-center justify-between mt-4 gap-4">
            {reflections.length > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="flex items-center gap-2 font-cinzel text-xs tracking-widest text-gold-dim hover:text-gold transition-colors"
              >
                <RefreshCw className="w-3 h-3" />
                New Reflection
              </button>
            )}
            <div className="flex-1" />
            <button
              type="submit"
              disabled={isSearching || !query.trim()}
              className="flex items-center gap-3 font-cinzel text-sm tracking-widest bg-transparent border border-gold/50 text-gold px-8 py-3 hover:bg-gold/10 hover:border-gold/80 hover:shadow-gold-md transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isSearching ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Seeking…
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Seek Wisdom
                </>
              )}
            </button>
          </div>
        </form>

        {/* Error State */}
        {isError && (
          <div className="text-center py-6 border border-red-900/40 bg-red-950/20 mb-8">
            <p className="font-garamond text-red-400 italic">
              The waters are still. Please try again with a different reflection.
            </p>
          </div>
        )}

        {/* Results */}
        {reflections.length > 0 && (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <hr className="golden-divider mb-4" />
              <p className="font-cinzel text-xs tracking-[0.25em] text-gold-dim uppercase">
                ✦ Wisdom Received ✦
              </p>
              <hr className="golden-divider mt-4" />
            </div>
            {reflections.map((poem, i) => (
              <ReflectionCard key={`${poem.title}-${i}`} poem={poem} index={i} />
            ))}
          </div>
        )}

        {/* Empty state after search */}
        {!isSearching && reflections.length === 0 && query && !isError && (
          <div className="text-center py-10 border border-gold/15 bg-onyx-card/50">
            <div className="text-4xl mb-3 opacity-40">🪷</div>
            <p className="font-garamond text-ivory/50 italic text-lg">
              The lotus awaits more poems to be added to the collection.
            </p>
            <p className="font-garamond text-ivory/30 text-sm mt-2">
              Visit the admin panel to seed poems and wisdom.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
