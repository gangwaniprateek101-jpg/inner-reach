import { useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../hooks/useActor';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Settings, BookOpen, Leaf, Feather, Lock } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import SegmentManager from '../components/admin/SegmentManager';
import PoemManager from '../components/admin/PoemManager';

export default function AdminPage() {
  const { identity, login, loginStatus } = useInternetIdentity();
  const { actor, isFetching } = useActor();
  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === 'logging-in';

  const { data: isAdmin, isLoading: adminLoading } = useQuery<boolean>({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching && isAuthenticated,
  });

  // Not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <Lock size={40} className="text-muted-foreground/40 mb-6" />
        <h2 className="font-spiritual text-3xl text-foreground mb-3">Author Access</h2>
        <p className="font-body text-muted-foreground mb-8 max-w-sm">
          Sign in to access the content management dashboard.
        </p>
        <button
          onClick={login}
          disabled={isLoggingIn}
          className="px-8 py-3 bg-primary text-primary-foreground font-body font-medium rounded-sm hover:opacity-90 transition-all disabled:opacity-50"
        >
          {isLoggingIn ? 'Signing in…' : 'Sign In'}
        </button>
        <Link to="/" className="mt-6 text-sm font-body text-muted-foreground hover:text-primary transition-colors">
          ← Return home
        </Link>
      </div>
    );
  }

  // Loading admin status
  if (adminLoading || isFetching) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="font-body text-muted-foreground text-sm">Verifying access…</p>
        </div>
      </div>
    );
  }

  // Not admin
  if (!isAdmin) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <Lock size={40} className="text-destructive/50 mb-6" />
        <h2 className="font-spiritual text-3xl text-foreground mb-3">Access Restricted</h2>
        <p className="font-body text-muted-foreground mb-8 max-w-sm">
          This area is reserved for the author. You do not have admin privileges.
        </p>
        <Link
          to="/"
          className="px-8 py-3 border border-border text-sm font-body text-muted-foreground hover:text-primary hover:border-primary/40 transition-all rounded-sm"
        >
          ← Return home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-parchment border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-10">
          <div className="flex items-center gap-3 mb-2">
            <Settings size={20} className="text-primary" />
            <span className="font-body text-xs tracking-widest uppercase text-muted-foreground">Admin Dashboard</span>
          </div>
          <h1 className="font-spiritual text-4xl text-foreground">Content Management</h1>
          <p className="font-body text-muted-foreground mt-2">
            Manage your spiritual writings, Ayurveda segments, and poetic expressions.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section className="container mx-auto px-4 sm:px-6 py-10">
        <Tabs defaultValue="ebooks">
          <TabsList className="mb-8 bg-muted/60 border border-border rounded-sm p-1 h-auto gap-1">
            <TabsTrigger value="ebooks" className="flex items-center gap-2 font-body text-sm rounded-sm data-[state=active]:bg-card data-[state=active]:shadow-xs">
              <BookOpen size={14} /> Spiritual eBooks
            </TabsTrigger>
            <TabsTrigger value="ayurveda" className="flex items-center gap-2 font-body text-sm rounded-sm data-[state=active]:bg-card data-[state=active]:shadow-xs">
              <Leaf size={14} /> Ayurveda
            </TabsTrigger>
            <TabsTrigger value="poetry" className="flex items-center gap-2 font-body text-sm rounded-sm data-[state=active]:bg-card data-[state=active]:shadow-xs">
              <Feather size={14} /> Poetic Essence
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ebooks">
            <SegmentManager bookId={BigInt(1)} sectionLabel="Spiritual eBooks" accentClass="text-primary" />
          </TabsContent>

          <TabsContent value="ayurveda">
            <SegmentManager bookId={BigInt(2)} sectionLabel="Ayurveda" accentClass="text-sage" />
          </TabsContent>

          <TabsContent value="poetry">
            <PoemManager />
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}
