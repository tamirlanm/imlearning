import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function SortableMove({ move, onChange, onRemove, canRemove }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition
  } = useSortable({ id: move.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex gap-2"
    >

      <button
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        aria-label={`Reorder ${move.name}`}
        className="bg-slate-800 border border-slate-700
                   px-3 rounded-lg cursor-grab
                   active:cursor-grabbing touch-none"
      >
        ⠿
      </button>

      <input
        value={move.name}
        onChange={e => onChange(move.id, e.target.value)}
        className="flex-1 min-w-0 bg-slate-800
                   border border-slate-700
                   rounded-lg px-3 py-2"
      />

      <button
        onClick={() => onRemove(move.id)}
        disabled={!canRemove}
        aria-label={`Remove ${move.name}`}
        className="bg-red-600 px-4 rounded-lg
                   disabled:opacity-30"
      >
        ×
      </button>

    </div>
  );
}

export default SortableMove;