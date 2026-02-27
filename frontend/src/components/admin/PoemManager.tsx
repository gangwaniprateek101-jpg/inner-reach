import { useState } from 'react';
import { useGetAllPoems, useAddPoem } from '../../hooks/useQueries';
import { Plus, Trash2, Save, X, Loader2, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import type { Poem } from '../../backend';

interface PoemFormData {
  title: string;
  content: string;
  theme: string;
  poemType: string;
  poetName: string;
  isIndian: boolean;
  published: boolean;
}

const emptyForm: PoemFormData = {
  title: '',
  content: '',
  theme: '',
  poemType: '',
  poetName: '',
  isIndian: true,
  published: true,
};

export default function PoemManager() {
  const { data: poems, isLoading } = useGetAllPoems();
  const addPoem = useAddPoem();

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<PoemFormData>(emptyForm);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;

    await addPoem.mutateAsync({
      title: form.title,
      content: form.content,
      authorId: BigInt(1),
      published: form.published,
      componentId: BigInt(3),
      theme: form.theme,
      poemType: form.poemType,
      poetName: form.poetName,
      isIndian: form.isIndian,
    });

    setForm(emptyForm);
    setShowForm(false);
  };

  const handleCancel = () => {
    setShowForm(false);
    setForm(emptyForm);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-cinzel text-2xl text-gold">Poetic Essence</h2>
          <p className="font-garamond text-sm text-ivory/50 mt-1 italic">
            {poems?.length ?? 0} poem{(poems?.length ?? 0) !== 1 ? 's' : ''}
          </p>
        </div>
        {!showForm && (
          <Button
            onClick={() => setShowForm(true)}
            size="sm"
            className="font-cinzel text-xs tracking-widest gap-2"
          >
            <Plus size={14} /> Add Poem
          </Button>
        )}
      </div>

      {/* Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-onyx-card border border-gold/20 p-6 space-y-4"
        >
          <h3 className="font-cinzel text-lg text-gold">New Poem</h3>

          <div className="space-y-2">
            <Label className="font-cinzel text-xs tracking-widest text-gold-dim uppercase">Title *</Label>
            <Input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Poem title…"
              className="font-garamond text-base bg-onyx-surface border-gold/20 text-ivory"
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="font-cinzel text-xs tracking-widest text-gold-dim uppercase">Content *</Label>
            <Textarea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder={"Write your poem here…\nLine breaks are preserved."}
              className="font-garamond text-base min-h-[200px] resize-y bg-onyx-surface border-gold/20 text-ivory"
              required
            />
            <p className="font-garamond text-xs text-ivory/30 italic">Line breaks will be preserved in the published poem.</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="font-cinzel text-xs tracking-widest text-gold-dim uppercase">Poet Name</Label>
              <Input
                value={form.poetName}
                onChange={(e) => setForm({ ...form, poetName: e.target.value })}
                placeholder="e.g. Rumi, Tagore…"
                className="font-garamond bg-onyx-surface border-gold/20 text-ivory"
              />
            </div>
            <div className="space-y-2">
              <Label className="font-cinzel text-xs tracking-widest text-gold-dim uppercase">Origin</Label>
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, isIndian: true })}
                  className={`flex-1 font-cinzel text-xs tracking-widest px-3 py-2 border transition-all duration-200 ${
                    form.isIndian
                      ? 'border-gold/60 text-gold bg-gold/10'
                      : 'border-gold/20 text-ivory/40 hover:border-gold/40'
                  }`}
                >
                  Indian
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, isIndian: false })}
                  className={`flex-1 font-cinzel text-xs tracking-widest px-3 py-2 border transition-all duration-200 ${
                    !form.isIndian
                      ? 'border-ivory/40 text-ivory bg-ivory/10'
                      : 'border-gold/20 text-ivory/40 hover:border-ivory/30'
                  }`}
                >
                  International
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="font-cinzel text-xs tracking-widest text-gold-dim uppercase">Theme Tag</Label>
              <Input
                value={form.theme}
                onChange={(e) => setForm({ ...form, theme: e.target.value })}
                placeholder="e.g. Silence, Awakening…"
                className="font-garamond bg-onyx-surface border-gold/20 text-ivory"
              />
            </div>
            <div className="space-y-2">
              <Label className="font-cinzel text-xs tracking-widest text-gold-dim uppercase">Poem Type</Label>
              <Input
                value={form.poemType}
                onChange={(e) => setForm({ ...form, poemType: e.target.value })}
                placeholder="e.g. Free verse, Haiku…"
                className="font-garamond bg-onyx-surface border-gold/20 text-ivory"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setForm({ ...form, published: !form.published })}
              className={`flex items-center gap-2 px-4 py-2 border font-cinzel text-xs tracking-widest transition-all ${
                form.published
                  ? 'border-gold/50 text-gold bg-gold/5'
                  : 'border-gold/20 text-ivory/40'
              }`}
            >
              {form.published ? <Eye size={14} /> : <EyeOff size={14} />}
              {form.published ? 'Published' : 'Draft'}
            </button>
          </div>

          {addPoem.isError && (
            <p className="text-sm text-destructive font-garamond italic">Failed to add poem. Please try again.</p>
          )}

          <div className="flex gap-3 pt-2">
            <Button type="submit" disabled={addPoem.isPending} size="sm" className="font-cinzel text-xs tracking-widest gap-2">
              {addPoem.isPending ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              Save Poem
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={handleCancel} className="font-cinzel text-xs tracking-widest gap-2">
              <X size={14} /> Cancel
            </Button>
          </div>
        </form>
      )}

      {/* Poems list */}
      {isLoading ? (
        <div className="flex items-center gap-2 py-8 text-ivory/40">
          <Loader2 size={18} className="animate-spin text-gold" />
          <span className="font-cinzel text-xs tracking-widest">Loading&hellip;</span>
        </div>
      ) : !poems || poems.length === 0 ? (
        <div className="text-center py-12 border border-gold/15 bg-onyx-card/50">
          <p className="font-garamond text-lg text-ivory/40 italic">No poems yet</p>
          <p className="font-garamond text-sm text-ivory/25 italic mt-1">Add your first poem above.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {poems.map((poem) => (
            <PoemListItem
              key={poem.poemId.toString()}
              poem={poem}
              onDelete={() => setDeleteConfirm(poem.poemId.toString())}
            />
          ))}
        </div>
      )}

      {/* Delete confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-onyx-deep/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-onyx-card border border-gold/25 p-6 max-w-sm w-full shadow-gold-md">
            <h3 className="font-cinzel text-xl text-gold mb-2">Delete Poem?</h3>
            <p className="font-garamond text-sm text-ivory/50 italic mb-6">
              This action cannot be undone. The poem will be permanently removed.
            </p>
            <div className="flex gap-3">
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setDeleteConfirm(null)}
                className="font-cinzel text-xs tracking-widest gap-2"
              >
                <Trash2 size={13} />
                Delete
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDeleteConfirm(null)}
                className="font-cinzel text-xs tracking-widest"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PoemListItem({ poem, onDelete }: { poem: Poem; onDelete: () => void }) {
  return (
    <div className="bg-onyx-card border border-gold/15 p-4 flex items-start gap-4 group hover:border-gold/30 transition-colors duration-300">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <span className="font-cinzel text-base text-gold">{poem.title}</span>
          {poem.poetName && (
            <span className="font-cinzel text-xs tracking-widest text-gold-dim">— {poem.poetName}</span>
          )}
          {poem.theme && (
            <Badge variant="outline" className="text-xs font-cinzel tracking-widest border-gold/30 text-gold-dim">
              {poem.theme}
            </Badge>
          )}
          <Badge
            variant={poem.published ? 'default' : 'secondary'}
            className="text-xs font-cinzel tracking-widest"
          >
            {poem.published ? 'Published' : 'Draft'}
          </Badge>
          <Badge
            variant="outline"
            className={`text-xs font-cinzel tracking-widest ${
              poem.isIndian ? 'border-gold/30 text-gold-dim' : 'border-ivory/20 text-ivory/40'
            }`}
          >
            {poem.isIndian ? 'Indian' : 'International'}
          </Badge>
        </div>
        <p className="font-garamond text-sm text-ivory/40 italic line-clamp-2 whitespace-pre-line">
          {poem.content}
        </p>
      </div>
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-destructive hover:text-destructive"
          onClick={onDelete}
        >
          <Trash2 size={13} />
        </Button>
      </div>
    </div>
  );
}
