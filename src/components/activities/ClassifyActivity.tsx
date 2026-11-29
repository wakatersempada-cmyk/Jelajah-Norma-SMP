import React, { useState } from 'react';
import { CheckCircle2, GripVertical, HelpCircle, Sparkles } from 'lucide-react';
import { ClassifyCategory, ClassifyItem } from '../../types/mpi';
import { soundFX } from '../../utils/sound';

interface ClassifyActivityProps {
  title: string;
  instruction: string;
  categories: ClassifyCategory[];
  items: ClassifyItem[];
  alreadyCompleted: boolean;
  onMistake: () => void;
  onSuccessFeedback: () => void;
  onComplete: () => void;
}

export const ClassifyActivity: React.FC<ClassifyActivityProps> = ({
  title,
  instruction,
  categories,
  items,
  alreadyCompleted,
  onMistake,
  onSuccessFeedback,
  onComplete,
}) => {
  const [placedMap, setPlacedMap] = useState<Record<string, string>>(() => {
    if (!alreadyCompleted) return {};
    const init: Record<string, string> = {};
    items.forEach((it) => {
      init[it.id] = it.correctCategoryId;
    });
    return init;
  });

  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'correct' | 'hint';
    title: string;
    message: string;
  } | null>(null);

  const remainingItems = items.filter((it) => !placedMap[it.id]);
  const allPlaced = remainingItems.length === 0;

  const attemptPlace = (itemId: string, categoryId: string) => {
    const item = items.find((i) => i.id === itemId);
    if (!item || placedMap[itemId]) return;

    if (item.correctCategoryId === categoryId) {
      soundFX.playCorrect();
      onSuccessFeedback();
      const next = { ...placedMap, [itemId]: categoryId };
      setPlacedMap(next);
      setSelectedItemId(null);
      setDraggedItemId(null);
      setFeedback({
        type: 'correct',
        title: 'Tepat Sekali!',
        message: item.correctExplanation,
      });
      if (Object.keys(next).length === items.length) {
        onComplete();
      }
    } else {
      soundFX.playHint();
      onMistake();
      setFeedback({
        type: 'hint',
        title: 'Coba Periksa Lagi',
        message: item.wrongHint,
      });
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-600 mt-1">{instruction}</p>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`p-3.5 rounded-xl border text-sm ${
            feedback.type === 'correct'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {feedback.type === 'correct' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            )}
            <div>
              <p className="font-bold">{feedback.title}</p>
              <p className="mt-0.5 leading-relaxed">{feedback.message}</p>
            </div>
          </div>
        </div>
      )}

      {/* Unplaced Items Tray */}
      {!allPlaced ? (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-500">
            Kartu Perilaku ({remainingItems.length} tersisa) · Seret kartu atau ketuk kartu lalu pilih kategori:
          </p>
          <div className="space-y-2">
            {remainingItems.map((item) => {
              const isSelected = selectedItemId === item.id;
              return (
                <div
                  key={item.id}
                  draggable
                  onDragStart={() => setDraggedItemId(item.id)}
                  onDragEnd={() => setDraggedItemId(null)}
                  onClick={() => {
                    soundFX.playClick();
                    setSelectedItemId(isSelected ? null : item.id);
                  }}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-sm transition-all cursor-pointer select-none ${
                    isSelected
                      ? 'bg-sky-50 border-sky-600 ring-2 ring-sky-200 text-slate-900'
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <GripVertical className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="leading-snug font-medium">{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-900">
          <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
          <p className="text-sm font-semibold">
            Semua kartu perilaku telah berhasil kamu kelompokkan dengan tepat!
          </p>
        </div>
      )}

      {/* Drop / Tap Category Baskets */}
      <div className={`grid gap-3 ${categories.length > 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {categories.map((cat) => {
          const placedInCat = items.filter((it) => placedMap[it.id] === cat.id);
          return (
            <div
              key={cat.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (draggedItemId) attemptPlace(draggedItemId, cat.id);
              }}
              onClick={() => {
                if (selectedItemId) attemptPlace(selectedItemId, cat.id);
              }}
              className={`p-3.5 rounded-xl border transition-colors ${
                selectedItemId
                  ? 'border-dashed border-sky-500 bg-sky-50/40 cursor-pointer hover:bg-sky-50'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <h4 className="font-bold text-sm text-slate-900">{cat.label}</h4>
                <span className="text-xs font-semibold text-slate-500 tabular-nums">
                  {placedInCat.length}
                </span>
              </div>
              <p className="text-xs text-slate-600 mb-2.5">{cat.description}</p>

              {placedInCat.length > 0 ? (
                <ul className="space-y-1.5">
                  {placedInCat.map((it) => (
                    <li
                      key={it.id}
                      className="flex items-start gap-2 text-xs bg-white border border-slate-200 rounded-lg p-2 text-slate-700"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{it.text}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-400 italic py-2">
                  {selectedItemId ? 'Ketuk di sini untuk memasukkan kartu terpilih' : 'Letakkan kartu yang sesuai di sini'}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
