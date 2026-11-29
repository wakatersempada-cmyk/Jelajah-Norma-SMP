import React, { useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, Link2, Sparkles } from 'lucide-react';
import { MatchingPair } from '../../types/mpi';
import { soundFX } from '../../utils/sound';

interface MatchingActivityProps {
  title: string;
  instruction: string;
  pairs: MatchingPair[];
  alreadyCompleted: boolean;
  onMistake: () => void;
  onSuccessFeedback: () => void;
  onComplete: () => void;
}

export const MatchingActivity: React.FC<MatchingActivityProps> = ({
  title,
  instruction,
  pairs,
  alreadyCompleted,
  onMistake,
  onSuccessFeedback,
  onComplete,
}) => {
  const [matchedIds, setMatchedIds] = useState<string[]>(() =>
    alreadyCompleted ? pairs.map((p) => p.id) : []
  );
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'correct' | 'hint';
    text: string;
  } | null>(null);

  // Deterministic shuffled right column so it isn't trivially 1-to-1 aligned
  const rightColumn = useMemo(() => {
    const arr = [...pairs];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (i * 3 + 1) % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [pairs]);

  const handleRightClick = (rightPair: MatchingPair) => {
    if (!selectedLeftId || matchedIds.includes(rightPair.id)) return;

    if (selectedLeftId === rightPair.id) {
      soundFX.playCorrect();
      onSuccessFeedback();
      const next = [...matchedIds, rightPair.id];
      setMatchedIds(next);
      setSelectedLeftId(null);
      setFeedback({ type: 'correct', text: rightPair.explanation });
      if (next.length === pairs.length) {
        onComplete();
      }
    } else {
      soundFX.playHint();
      onMistake();
      const leftItem = pairs.find((p) => p.id === selectedLeftId);
      setFeedback({
        type: 'hint',
        text: `Pasangan untuk "${leftItem?.leftText}" belum tepat. Coba perhatikan apakah konsepnya merujuk pada tata pergaulan masyarakat (Kesopanan) atau aturan resmi negara (Hukum).`,
      });
    }
  };

  const allMatched = matchedIds.length === pairs.length;

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-slate-900">{title}</h3>
          <span className="text-xs font-semibold text-slate-500 tabular-nums">
            {matchedIds.length}/{pairs.length} cocok
          </span>
        </div>
        <p className="text-sm text-slate-600 mt-1">{instruction}</p>
      </div>

      {feedback && (
        <div
          className={`p-3.5 rounded-xl border text-sm flex items-start gap-2.5 ${
            feedback.type === 'correct'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          {feedback.type === 'correct' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          )}
          <p className="leading-relaxed">{feedback.text}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Left Column */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-500">1. Pilih Konsep / Ciri:</p>
          {pairs.map((p) => {
            const matched = matchedIds.includes(p.id);
            const selected = selectedLeftId === p.id;
            return (
              <button
                key={p.id}
                type="button"
                disabled={matched}
                onClick={() => {
                  soundFX.playClick();
                  setSelectedLeftId(selected ? null : p.id);
                }}
                className={`w-full text-left p-3 rounded-xl border text-sm font-semibold transition-all flex items-center justify-between gap-2 ${
                  matched
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800 cursor-default'
                    : selected
                    ? 'bg-sky-600 text-white border-sky-600 cursor-pointer'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-sky-400 cursor-pointer'
                }`}
              >
                <span>{p.leftText}</span>
                {matched ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Link2 className={`w-4 h-4 shrink-0 ${selected ? 'text-white' : 'text-slate-400'}`} />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Column */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-500">2. Pilih Pasangan Penjelasan:</p>
          {rightColumn.map((p) => {
            const matched = matchedIds.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                disabled={matched || !selectedLeftId}
                onClick={() => handleRightClick(p)}
                className={`w-full text-left p-3 rounded-xl border text-sm transition-all ${
                  matched
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800 cursor-default'
                    : selectedLeftId
                    ? 'bg-white border-sky-400 hover:bg-sky-50 text-slate-800 cursor-pointer'
                    : 'bg-slate-50 border-slate-200 text-slate-500 cursor-not-allowed'
                }`}
              >
                <span className="leading-snug block">{p.rightText}</span>
              </button>
            );
          })}
        </div>
      </div>

      {allMatched && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-emerald-900 text-sm">
          <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
          <span className="font-semibold">
            Mantap! Kamu berhasil menjodohkan seluruh karakteristik norma kesopanan dan norma hukum.
          </span>
        </div>
      )}
    </div>
  );
};
