import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  HelpCircle,
  Map,
  Play,
  Target,
  UserCheck,
} from 'lucide-react';
import { LEARNING_OBJECTIVES, MISSIONS, USAGE_GUIDE_STEPS } from '../data/curriculumData';
import { MissionId, MissionProgress, StudentProfile } from '../types/mpi';
import { WorldMap3D } from './WorldMap3D';
import { soundFX } from '../utils/sound';

interface OpeningScreenProps {
  missionsProgress: Record<MissionId, MissionProgress>;
  hasExistingProgress: boolean;
  onStart: () => void;
  onResumeMap: () => void;
  onOpenGuide: () => void;
  onOpenObjectives: () => void;
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({
  missionsProgress,
  hasExistingProgress,
  onStart,
  onResumeMap,
  onOpenGuide,
  onOpenObjectives,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative min-h-[calc(100vh-65px)] w-full overflow-hidden flex items-center justify-center p-4 sm:p-8 bg-sky-100">
      {/* Live 3D World Rotating Gently in Background */}
      <div className="absolute inset-0 z-0 opacity-95">
        <WorldMap3D
          missions={MISSIONS}
          progressMap={missionsProgress}
          selectedMissionId="misi-1"
          onSelectMission={() => {}}
          onEnterMission={() => {}}
          studentName=""
          readOnlyBackdrop
        />
      </div>

      {/* Subtle Contrast Scrim */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-slate-900/55 via-slate-900/20 to-sky-900/25 pointer-events-none" />

      {/* Center Hero Card */}
      <div className="relative z-10 max-w-4xl w-full bg-white/95 border border-slate-200 rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold text-sky-700 tracking-wide">
              Multimedia Pembelajaran Interaktif 3D · PPKn Kelas VII SMP
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight text-balance">
              JELAJAH NORMA
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              Ikuti petualangan seru bersama Nara menjelajahi lima pulau virtual 3D.
              Pahami pengertian norma, bedakan jenis serta sanksinya, selesaikan tantangan
              nyata, dan wujudkan kehidupan yang tertib serta adil.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                if (hasExistingProgress) onResumeMap();
                else onStart();
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm sm:text-base shadow-sm transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{hasExistingProgress ? 'Lanjutkan Petualangan' : 'Mulai Petualangan'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onOpenGuide();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition-colors cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Petunjuk</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onOpenObjectives();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition-colors cursor-pointer"
            >
              <Target className="w-4 h-4" />
              <span>Tujuan Belajar</span>
            </button>
          </div>
        </div>

        {/* Cover Illustration Preview */}
        <div className="md:col-span-5 relative min-h-[220px] bg-sky-50 border-t md:border-t-0 md:border-l border-slate-200">
          {!imgError ? (
            <img
              src="/src/assets/images/jelajah_norma_world_1795916512824.jpg"
              alt="Ilustrasi kepulauan dunia 3D Jelajah Norma"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-sky-100 to-emerald-100">
              <Compass className="w-12 h-12 text-sky-600 mb-2" />
              <p className="font-bold text-slate-800">5 Pulau Petualangan Norma</p>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent text-white">
            <p className="text-xs font-semibold">5 Misi · 4 Norma · 6 Lencana</p>
            <p className="text-[11px] text-slate-200">Kompatibel Laptop, Tablet & Smartphone</p>
          </div>
        </div>
      </div>
    </div>
  );
};

interface IntroIdentityViewProps {
  profile: StudentProfile;
  onSaveProfileAndContinue: (profile: StudentProfile) => void;
}

export const IntroIdentityView: React.FC<IntroIdentityViewProps> = ({
  profile,
  onSaveProfileAndContinue,
}) => {
  const [name, setName] = useState(profile.name);
  const [grade, setGrade] = useState(profile.grade || 'VII-A');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFX.playClick();
    onSaveProfileAndContinue({
      name: name.trim() || 'Penjelajah Muda',
      grade: grade.trim() || 'VII',
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Identity Form */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700">
              <UserCheck className="w-4 h-4" />
              <span>Identitas Penjelajah</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
              Selamat Datang di Dunia Jelajah Norma
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sebelum berangkat menjelajahi lima pulau bersama Nara, tuliskan nama dan
              kelasmu terlebih dahulu agar seluruh poin XP, bintang, dan rekap hasil
              belajarmu tercatat rapi.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 pt-2">
              <div>
                <label htmlFor="student-name" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Nama Lengkap / Nama Panggilan
                </label>
                <input
                  id="student-name"
                  type="text"
                  maxLength={40}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Nadia Putri"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label htmlFor="student-grade" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Kelas
                </label>
                <select
                  id="student-grade"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  {['VII-A', 'VII-B', 'VII-C', 'VII-D', 'VII-E', 'VII-F', 'VII-G', 'VII-H'].map((cls) => (
                    <option key={cls} value={cls}>
                      Kelas {cls}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer shadow-sm"
              >
                <span>Simpan & Lihat Peta Petualangan 3D</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Adventure Overview */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
            <BookOpen className="w-4 h-4" />
            <span>Peta Rute Lima Misi</span>
          </div>
          <h3 className="text-xl font-bold text-slate-900">Apa Saja yang Akan Kamu Jelajahi?</h3>
          <div className="space-y-2.5">
            {MISSIONS.map((m) => (
              <div
                key={m.id}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-bold text-slate-900">{m.title}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{m.subtitle}</p>
                </div>
                <span className="text-xs font-semibold text-sky-700 whitespace-nowrap shrink-0 tabular-nums">
                  +{m.xpReward} XP
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

interface GuideViewProps {
  onGoObjectives: () => void;
  onGoMap: () => void;
}

export const GuideView: React.FC<GuideViewProps> = ({ onGoObjectives, onGoMap }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-sky-700">Panduan Siswa</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Petunjuk Penggunaan MPI Jelajah Norma
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onGoObjectives();
              }}
              className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Lihat Tujuan Belajar
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onGoMap();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold cursor-pointer"
            >
              <Map className="w-4 h-4" />
              <span>Ke Peta 3D</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {USAGE_GUIDE_STEPS.map((st) => (
            <div key={st.step} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-sky-700 tabular-nums">Langkah {st.step}</span>
              <h3 className="text-base font-bold text-slate-900">{st.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{st.detail}</p>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-950">
          <p className="font-bold">Tips Penilaian Bintang</p>
          <p className="mt-1 text-xs sm:text-sm leading-relaxed">
            Setiap misi memiliki maksimal 3 bintang. Jawablah aktivitas dan kuis dengan cermat:
            0–1 kesalahan meraih 3 bintang, 2–3 kesalahan meraih 2 bintang, dan menyelesaikan misi
            tetap meraih minimal 1 bintang penuh. Kamu selalu bisa mengulang misi untuk memperbaiki skor!
          </p>
        </div>
      </div>
    </div>
  );
};

interface ObjectivesViewProps {
  onGoGuide: () => void;
  onGoMap: () => void;
}

export const ObjectivesView: React.FC<ObjectivesViewProps> = ({ onGoGuide, onGoMap }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-emerald-700">Kurikulum PPKn Kelas VII SMP</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Tujuan Pembelajaran
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Seluruh tujuan pembelajaran berikut diwujudkan langsung melalui eksplorasi objek 3D, simulasi, dan tantangan misi.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onGoGuide();
              }}
              className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Petunjuk Penggunaan
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onGoMap();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold cursor-pointer"
            >
              <Map className="w-4 h-4" />
              <span>Mulai Jelajah Peta</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LEARNING_OBJECTIVES.map((tp) => (
            <div key={tp.code} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="text-emerald-700">{tp.code}</span>
                <span className="text-slate-500">Terintegrasi di {tp.missionRef}</span>
              </div>
              <h3 className="text-base font-bold text-slate-900">{tp.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{tp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
