/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { Award, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { MISSIONS } from './data/curriculumData';
import {
  AppView,
  MissionId,
  MissionProgress,
  PlayerProgressState,
  StudentProfile,
} from './types/mpi';
import { WorldMap3D } from './components/WorldMap3D';
import { MissionWorkspace } from './components/MissionWorkspace';
import {
  GuideView,
  IntroIdentityView,
  ObjectivesView,
  OpeningScreen,
} from './components/OpeningAndIntroViews';
import { RewardsReportView } from './components/RewardsReportView';
import { PedagogicalBlueprintModal } from './components/PedagogicalBlueprintModal';
import { soundFX } from './utils/sound';

const STORAGE_KEY = 'jelajah-norma-progress-v1';

function createInitialProgress(): PlayerProgressState {
  const missions = {} as Record<MissionId, MissionProgress>;
  MISSIONS.forEach((m) => {
    missions[m.id] = {
      status: 'not_started',
      exploredIds: [],
      activityDone: false,
      secondaryActivityDone: !m.secondaryActivity,
      quizScore: 0,
      quizTotal: m.quiz.length,
      mistakesCount: 0,
      starsEarned: 0,
      xpEarned: 0,
    };
  });

  return {
    profile: { name: '', grade: 'VII-A' },
    missions,
    unlockedBadges: [],
    reflectionNote: '',
  };
}

function loadSavedProgress(): PlayerProgressState {
  if (typeof window === 'undefined') return createInitialProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as PlayerProgressState;
    const base = createInitialProgress();
    MISSIONS.forEach((m) => {
      if (parsed.missions?.[m.id]) {
        base.missions[m.id] = { ...base.missions[m.id], ...parsed.missions[m.id] };
      }
    });
    return {
      profile: parsed.profile || base.profile,
      missions: base.missions,
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
      reflectionNote: parsed.reflectionNote || '',
    };
  } catch {
    return createInitialProgress();
  }
}

