import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Segment, Book, Poem, Author, PoemQuery, PoemResponse } from '../backend';

// ── Segments ──────────────────────────────────────────────────────────────────

export function useGetAllSegments() {
  const { actor, isFetching } = useActor();

  return useQuery<Segment[]>({
    queryKey: ['segments'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllSegments();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetSegmentsByBook(bookId: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<Segment[]>({
    queryKey: ['segments', 'book', bookId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSegmentsByBook(bookId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddSegment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      bookId,
      text,
      pageNumber,
      order,
    }: {
      bookId: bigint;
      text: string;
      pageNumber: bigint;
      order: bigint;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addSegment(bookId, text, pageNumber, order);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['segments'] });
    },
  });
}

export function useUpdateSegmentOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      segmentId,
      newOrder,
    }: {
      segmentId: bigint;
      newOrder: bigint;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateSegmentOrder(segmentId, newOrder);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['segments'] });
    },
  });
}

// ── Books ─────────────────────────────────────────────────────────────────────

export function useGetAllBooks() {
  const { actor, isFetching } = useActor();

  return useQuery<Book[]>({
    queryKey: ['books'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBooks();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddBook() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      title,
      description,
      authorIds,
      publicationDate,
    }: {
      title: string;
      description: string;
      authorIds: bigint[];
      publicationDate: bigint;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addBook(title, description, authorIds, publicationDate);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
    },
  });
}

// ── Authors ───────────────────────────────────────────────────────────────────

export function useGetAllAuthors() {
  const { actor, isFetching } = useActor();

  return useQuery<Author[]>({
    queryKey: ['authors'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllAuthors();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddAuthor() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, bio }: { name: string; bio: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addAuthor(name, bio);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authors'] });
    },
  });
}

// ── Poems ─────────────────────────────────────────────────────────────────────

export function useGetAllPoems() {
  const { actor, isFetching } = useActor();

  return useQuery<Poem[]>({
    queryKey: ['poems'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPoems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddPoem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      title,
      content,
      authorId,
      published,
      componentId,
      theme,
      poemType,
      poetName,
      isIndian,
    }: {
      title: string;
      content: string;
      authorId: bigint;
      published: boolean;
      componentId: bigint;
      theme: string;
      poemType: string;
      poetName: string;
      isIndian: boolean;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addPoem(title, content, authorId, published, componentId, theme, poemType, poetName, isIndian);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['poems'] });
    },
  });
}

// ── Lotus Reflection Journey ──────────────────────────────────────────────────

export function useLotusReflection() {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  const mutation = useMutation<PoemResponse[], Error, PoemQuery>({
    mutationFn: async (poemQuery: PoemQuery) => {
      if (!actor) throw new Error('Actor not available');
      return actor.lotusReflections(poemQuery);
    },
  });

  const searchReflections = (query: PoemQuery) => {
    mutation.mutate(query);
  };

  return {
    reflections: mutation.data ?? [],
    isSearching: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
    searchReflections,
    reset: mutation.reset,
  };
}

// ── Admin ─────────────────────────────────────────────────────────────────────

export function useIsAdmin() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

// ── User Profile ──────────────────────────────────────────────────────────────

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, bio }: { name: string; bio: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile({ name, bio });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}
