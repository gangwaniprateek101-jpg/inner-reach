import React, { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Feather, Loader2, Search, X } from 'lucide-react';
import { useGetAllPoems } from '../hooks/useQueries';
import PoemCard from '../components/PoemCard';

const FEATURED_POETS = [
  // Indian Poets
  {
    name: 'Rabindranath Tagore',
    origin: 'India',
    era: '1861–1941',
    tradition: 'Indian',
    quote: 'Where the mind is without fear and the head is held high, into that heaven of freedom, let my country awake.',
    note: 'Nobel Laureate · Gitanjali',
  },
  {
    name: 'Mirabai',
    origin: 'Rajasthan, India',
    era: '1498–1547',
    tradition: 'Indian',
    quote: 'I have felt the swaying of the elephant\'s shoulders; and now you want me to climb on a jackass? Try to be serious.',
    note: 'Bhakti Poet · Devotee of Krishna',
  },
  {
    name: 'Kabir Das',
    origin: 'Varanasi, India',
    era: '1440–1518',
    tradition: 'Indian',
    quote: 'Do not go to the garden of flowers! O friend, go not there; in your body is the garden of flowers.',
    note: 'Mystic Poet · Sant Tradition',
  },
  {
    name: 'Gulzar',
    origin: 'Punjab, India',
    era: '1934–present',
    tradition: 'Indian',
    quote: 'Silence is the loudest scream. Sometimes the heart speaks in the language of tears.',
    note: 'Urdu Poet · Lyricist · Filmmaker',
  },
  {
    name: 'Faiz Ahmed Faiz',
    origin: 'Sialkot, Pakistan',
    era: '1911–1984',
    tradition: 'Indian',
    quote: 'Speak, for your lips are free; speak, your tongue is still your own; this straight body still is yours.',
    note: 'Urdu Poet · Revolutionary Voice',
  },
  // International Poets
  {
    name: 'Rumi',
    origin: 'Persia (Afghanistan)',
    era: '1207–1273',
    tradition: 'International',
    quote: 'Out beyond ideas of wrongdoing and rightdoing, there is a field. I\'ll meet you there.',
    note: 'Sufi Mystic · Masnavi',
  },
  {
    name: 'Khalil Gibran',
    origin: 'Lebanon',
    era: '1883–1931',
    tradition: 'International',
    quote: 'Your children are not your children. They are the sons and daughters of Life\'s longing for itself.',
    note: 'Lebanese-American · The Prophet',
  },
  {
    name: 'Pablo Neruda',
    origin: 'Chile',
    era: '1904–1973',
    tradition: 'International',
    quote: 'I want to do with you what spring does with the cherry trees.',
    note: 'Nobel Laureate · Twenty Love Poems',
  },
  {
    name: 'Rainer Maria Rilke',
    origin: 'Prague (Austria-Hungary)',
    era: '1875–1926',
    tradition: 'International',
    quote: 'Perhaps all the dragons in our lives are princesses who are only waiting to see us act, just once, with beauty and courage.',
    note: 'German Poet · Duino Elegies',
  },
  {
    name: 'Mary Oliver',
    origin: 'Ohio, USA',
    era: '1935–2019',
    tradition: 'International',
    quote: 'Tell me, what is it you plan to do with your one wild and precious life?',
    note: 'American Poet · Pulitzer Prize',
  },
];

