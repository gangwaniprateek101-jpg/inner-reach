import React from 'react';
import { Link } from '@tanstack/react-router';
import { BookOpen, Leaf, Feather, ArrowRight } from 'lucide-react';
import LotusReflectionJourney from '../components/LotusReflectionJourney';

const PILLARS = [
  {
    to: '/ebooks',
    icon: BookOpen,
    title: 'Nature Essence',
    subtitle: 'eBooks',
    description:
      'Sacred texts and nature wisdom — ancient knowledge preserved in the living library of the forest, river, and sky.',
    accent: 'border-gold/30 hover:border-gold/60',
  },
  {
    to: '/ayurveda',
    icon: Leaf,
    title: 'Ayurveda Essence',
    subtitle: 'The Science of Life',
    description:
      'Five thousand years of healing wisdom — the art of living in harmony with nature\'s rhythms and the body\'s sacred intelligence.',
    accent: 'border-gold/30 hover:border-gold/60',
  },
  {
    to: '/poetry',
    icon: Feather,
    title: 'Poetic Essence',
    subtitle: 'Verse & Vision',
    description:
      'From Tagore to Rumi, Mirabai to Neruda — the eternal language of the soul, spoken across centuries and continents.',
    accent: 'border-gold/30 hover:border-gold/60',
  },
];

const QUOTES = [
  { text: 'The soul that sees beauty may sometimes walk alone.', author: 'Johann Wolfgang von Goethe' },
  { text: 'Out beyond ideas of wrongdoing and rightdoing, there is a field. I\'ll meet you there.', author: 'Rumi' },
  { text: 'Where the mind is without fear and the head is held high — into that heaven of freedom, let my country awake.', author: 'Rabindranath Tagore' },
];

export default function LandingPage() {
  return (
    <div className="bg-onyx-deep min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-banner.dim_1400x500.png"
            alt="Sacred landscape"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 hero-dim-overlay" />
          {/* Radiant center glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, oklch(0.15 0.04 70 / 0.3) 0%, transparent 70%)',
            }}
          />
        </div>

        {/* Hero content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <p className="font-cinzel text-xs tracking-[0.4em] text-gold-dim uppercase mb-6 fade-in-slow">
            &#10022; Ancient Wisdom &middot; Eternal Beauty &#10022;
          </p>

          <h1
            className="font-cinzel text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-ivory leading-tight mb-6 fade-in-slow"
            style={{ animationDelay: '0.2s' }}
          >
            The Lotus
            <br />
            <span className="text-gold golden-glow">Wisdom Path</span>
          </h1>

          <p
            className="font-garamond text-xl md:text-2xl text-ivory/65 italic leading-relaxed max-w-2xl mx-auto mb-10 fade-in-slow"
            style={{ animationDelay: '0.4s' }}
          >
            A sanctuary where Ayurveda, poetry, and sacred knowledge converge &mdash;
            guiding the seeker through the blooming journey of life.
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 fade-in-slow"
            style={{ animationDelay: '0.6s' }}
          >
            <Link
              to="/ebooks"
              className="flex items-center gap-3 font-cinzel text-sm tracking-widest border border-gold/50 text-gold px-8 py-4 hover:bg-gold/10 hover:border-gold/80 hover:shadow-gold-md transition-all duration-300"
            >
              Begin the Journey
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/poetry"
              className="flex items-center gap-3 font-cinzel text-sm tracking-widest border border-ivory/20 text-ivory/60 px-8 py-4 hover:border-ivory/40 hover:text-ivory/90 transition-all duration-300"
            >
              Explore Poetry
            </Link>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-onyx-deep to-transparent" />
      </section>

      {/* Lotus Reflection Journey */}
      <LotusReflectionJourney />

      {/* Three Pillars */}
      <section className="py-20 md:py-28 bg-onyx-deep">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-cinzel text-xs tracking-[0.3em] text-gold-dim uppercase mb-3">
              &#10022; Three Paths &#10022;
            </p>
            <h2 className="font-cinzel text-3xl md:text-4xl text-gold golden-glow mb-4">
              The Sacred Triad
            </h2>
            <p className="font-garamond text-ivory/55 text-lg italic max-w-xl mx-auto">
              Knowledge, healing, and beauty &mdash; the three pillars of the awakened life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map(({ to, icon: Icon, title, subtitle, description, accent }) => (
              <Link
                key={to}
                to={to}
                className={`group relative bg-onyx-card border ${accent} p-8 transition-all duration-500 hover:shadow-gold-md block`}
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 border border-gold/30 flex items-center justify-center group-hover:border-gold/60 group-hover:shadow-gold-sm transition-all duration-300">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-cinzel text-xs tracking-widest text-gold-dim uppercase">{subtitle}</p>
                  </div>
                </div>

                <h3 className="font-cinzel text-xl text-gold mb-3 group-hover:golden-glow-sm transition-all duration-300">
                  {title}
                </h3>

                <p className="font-garamond text-ivory/60 text-base italic leading-relaxed mb-6">
                  {description}
                </p>

                <div className="flex items-center gap-2 font-cinzel text-xs tracking-widest text-gold/60 group-hover:text-gold transition-colors duration-300">
                  Explore
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Rotating Quotes */}
      <section className="py-16 bg-onyx-surface border-y border-gold/15">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="font-cinzel text-xs tracking-[0.3em] text-gold-dim uppercase">
              &#10022; Voices of Eternity &#10022;
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {QUOTES.map((q, i) => (
              <div key={i} className="text-center">
                <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent mb-6" />
                <blockquote className="font-garamond text-ivory/70 text-base italic leading-relaxed mb-4">
                  &ldquo;{q.text}&rdquo;
                </blockquote>
                <cite className="font-cinzel text-xs tracking-widest text-gold-dim not-italic">
                  &mdash; {q.author}
                </cite>
                <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent mt-6" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
