import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, Lightbulb, Trophy } from 'lucide-react';
import { QuizQuestion } from '../../types/mpi';
import { soundFX } from '../../utils/sound';

interface QuizChallengeProps {
  questions: QuizQuestion[];
  alreadyCompleted: boolean;
  onMistake: () => void;
  onSuccessFeedback: () => void;
  onCompleteQuiz: (correctCount: number, totalCount: number) => void;
}

export const QuizChallenge: React.FC<QuizChallengeProps> = ({
  questions,
  alreadyCompleted,
  onMistake,
  onSuccessFeedback,
  onCompleteQuiz,
}) => {
  const [qIndex, setQIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [solvedQuestions, setSolvedQuestions] = useState<string[]>(() =>
    alreadyCompleted ? questions.map((q) => q.id) : []
  );
  const [firstTryWrongIds, setFirstTryWrongIds] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);

  const currentQ = questions[qIndex];
  const chosenOpt = currentQ.options.find((o) => o.id === selectedOptionId) || null;
  const isSolved = solvedQuestions.includes(currentQ.id);
  const allSolved = solvedQuestions.length === questions.length;

  const handleChoose = (optId: string) => {
    if (isSolved) return;
    setSelectedOptionId(optId);
    const opt = currentQ.options.find((o) => o.id === optId);
    if (!opt) return;

    if (opt.isCorrect) {
      soundFX.playCorrect();
      onSuccessFeedback();
      const nextSolved = [...solvedQuestions, currentQ.id];
      setSolvedQuestions(nextSolved);
      if (nextSolved.length === questions.length) {
        const cleanFirstTry = questions.length - firstTryWrongIds.length;
        onCompleteQuiz(cleanFirstTry, questions.length);
      }
    } else {
      soundFX.playHint();
      onMistake();
      if (!firstTryWrongIds.includes(currentQ.id)) {
        setFirstTryWrongIds((prev) => [...prev, currentQ.id]);
      }
    }
  };

  const handleNext = () => {
    soundFX.playClick();
    setSelectedOptionId(null);
    setShowHint(false);
    setQIndex((i) => Math.min(questions.length - 1, i + 1));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-lg font-bold text-slate-900">Tantangan & Kuis Pemahaman</h3>
        <span className="text-xs font-semibold text-slate-500 tabular-nums">
          Soal {qIndex + 1} dari {questions.length}
        </span>
      </div>

      {/* Question Step Bar */}
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
        {questions.map((q, idx) => {
          const solved = solvedQuestions.includes(q.id);
          const active = idx === qIndex;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                soundFX.playClick();
                setQIndex(idx);
                setSelectedOptionId(null);
                setShowHint(false);
              }}
              className={`py-1.5 px-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white border-slate-900'
                  : solved
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              No. {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Case Context if any */}
      {currentQ.contextCase && (
        <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-sm text-slate-800 leading-relaxed">
          <span className="text-xs font-bold text-sky-800 block mb-1">Studi Kasus:</span>
          {currentQ.contextCase}
        </div>
      )}

      {/* Question Prompt */}
      <p className="text-base font-bold text-slate-900 leading-snug">{currentQ.prompt}</p>

      {/* Options */}
      <div className="space-y-2">
        {currentQ.options.map((opt, idx) => {
          const isPicked = selectedOptionId === opt.id;
          const letter = String.fromCharCode(65 + idx);
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleChoose(opt.id)}
              className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all flex items-start gap-3 ${
                isSolved && opt.isCorrect
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                  : isPicked && !opt.isCorrect
                  ? 'bg-amber-50 border-amber-400 text-amber-950'
                  : 'bg-white border-slate-200 hover:border-sky-400 text-slate-800 cursor-pointer'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                  isSolved && opt.isCorrect
                    ? 'bg-emerald-600 text-white'
                    : isPicked && !opt.isCorrect
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {letter}
              </span>
              <span className="leading-snug font-medium">{opt.text}</span>
            </button>
          );
        })}
      </div>

      {/* Hint Toggle */}
      {!isSolved && (
        <div>
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>{showHint ? 'Sembunyikan Petunjuk' : 'Butuh Petunjuk?'}</span>
          </button>
          {showHint && (
            <p className="mt-2 p-3 rounded-lg bg-slate-100 text-xs text-slate-700 leading-relaxed">
              {currentQ.hint}
            </p>
          )}
        </div>
      )}

      {/* Immediate Informative Feedback */}
      {chosenOpt && (
        <div
          className={`p-4 rounded-xl border text-sm space-y-2 ${
            chosenOpt.isCorrect
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : 'bg-amber-50 border-amber-200 text-amber-950'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {chosenOpt.isCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            )}
            <div className="space-y-1">
              <p className="font-bold">
                {chosenOpt.isCorrect ? 'Jawaban Tepat & Terbukti!' : 'Belum Tepat — Mari Pahami Alasannya'}
              </p>
              <p className="leading-relaxed">{chosenOpt.feedback}</p>
            </div>
          </div>

          {!chosenOpt.isCorrect && (
            <p className="text-xs font-semibold text-amber-800">
              Coba pilih kembali jawaban yang paling sesuai berdasarkan penjelasan di atas.
            </p>
          )}

          {chosenOpt.isCorrect && qIndex < questions.length - 1 && (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>Soal Berikutnya</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {allSolved && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-center gap-3 text-amber-950">
          <Trophy className="w-6 h-6 text-amber-600 shrink-0" />
          <div>
            <p className="text-sm font-bold">Seluruh Tantangan Kuis Terselesaikan!</p>
            <p className="text-xs text-amber-800 mt-0.5">
              Klik tombol "Selesaikan Misi & Klaim Hadiah" di bawah untuk menyimpan poin XP dan bintangmu.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
