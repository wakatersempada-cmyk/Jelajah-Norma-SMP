import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  ExploreObject3D,
  MissionDefinition,
  MissionProgress,
} from '../types/mpi';
import { BADGES } from '../data/curriculumData';
import { MissionStage3D } from './MissionStage3D';
import { ClassifyActivity } from './activities/ClassifyActivity';
import { SimulationActivity } from './activities/SimulationActivity';
import { MatchingActivity } from './activities/MatchingActivity';
import { QuizChallenge } from './activities/QuizChallenge';
import { soundFX } from '../utils/sound';

interface MissionWorkspaceProps {
  mission: MissionDefinition;
  progress: MissionProgress;
  hasNextMission: boolean;
  onExploreObject: (objectId: string) => void;
  onMarkActivityDone: (isSecondary?: boolean) => void;
  onRecordMistake: () => void;
  onCompleteMission: (quizScore: number, quizTotal: number) => void;
  onBackToMap: () => void;
  onGoNextMission: () => void;
}

type MissionStep = 'explore' | 'activity' | 'secondary' | 'quiz' | 'celebration';

export const MissionWorkspace: React.FC<MissionWorkspaceProps> = ({
  mission,
  progress,
  hasNextMission,
  onExploreObject,
  onMarkActivityDone,
  onRecordMistake,
  onCompleteMission,
  onBackToMap,
  onGoNextMission,
}) => {
  const [step, setStep] = useState<MissionStep>('explore');
  const [selectedObj, setSelectedObj] = useState<ExploreObject3D | null>(
    mission.exploreObjects[0] || null
  );
  const [celebrateTick, setCelebrateTick] = useState(0);
  const [quizResult, setQuizResult] = useState<{ score: number; total: number } | null>(
    progress.status === 'completed'
      ? { score: progress.quizScore, total: progress.quizTotal }
      : null
  );

  // Reset local step when switching missions
  useEffect(() => {
    setStep('explore');
    setSelectedObj(mission.exploreObjects[0] || null);
    setQuizResult(
      progress.status === 'completed'
        ? { score: progress.quizScore, total: progress.quizTotal }
        : null
    );
  }, [mission.id]);

  const handleObjectSelect = (obj: ExploreObject3D) => {
    setSelectedObj(obj);
    if (!progress.exploredIds.includes(obj.id)) {
      onExploreObject(obj.id);
    }
  };

  const allExplored = progress.exploredIds.length >= mission.exploreObjects.length;
  const hasSecondary = Boolean(mission.secondaryActivity);

  const stepsMeta: { id: MissionStep; label: string; done: boolean; unlocked: boolean }[] = [
    {
      id: 'explore',
      label: '1. Eksplorasi 3D',
      done: allExplored,
      unlocked: true,
    },
    {
      id: 'activity',
      label: '2. Aktivitas',
      done: progress.activityDone,
      unlocked: allExplored || progress.status === 'completed',
    },
    ...(hasSecondary
      ? [
          {
            id: 'secondary' as MissionStep,
            label: '3. Aksi 4 Lingkungan',
            done: progress.secondaryActivityDone,
            unlocked: progress.activityDone || progress.status === 'completed',
          },
        ]
      : []),
    {
      id: 'quiz',
      label: hasSecondary ? '4. Evaluasi' : '3. Tantangan',
      done: progress.status === 'completed' || quizResult !== null,
      unlocked:
        (hasSecondary ? progress.secondaryActivityDone : progress.activityDone) ||
        progress.status === 'completed',
    },
  ];

  const badge = BADGES.find((b) => b.id === mission.badgeId);

  const handleFinishMission = () => {
    const score = quizResult?.score ?? mission.quiz.length;
    const total = quizResult?.total ?? mission.quiz.length;
    soundFX.playMissionComplete();
    setCelebrateTick((c) => c + 1);
    onCompleteMission(score, total);
    setStep('celebration');
  };

  const renderActivityBlock = (
    act: NonNullable<MissionDefinition['activity']>,
    done: boolean,
    isSecondary: boolean
  ) => {
    if (act.type === 'classify') {
      return (
        <ClassifyActivity
          title={act.title}
          instruction={act.instruction}
          categories={act.categories}
          items={act.items}
          alreadyCompleted={done}
          onMistake={onRecordMistake}
          onSuccessFeedback={() => setCelebrateTick((c) => c + 1)}
          onComplete={() => onMarkActivityDone(isSecondary)}
        />
      );
    }
    if (act.type === 'simulation') {
      return (
        <SimulationActivity
          title={act.title}
          instruction={act.instruction}
          scenarios={act.scenarios}
          alreadyCompleted={done}
          onMistake={onRecordMistake}
          onSuccessFeedback={() => setCelebrateTick((c) => c + 1)}
          onComplete={() => onMarkActivityDone(isSecondary)}
        />
      );
    }
    return (
      <MatchingActivity
        title={act.title}
        instruction={act.instruction}
        pairs={act.pairs}
        alreadyCompleted={done}
        onMistake={onRecordMistake}
        onSuccessFeedback={() => setCelebrateTick((c) => c + 1)}
        onComplete={() => onMarkActivityDone(isSecondary)}
      />
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-4">
      {/* Top Mission Breadcrumb & Stepper */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 shadow-sm">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onBackToMap();
            }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Peta 3D</span>
          </button>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-slate-500">
              {mission.islandName} · Hadiah +{mission.xpReward} XP
            </p>
            <h1 className="text-base sm:text-xl font-bold text-slate-900 truncate">
              {mission.title}
            </h1>
          </div>
        </div>

        {/* Interactive Stage Stepper */}
        <div className="flex flex-wrap items-center gap-1.5">
          {stepsMeta.map((s) => (
            <button
              key={s.id}
              type="button"
              disabled={!s.unlocked}
              onClick={() => {
                soundFX.playClick();
                setStep(s.id);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                step === s.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : s.done
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200 cursor-pointer hover:bg-emerald-100'
                  : s.unlocked
                  ? 'bg-white text-slate-700 border-slate-200 cursor-pointer hover:bg-slate-50'
                  : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
              }`}
            >
              {s.done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
              <span>{s.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Two-Zone Educational Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Zone: Interactive 3D Diorama Stage */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex-1 min-h-[360px] lg:min-h-[480px]">
            <MissionStage3D
              mission={mission}
              selectedObjectId={selectedObj?.id || null}
              exploredIds={progress.exploredIds}
              celebrateTrigger={celebrateTick}
              onSelectObject={handleObjectSelect}
            />
          </div>

          {/* Key Summary Strip below 3D Stage */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 bg-white border border-slate-200 rounded-2xl p-3.5">
            {mission.summaryPoints.map((pt) => (
              <div key={pt.label} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-[11px] font-bold text-slate-500">{pt.label}</p>
                <p className="text-xs text-slate-800 mt-1 leading-relaxed">{pt.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Zone: Narrative, Concept Deck, Interactive Activity & Quiz */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-5">
            {/* Stage 1: Explore 3D Objects & Narrative */}
            {step === 'explore' && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-sky-50 border border-sky-200">
                  <div className="flex items-center gap-2 text-sky-800 font-bold text-xs mb-1">
                    <Compass className="w-4 h-4" />
                    <span>Narasi Petualangan</span>
                  </div>
                  <p className="text-sm text-slate-800 leading-relaxed">{mission.storyIntro}</p>
                </div>

                {selectedObj ? (
                  <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-sky-700">
                        {selectedObj.keyTerm} · Objek 3D Terpilih
                      </span>
                      <span className="text-xs font-semibold text-emerald-700">
                        {progress.exploredIds.includes(selectedObj.id) ? 'Sudah Dipelajari' : 'Baru Dibuka'}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{selectedObj.conceptTitle}</h3>
                    <p className="text-sm text-slate-700 leading-relaxed">{selectedObj.conceptBody}</p>
                    <div className="p-3 rounded-xl bg-white border border-slate-200">
                      <p className="text-xs font-bold text-slate-500 mb-1">Contoh Konkret Sehari-hari</p>
                      <p className="text-sm text-slate-800 leading-relaxed">{selectedObj.concreteExample}</p>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 rounded-xl border border-dashed border-slate-300 text-center text-sm text-slate-600">
                    Klik salah satu objek 3D di sebelah kiri untuk membuka materi pembelajaran.
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <p className="text-xs text-slate-600">
                    {allExplored
                      ? 'Semua objek 3D sudah ditemukan! Lanjutkan ke aktivitas interaktif.'
                      : `Buka semua objek 3D (${progress.exploredIds.length}/${mission.exploreObjects.length}) untuk melanjutkan.`}
                  </p>
                  <button
                    type="button"
                    disabled={!allExplored && progress.status !== 'completed'}
                    onClick={() => {
                      soundFX.playClick();
                      setStep('activity');
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      allExplored || progress.status === 'completed'
                        ? 'bg-sky-600 hover:bg-sky-700 text-white cursor-pointer'
                        : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <span>Lanjut ke Aktivitas</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Stage 2: Main Interactive Activity */}
            {step === 'activity' && (
              <div className="space-y-4">
                {renderActivityBlock(mission.activity, progress.activityDone, false)}

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setStep('explore')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Lihat Materi 3D</span>
                  </button>
                  <button
                    type="button"
                    disabled={!progress.activityDone && progress.status !== 'completed'}
                    onClick={() => {
                      soundFX.playClick();
                      setStep(hasSecondary ? 'secondary' : 'quiz');
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      progress.activityDone || progress.status === 'completed'
                        ? 'bg-sky-600 hover:bg-sky-700 text-white cursor-pointer'
                        : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <span>{hasSecondary ? 'Lanjut: Aksi 4 Lingkungan' : 'Lanjut ke Tantangan Kuis'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Stage 2B (Mission 5): 4 Environments Action Simulation */}
            {step === 'secondary' && mission.secondaryActivity && (
              <div className="space-y-4">
                {renderActivityBlock(mission.secondaryActivity, progress.secondaryActivityDone, true)}

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setStep('activity')}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Kembali ke Klasifikasi
                  </button>
                  <button
                    type="button"
                    disabled={!progress.secondaryActivityDone && progress.status !== 'completed'}
                    onClick={() => {
                      soundFX.playClick();
                      setStep('quiz');
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      progress.secondaryActivityDone || progress.status === 'completed'
                        ? 'bg-sky-600 hover:bg-sky-700 text-white cursor-pointer'
                        : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <span>Lanjut ke Evaluasi Akhir</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Stage 3: Quiz & Contextual Challenge */}
            {step === 'quiz' && (
              <div className="space-y-4">
                <QuizChallenge
                  questions={mission.quiz}
                  alreadyCompleted={progress.status === 'completed'}
                  onMistake={onRecordMistake}
                  onSuccessFeedback={() => setCelebrateTick((c) => c + 1)}
                  onCompleteQuiz={(score, total) => setQuizResult({ score, total })}
                />

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setStep(hasSecondary ? 'secondary' : 'activity')}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Kembali ke Aktivitas
                  </button>
                  <button
                    type="button"
                    disabled={!quizResult}
                    onClick={handleFinishMission}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      quizResult
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer shadow-sm'
                        : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Selesaikan Misi & Klaim Hadiah</span>
                  </button>
                </div>
              </div>
            )}

            {/* Stage 4: Mission Completion Celebration */}
            {step === 'celebration' && (
              <div className="py-4 text-center space-y-5">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center">
                  <Award className="w-9 h-9 text-amber-600" />
                </div>

                <div>
                  <p className="text-xs font-semibold text-emerald-700">Misi Berhasil Dituntaskan</p>
                  <h2 className="text-2xl font-bold text-slate-900 mt-1">{mission.title}</h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Nara berhasil menjaga harmoni di {mission.islandName} berkat pemahamanmu!
                  </p>
                </div>

                {/* Stars Display */}
                <div className="flex items-center justify-center gap-2">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-9 h-9 ${
                        s <= progress.starsEarned
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-slate-200'
                      }`}
                    />
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto text-left">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500">Perolehan XP</p>
                    <p className="text-lg font-bold text-slate-900 tabular-nums">
                      +{progress.xpEarned} XP
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500">Capaian Kuis</p>
                    <p className="text-lg font-bold text-slate-900 tabular-nums">
                      {progress.quizScore}/{progress.quizTotal} Tepat
                    </p>
                  </div>
                </div>

                {badge && (
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 max-w-md mx-auto text-left">
                    <p className="text-xs font-bold text-emerald-700">Lencana Pencapaian Terbuka</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">{badge.title}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{badge.description}</p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      onBackToMap();
                    }}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Kembali ke Peta 3D
                  </button>
                  {hasNextMission && (
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        onGoNextMission();
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold cursor-pointer shadow-sm"
                    >
                      <span>Lanjut ke Misi Berikutnya</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
