import { useState } from 'react';
import { useGetAllSegments, useAddSegment, useUpdateSegmentOrder } from '../../hooks/useQueries';
import { Plus, Edit2, Trash2, Save, X, Loader2, GripVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import type { Segment } from '../../backend';

interface SegmentManagerProps {
  bookId: bigint;
  sectionLabel: string;
  accentClass: string;
}

interface SegmentFormData {
  text: string;
  pageNumber: string;
  order: string;
}

const emptyForm: SegmentFormData = { text: '', pageNumber: '1', order: '1' };

export default function SegmentManager({ bookId, sectionLabel, accentClass }: SegmentManagerProps) {
  const { data: allSegments, isLoading } = useGetAllSegments();
  const addSegment = useAddSegment();
  const updateOrder = useUpdateSegmentOrder();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<SegmentFormData>(emptyForm);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const segments = allSegments?.filter((s) => s.bookId === bookId) ?? [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.text.trim()) return;

    const order = BigInt(parseInt(form.order) || 1);
    const pageNumber = BigInt(parseInt(form.pageNumber) || 1);

    if (editingId) {
      await updateOrder.mutateAsync({ segmentId: BigInt(editingId), newOrder: order });
      setEditingId(null);
    } else {
      await addSegment.mutateAsync({ bookId, text: form.text, pageNumber, order });
    }

    setForm(emptyForm);
    setShowForm(false);
  };

  const handleEdit = (segment: Segment) => {
    setEditingId(segment.segmentId.toString());
    setForm({
      text: segment.text,
      pageNumber: segment.pageNumber.toString(),
      order: segment.order.toString(),
    });
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const isPending = addSegment.isPending || updateOrder.isPending;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className={`font-spiritual text-2xl ${accentClass}`}>{sectionLabel}</h2>
          <p className="font-body text-sm text-muted-foreground mt-1">
            {segments.length} segment{segments.length !== 1 ? 's' : ''}
          </p>
        </div>
        {!showForm && (
          <Button
            onClick={() => { setShowForm(true); setEditingId(null); setForm(emptyForm); }}
            size="sm"
            className="font-body gap-2 rounded-sm"
          >
            <Plus size={14} /> Add Segment
          </Button>
        )}
      </div>

      {/* Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-card border border-border p-6 space-y-4 animate-fade-in"
        >
          <h3 className="font-spiritual text-lg text-foreground">
            {editingId ? 'Edit Segment Order' : 'New Segment'}
          </h3>

          {!editingId && (
            <div className="space-y-2">
              <Label className="font-body text-sm">Content *</Label>
              <Textarea
                value={form.text}
                onChange={(e) => setForm({ ...form, text: e.target.value })}
                placeholder="Write your segment content here…"
                className="font-spiritual text-base min-h-[160px] resize-y rounded-sm"
                required
              />
            </div>
          )}

          {editingId && (
            <div className="bg-muted/50 p-4 rounded-sm">
              <p className="font-body text-xs text-muted-foreground mb-2 uppercase tracking-widest">Current content</p>
              <p className="font-spiritual text-sm text-foreground line-clamp-3">{form.text}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="font-body text-sm">Page Number</Label>
              <Input
                type="number"
                min="1"
                value={form.pageNumber}
                onChange={(e) => setForm({ ...form, pageNumber: e.target.value })}
                className="font-body rounded-sm"
              />
            </div>
            <div className="space-y-2">
              <Label className="font-body text-sm">Order / Sequence</Label>
              <Input
                type="number"
                min="1"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: e.target.value })}
                className="font-body rounded-sm"
              />
            </div>
          </div>

          {(addSegment.isError || updateOrder.isError) && (
            <p className="text-sm text-destructive font-body">
              {editingId ? 'Failed to update order.' : 'Failed to add segment.'} Please try again.
            </p>
          )}

          <div className="flex gap-3 pt-2">
            <Button type="submit" disabled={isPending} size="sm" className="font-body gap-2 rounded-sm">
              {isPending ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              {editingId ? 'Update Order' : 'Save Segment'}
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={handleCancel} className="font-body gap-2 rounded-sm">
              <X size={14} /> Cancel
            </Button>
          </div>
        </form>
      )}

      {/* Segments list */}
      {isLoading ? (
        <div className="flex items-center gap-2 py-8 text-muted-foreground">
          <Loader2 size={18} className="animate-spin" />
          <span className="font-body text-sm">Loading&hellip;</span>
        </div>
      ) : segments.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-border rounded-sm">
          <p className="font-spiritual text-lg text-muted-foreground">No segments yet</p>
          <p className="font-body text-sm text-muted-foreground mt-1">Add your first segment above.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {segments.map((segment) => (
            <div
              key={segment.segmentId.toString()}
              className="bg-card border border-border p-4 flex items-start gap-4 group"
            >
              <GripVertical size={16} className="text-muted-foreground/40 mt-1 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-body text-xs text-muted-foreground">
                    Order: {Number(segment.order)} &middot; Page: {Number(segment.pageNumber)}
                  </span>
                </div>
                <p className="font-spiritual text-sm text-foreground line-clamp-2">{segment.text}</p>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-sm"
                  onClick={() => handleEdit(segment)}
                >
                  <Edit2 size={13} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-sm text-destructive hover:text-destructive"
                  onClick={() => setDeleteConfirm(segment.segmentId.toString())}
                >
                  <Trash2 size={13} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border p-6 max-w-sm w-full shadow-spiritual animate-fade-in">
            <h3 className="font-spiritual text-xl text-foreground mb-2">Delete Segment?</h3>
            <p className="font-body text-sm text-muted-foreground mb-6">
              This action cannot be undone. The segment will be permanently removed.
            </p>
            <div className="flex gap-3">
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setDeleteConfirm(null)}
                className="font-body rounded-sm gap-2"
              >
                <Trash2 size={13} />
                Delete
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDeleteConfirm(null)}
                className="font-body rounded-sm"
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