export default function PoetryPage() {
  const { data: poems = [], isLoading } = useGetAllPoems();
  const [filter, setFilter] = useState<'all' | 'indian' | 'international'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPoems = poems.filter((poem) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'indian' && poem.isIndian) ||
      (filter === 'international' && !poem.isIndian);

    const matchesSearch =
      !searchQuery ||
      poem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      poem.poetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      poem.theme.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const indianPoets = FEATURED_POETS.filter((p) => p.tradition === 'Indian');
  const intlPoets = FEATURED_POETS.filter((p) => p.tradition === 'International');

  return (
    <div className="bg-onyx-deep min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/poetic-essence-hero.dim_1400x600.png"
            alt="Poetic essence — moonlit celestial landscape"
            className="w-full h-full object-cover opacity-35 grayscale"
          />
          <div className="absolute inset-0 hero-dim-overlay" />
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at center bottom, oklch(0.12 0.03 70 / 0.35) 0%, transparent 60%)',
            }}
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <p className="font-cinzel text-xs tracking-[0.3em] text-gold-dim uppercase mb-3">&#10022; Verse &amp; Vision &#10022;</p>
          <h1 className="font-cinzel text-4xl md:text-5xl lg:text-6xl text-ivory mb-4 leading-tight">
            Poetic <span className="text-gold golden-glow">Essence</span>
          </h1>
          <p className="font-garamond text-ivory/60 text-xl italic max-w-2xl leading-relaxed">
            From the banks of the Ganges to the shores of the Mediterranean &mdash; the eternal language of the soul, spoken across centuries and continents.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-onyx-deep to-transparent" />
      </section>

      {/* Rumi Featured Quote */}
      <section className="bg-onyx-surface border-y border-gold/20 py-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mb-6" />
          <p className="font-cinzel text-xs tracking-[0.3em] text-gold-dim uppercase mb-4">&#10022; Rumi &#10022;</p>
          <blockquote className="font-garamond text-2xl md:text-3xl text-ivory/80 italic leading-relaxed mb-4">
            &ldquo;The wound is the place where the Light enters you.&rdquo;
          </blockquote>
          <cite className="font-cinzel text-xs tracking-widest text-gold-dim not-italic">
            &mdash; Jal&amacr;l ad-D&imacr;n Muhammad R&umacr;m&imacr; &middot; 13th Century Sufi Mystic
          </cite>
          <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mt-6" />
        </div>
      </section>

      {/* Featured Poets Showcase */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="font-cinzel text-xs tracking-[0.3em] text-gold-dim uppercase mb-2">&#10022; Voices Across Time &#10022;</p>
          <h2 className="font-cinzel text-2xl md:text-3xl text-gold golden-glow-sm mb-3">Featured Poets</h2>
          <p className="font-garamond text-ivory/50 italic text-base max-w-xl mx-auto">
            Masters of verse from India and the world &mdash; their words transcend time, culture, and language.
          </p>
        </div>

        {/* Indian Poets */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 bg-gradient-to-r from-gold/30 to-transparent" />
            <p className="font-cinzel text-xs tracking-[0.25em] text-gold-dim uppercase">Indian Poets</p>
            <div className="h-px flex-1 bg-gradient-to-l from-gold/30 to-transparent" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {indianPoets.map((poet, i) => (
              <PoetCard key={i} poet={poet} />
            ))}
          </div>
        </div>

        {/* International Poets */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 bg-gradient-to-r from-gold/30 to-transparent" />
            <p className="font-cinzel text-xs tracking-[0.25em] text-gold-dim uppercase">International Poets</p>
            <div className="h-px flex-1 bg-gradient-to-l from-gold/30 to-transparent" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {intlPoets.map((poet, i) => (
              <PoetCard key={i} poet={poet} />
            ))}
          </div>
        </div>

        {/* Poems Collection */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-gold/30 to-transparent" />
            <p className="font-cinzel text-xs tracking-[0.3em] text-gold-dim uppercase">&#10022; The Collection &#10022;</p>
            <div className="h-px flex-1 bg-gradient-to-l from-gold/30 to-transparent" />
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
            <div className="flex items-center gap-2">
              {(['all', 'indian', 'international'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`font-cinzel text-xs tracking-widest px-4 py-2 border transition-all duration-300 capitalize ${
                    filter === f
                      ? 'border-gold/70 text-gold bg-gold/10'
                      : 'border-gold/20 text-ivory/50 hover:border-gold/40 hover:text-ivory/80'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gold/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search poems, poets, themes…"
                className="w-full bg-onyx-card border border-gold/20 text-ivory/80 font-garamond text-sm italic placeholder:text-ivory/25 pl-9 pr-8 py-2 focus:outline-none focus:border-gold/50 transition-colors duration-300"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ivory/30 hover:text-ivory/60"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-6 h-6 text-gold animate-spin mr-3" />
              <span className="font-cinzel text-xs tracking-widest text-gold-dim">Loading poems&hellip;</span>
            </div>
          ) : filteredPoems.length === 0 ? (
            <div className="text-center py-16 border border-gold/15 bg-onyx-card/50">
              <Feather className="w-10 h-10 text-gold/30 mx-auto mb-4" />
              <p className="font-garamond text-ivory/40 italic text-lg">
                {poems.length === 0
                  ? 'The poetry collection awaits its first verses.'
                  : 'No poems match your search.'}
              </p>
              {poems.length === 0 && (
                <p className="font-garamond text-ivory/25 text-sm mt-2">Visit the admin panel to add poems.</p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPoems.map((poem) => (
                <Link
                  key={poem.poemId.toString()}
                  to="/poem/$poemId"
                  params={{ poemId: poem.poemId.toString() }}
                >
                  <PoemCard poem={poem} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

interface PoetCardProps {
  poet: {
    name: string;
    origin: string;
    era: string;
    tradition: string;
    quote: string;
    note: string;
  };
}

function PoetCard({ poet }: PoetCardProps) {
  return (
    <div className="group bg-onyx-card border border-gold/20 p-5 hover:border-gold/50 hover:shadow-gold-sm transition-all duration-500">
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-cinzel text-gold text-sm leading-snug group-hover:golden-glow-sm transition-all duration-300">
          {poet.name}
        </h3>
        <span
          className={`shrink-0 font-cinzel text-xs tracking-widest px-2 py-0.5 border ${
            poet.tradition === 'Indian'
              ? 'border-gold/40 text-gold-dim bg-gold/5'
              : 'border-ivory/20 text-ivory/40 bg-ivory/5'
          }`}
        >
          {poet.tradition === 'Indian' ? 'IN' : 'INT'}
        </span>
      </div>

      <p className="font-cinzel text-xs tracking-widest text-gold-dim uppercase mb-1">{poet.origin}</p>
      <p className="font-cinzel text-xs tracking-widest text-ivory/30 mb-3">{poet.era}</p>

      <div className="h-px bg-gradient-to-r from-gold/25 to-transparent mb-3" />

      <blockquote className="font-garamond text-ivory/60 text-sm italic leading-relaxed mb-3">
        &ldquo;{poet.quote.length > 120 ? poet.quote.slice(0, 120) + '…' : poet.quote}&rdquo;
      </blockquote>

      <p className="font-cinzel text-xs tracking-widest text-ivory/25">{poet.note}</p>
    </div>
  );
}
