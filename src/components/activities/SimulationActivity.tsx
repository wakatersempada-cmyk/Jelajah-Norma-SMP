import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, Sparkles } from 'lucide-react';
import { SimulationOption, SimulationScenario } from '../../types/mpi';
import { soundFX } from '../../utils/sound';

interface SimulationActivityProps {
  title: string;
  instruction: string;
  scenarios: SimulationScenario[];
  alreadyCompleted: boolean;
  onMistake: () => void;
  onSuccessFeedback: () => void;
  onComplete: () => void;
}

export const SimulationActivity: React.FC<SimulationActivityProps> = ({
  title,
  instruction,
  scenarios,
  alreadyCompleted,
  onMistake,
  onSuccessFeedback,
  onComplete,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [chosenOption, setChosenOption] = useState<SimulationOption | null>(null);
  const [resolvedIds, setResolvedIds] = useState<string[]>(() =>
    alreadyCompleted ? scenarios.map((s) => s.id) : []
  );

  const scenario = scenarios[currentIndex];
  const allResolved = resolvedIds.length === scenarios.length;

  const handleSelectOption = (opt: SimulationOption) => {
    setChosenOption(opt);
    if (opt.isRecommended) {
      soundFX.playCorrect();
      onSuccessFeedback();
      if (!resolvedIds.includes(scenario.id)) {
        const next = [...resolvedIds, scenario.id];
        setResolvedIds(next);
        if (next.length === scenarios.length) {
          onComplete();
        }
      }
    } else {
      soundFX.playHint();
      onMistake();
    }
  };

  const handleNextScenario = () => {
    soundFX.playClick();
    setChosenOption(null);
    setCurrentIndex((i) => Math.min(scenarios.length - 1, i + 1));
  };

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-slate-900">{title}</h3>
          <span className="text-xs font-semibold text-slate-500 tabular-nums">
            Situasi {currentIndex + 1}/{scenarios.length}
          </span>
        </div>
        <p className="text-sm text-slate-600 mt-1">{instruction}</p>
      </div>

      {/* Scenario Selector Dots/Steps */}
      <div className="flex flex-wrap gap-1.5">
        {scenarios.map((sc, idx) => {
          const done = resolvedIds.includes(sc.id);
          const active = idx === currentIndex;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => {
                soundFX.playClick();
                setCurrentIndex(idx);
                setChosenOption(null);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white border-slate-900'
                  : done
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {sc.environment}
            </button>
          );
        })}
      </div>

      {/* Scenario Narrative Card */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
        <p className="text-xs font-semibold text-sky-700">{scenario.environment}</p>
        <p className="text-sm text-slate-800 leading-relaxed">{scenario.situation}</p>
        <p className="text-sm font-bold text-slate-900 pt-1">{scenario.question}</p>
      </div>

      {/* Decision Options */}
      <div className="space-y-2">
        {scenario.options.map((opt) => {
          const isChosen = chosenOption?.id === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelectOption(opt)}
              className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all cursor-pointer ${
                isChosen
                  ? opt.isRecommended
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                    : 'bg-amber-50 border-amber-400 text-amber-950'
                  : 'bg-white border-slate-200 hover:border-sky-400 text-slate-800'
              }`}
            >
              <span className="font-medium leading-snug block">{opt.label}</span>
            </button>
          );
        })}
      </div>

      {/* Consequence & Insight Feedback */}
      {chosenOption && (
        <div
          className={`p-4 rounded-xl border text-sm space-y-2 ${
            chosenOption.isRecommended
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : 'bg-amber-50 border-amber-200 text-amber-950'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {chosenOption.isRecommended ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            )}
            <div className="space-y-1">
              <p className="font-bold">Dampak: {chosenOption.consequenceTitle}</p>
              <p className="leading-relaxed">{chosenOption.feedback}</p>
              <p className="text-xs font-semibold pt-1 opacity-90">
                Pelajaran Norma: {chosenOption.normInsight}
              </p>
            </div>
          </div>

          {!chosenOption.isRecommended && (
            <p className="text-xs font-semibold text-amber-800 pt-1">
              Silakan pilih kembali tindakan yang lebih selaras dengan norma untuk melanjutkan.
            </p>
          )}

          {chosenOption.isRecommended && currentIndex < scenarios.length - 1 && (
            <button
              type="button"
              onClick={handleNextScenario}
              className="inline-flex items-center gap-1.5 px-4 py-2 mt-1 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>Lanjut ke Situasi Berikutnya</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {allResolved && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-emerald-900 text-sm">
          <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
          <span className="font-semibold">
            Semua simulasi pengambilan keputusan telah diselesaikan dengan bijak!
          </span>
        </div>
      )}
    </div>
  );
};
