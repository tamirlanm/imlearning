import { useState } from 'react';

import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core';

import {
  SortableContext,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
  arrayMove
} from '@dnd-kit/sortable';

import { generateMoveName } from '../utils/moveNames';
import SortableMove from './SortableMove';

function SettingsModal({ moves, onSave, onClose }) {
  const [draft, setDraft] = useState(() =>
    moves.map(name => ({
      id: crypto.randomUUID(),
      name
    }))
  );

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  );

  function addMove() {
    const names = draft.map(move => move.name);

    const newMove = {
      id: crypto.randomUUID(),
      name: generateMoveName(names)
    };

    setDraft([...draft, newMove]);
  }

  function removeMove(id) {
    if (draft.length <= 3) return;

    setDraft(draft.filter(move => move.id !== id));
  }

  function updateMove(id, name) {
    setDraft(draft.map(move =>
      move.id === id
        ? { ...move, name }
        : move
    ));
  }

  function handleDragEnd({ active, over }) {
    if (!over || active.id === over.id) {
      return;
    }

    setDraft(previous => {
      const oldIndex = previous.findIndex(
        move => move.id === active.id
      );

      const newIndex = previous.findIndex(
        move => move.id === over.id
      );

      if (oldIndex === -1 || newIndex === -1) {
        return previous;
      }

      return arrayMove(previous, oldIndex, newIndex);
    });
  }

  function validate() {
    const names = draft.map(move => move.name.trim());

    if (names.length < 3 || names.length % 2 === 0) {
      return 'The number of moves must be odd and at least 3.';
    }

    if (names.some(name => name === '')) {
      return 'Move names cannot be empty.';
    }

    const unique = new Set(
      names.map(name => name.toLowerCase())
    );

    if (unique.size !== names.length) {
      return 'Move names must be unique.';
    }

    return '';
  }

  const error = validate();

  function handleSave() {
    if (error) return;

    onSave(draft.map(move => move.name.trim()));
  }

  return (
    <div className="fixed inset-0 bg-black/70
                    flex items-center justify-center p-4 z-50">

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Game settings"
        className="bg-slate-900 text-white rounded-2xl
                   p-6 w-full max-w-lg max-h-[85vh]
                   overflow-y-auto space-y-4"
      >

        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">
            Game settings
          </h2>

          <button
            onClick={onClose}
            aria-label="Close settings"
            className="text-slate-400 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>

        <p className="text-sm text-slate-400">
          Choose an odd number of moves: 3, 5, 7...
        </p>

        <p className="text-sm text-slate-400">
          Drag moves to reorder them. Each move beats
          the previous half of the moves in circular order.
        </p>

        <p className="text-sm text-slate-400">
          Each move beats the previous half of the moves
          in circular order.
        </p>
        
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={draft.map(move => move.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-2">

              {draft.map(move => (
                <SortableMove
                  key={move.id}
                  move={move}
                  onChange={updateMove}
                  onRemove={removeMove}
                  canRemove={draft.length > 3}
                />
              ))}

            </div>
          </SortableContext>
        </DndContext>

        <button
          onClick={addMove}
          className="w-full border border-dashed
                     border-slate-500 rounded-lg py-3
                     hover:bg-slate-800 cursor-pointer"
        >
          + Add move
        </button>

        <p className={`text-sm ${
          error ? 'text-red-400' : 'text-green-400'
        }`}>
          Total moves: {draft.length}
        </p>

        {error && (
          <p className="text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="flex gap-3">

          <button
            onClick={onClose}
            className="flex-1 bg-slate-700 hover:bg-slate-600
                       rounded-lg py-3 cursor-pointer"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            disabled={!!error}
            className="flex-1 bg-cyan-600 hover:bg-cyan-500
                       rounded-lg py-3 disabled:opacity-40
                       disabled:cursor-not-allowed"
          >
            Save settings
          </button>

        </div>

      </div>
    </div>
  );
}

export default SettingsModal;