export default function App() {
  const [state, setState] = useState<PlayerProgressState>(() => loadSavedProgress());
  const [view, setView] = useState<AppView>('opening');
  const [activeMissionId, setActiveMissionId] = useState<MissionId>('misi-1');
  const [blueprintOpen, setBlueprintOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    soundFX.setMuted(next);
    if (!next) soundFX.playClick();
  };

  const { totalXP, totalStars, completedCount } = useMemo(() => {
    let xp = 0;
    let stars = 0;
    let done = 0;
    MISSIONS.forEach((m) => {
      const p = state.missions[m.id];
      xp += p.xpEarned;
      stars += p.starsEarned;
      if (p.status === 'completed') done += 1;
    });
    return { totalXP: xp, totalStars: stars, completedCount: done };
  }, [state.missions]);

  const hasExistingProgress =
    Boolean(state.profile.name) ||
    Object.values(state.missions).some((m) => m.status !== 'not_started' || m.exploredIds.length > 0);

  const activeMissionIndex = MISSIONS.findIndex((m) => m.id === activeMissionId);
  const activeMission = MISSIONS[activeMissionIndex] || MISSIONS[0];

  const handleSaveProfile = (profile: StudentProfile) => {
    setState((prev) => ({ ...prev, profile }));
    setView('map');
  };

  const handleEnterMission = (id: MissionId) => {
    setActiveMissionId(id);
    setState((prev) => {
      const cur = prev.missions[id];
      if (cur.status === 'not_started') {
        return {
          ...prev,
          missions: {
            ...prev.missions,
            [id]: { ...cur, status: 'in_progress' },
          },
        };
      }
      return prev;
    });
    setView('mission');
  };

  const handleExploreObject = (missionId: MissionId, objectId: string) => {
    setState((prev) => {
      const cur = prev.missions[missionId];
      if (cur.exploredIds.includes(objectId)) return prev;
      return {
        ...prev,
        missions: {
          ...prev.missions,
          [missionId]: {
            ...cur,
            status: cur.status === 'completed' ? 'completed' : 'in_progress',
            exploredIds: [...cur.exploredIds, objectId],
          },
        },
      };
    });
  };

  const handleMarkActivityDone = (missionId: MissionId, isSecondary = false) => {
    setState((prev) => {
      const cur = prev.missions[missionId];
      return {
        ...prev,
        missions: {
          ...prev.missions,
          [missionId]: {
            ...cur,
            activityDone: isSecondary ? cur.activityDone : true,
            secondaryActivityDone: isSecondary ? true : cur.secondaryActivityDone,
          },
        },
      };
    });
  };

  const handleRecordMistake = (missionId: MissionId) => {
    setState((prev) => {
      const cur = prev.missions[missionId];
      return {
        ...prev,
        missions: {
          ...prev.missions,
          [missionId]: {
            ...cur,
            mistakesCount: cur.mistakesCount + 1,
          },
        },
      };
    });
  };

  const handleCompleteMission = (
    missionId: MissionId,
    quizScore: number,
    quizTotal: number
  ) => {
    const missionDef = MISSIONS.find((m) => m.id === missionId)!;
    setState((prev) => {
      const cur = prev.missions[missionId];
      const calculatedStars =
        cur.mistakesCount <= 1 ? 3 : cur.mistakesCount <= 3 ? 2 : 1;
      const bestStars = Math.max(cur.starsEarned, calculatedStars);
      const bestScore = Math.max(cur.quizScore, quizScore);
      const xpEarned = Math.max(cur.xpEarned, missionDef.xpReward);

      const nextMissions: Record<MissionId, MissionProgress> = {
        ...prev.missions,
        [missionId]: {
          ...cur,
          status: 'completed',
          activityDone: true,
          secondaryActivityDone: true,
          quizScore: bestScore,
          quizTotal,
          starsEarned: bestStars,
          xpEarned,
          completedAt: new Date().toISOString(),
        },
      };

      const nextBadges = new Set(prev.unlockedBadges);
      nextBadges.add(missionDef.badgeId);

      // Check Master badge (all 5 missions completed & at least 12 total stars)
      const allDone = MISSIONS.every((m) => nextMissions[m.id].status === 'completed');
      const sumStars = MISSIONS.reduce((acc, m) => acc + nextMissions[m.id].starsEarned, 0);
      if (allDone && sumStars >= 12) {
        nextBadges.add('badge-master');
      }

      return {
        ...prev,
        missions: nextMissions,
        unlockedBadges: Array.from(nextBadges),
      };
    });
  };

  const handleResetProgress = () => {
    const fresh = createInitialProgress();
    setState(fresh);
    setActiveMissionId('misi-1');
    setView('opening');
  };

  const navigate = (target: AppView) => {
    soundFX.playClick();
    setMobileMenuOpen(false);
    setView(target);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Clean 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigate('opening')}
            className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Jelajah Norma
          </button>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => navigate('map')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'map' || view === 'mission'
                  ? 'text-sky-700 font-semibold underline underline-offset-8'
                  : ''
              }`}
            >
              Peta 3D
            </button>
            <button
              type="button"
              onClick={() => navigate('guide')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'guide' ? 'text-sky-700 font-semibold underline underline-offset-8' : ''
              }`}
            >
              Petunjuk
            </button>
            <button
              type="button"
              onClick={() => navigate('objectives')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'objectives' ? 'text-sky-700 font-semibold underline underline-offset-8' : ''
              }`}
            >
              Tujuan
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setBlueprintOpen(true);
              }}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Rancangan Guru
            </button>
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? 'Nyalakan efek suara' : 'Bisukan efek suara'}
              className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{muted ? 'Senyap' : 'Suara'}</span>
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action (Rewards & Progress Summary) + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate('rewards')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            >
              <Award className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Capaian · {totalXP} XP</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menu navigasi"
              className="md:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => navigate('map')}
              className="px-3 py-2 rounded-lg bg-slate-100 text-xs font-semibold text-slate-800"
            >
              Peta 3D
            </button>
            <button
              type="button"
              onClick={() => navigate('guide')}
              className="px-3 py-2 rounded-lg bg-slate-100 text-xs font-semibold text-slate-800"
            >
              Petunjuk
            </button>
            <button
              type="button"
              onClick={() => navigate('objectives')}
              className="px-3 py-2 rounded-lg bg-slate-100 text-xs font-semibold text-slate-800"
            >
              Tujuan
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setBlueprintOpen(true);
              }}
              className="px-3 py-2 rounded-lg bg-slate-100 text-xs font-semibold text-slate-800"
            >
              Rancangan Guru
            </button>
            <button
              type="button"
              onClick={toggleSound}
              className="px-3 py-2 rounded-lg bg-slate-100 text-xs font-semibold text-slate-800"
            >
              {muted ? 'Nyalakan Suara' : 'Matikan Suara'}
            </button>
          </div>
        )}
      </header>

      {/* Main Content View */}
      <main className="flex-1 flex flex-col">
        {view === 'opening' && (
          <OpeningScreen
            missionsProgress={state.missions}
            hasExistingProgress={hasExistingProgress}
            onStart={() => setView('intro')}
            onResumeMap={() => setView('map')}
            onOpenGuide={() => setView('guide')}
            onOpenObjectives={() => setView('objectives')}
          />
        )}

        {view === 'intro' && (
          <IntroIdentityView
            profile={state.profile}
            onSaveProfileAndContinue={handleSaveProfile}
          />
        )}

        {view === 'guide' && (
          <GuideView
            onGoObjectives={() => setView('objectives')}
            onGoMap={() => setView(state.profile.name ? 'map' : 'intro')}
          />
        )}

        {view === 'objectives' && (
          <ObjectivesView
            onGoGuide={() => setView('guide')}
            onGoMap={() => setView(state.profile.name ? 'map' : 'intro')}
          />
        )}

        {view === 'map' && (
          <div className="relative w-full h-[calc(100vh-65px)] min-h-[520px]">
            <WorldMap3D
              missions={MISSIONS}
              progressMap={state.missions}
              selectedMissionId={activeMissionId}
              onSelectMission={setActiveMissionId}
              onEnterMission={handleEnterMission}
              studentName={state.profile.name}
            />
          </div>
        )}

        {view === 'mission' && (
          <MissionWorkspace
            mission={activeMission}
            progress={state.missions[activeMission.id]}
            hasNextMission={activeMissionIndex < MISSIONS.length - 1}
            onExploreObject={(objId) => handleExploreObject(activeMission.id, objId)}
            onMarkActivityDone={(isSec) => handleMarkActivityDone(activeMission.id, isSec)}
            onRecordMistake={() => handleRecordMistake(activeMission.id)}
            onCompleteMission={(score, total) =>
              handleCompleteMission(activeMission.id, score, total)
            }
            onBackToMap={() => setView('map')}
            onGoNextMission={() => {
              const next = MISSIONS[activeMissionIndex + 1];
              if (next) handleEnterMission(next.id);
              else setView('rewards');
            }}
          />
        )}

        {view === 'rewards' && (
          <RewardsReportView
            state={state}
            totalXP={totalXP}
            totalStars={totalStars}
            completedCount={completedCount}
            onUpdateReflection={(text) =>
              setState((prev) => ({ ...prev, reflectionNote: text }))
            }
            onOpenMission={handleEnterMission}
            onBackToMap={() => setView('map')}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      <PedagogicalBlueprintModal
        open={blueprintOpen}
        onClose={() => setBlueprintOpen(false)}
      />
    </div>
  );
}
