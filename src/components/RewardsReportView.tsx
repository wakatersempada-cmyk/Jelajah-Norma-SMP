import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Lock,
  Map,
  Printer,
  RotateCcw,
  Star,
  Trophy,
} from 'lucide-react';
import { BADGES, MISSIONS } from '../data/curriculumData';
import { MissionId, PlayerProgressState } from '../types/mpi';
import { soundFX } from '../utils/sound';

interface RewardsReportViewProps {
  state: PlayerProgressState;
  totalXP: number;
  totalStars: number;
  completedCount: number;
  onUpdateReflection: (text: string) => void;
  onOpenMission: (id: MissionId) => void;
  onBackToMap: () => void;
  onResetProgress: () => void;
}

export const RewardsReportView: React.FC<RewardsReportViewProps> = ({
  state,
  totalXP,
  totalStars,
  completedCount,
  onUpdateReflection,
  onOpenMission,
  onBackToMap,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const maxStars = MISSIONS.length * 3;
  const maxXP = MISSIONS.reduce((acc, m) => acc + m.xpReward, 0);
  const overallPercent = Math.round((completedCount / MISSIONS.length) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      {/* Header Summary Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-emerald-700">
              Rekap Hasil Belajar & Penghargaan Penjelajah
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {state.profile.name || 'Penjelajah Muda'} · Kelas {state.profile.grade || 'VII'}
            </h1>
            <p className="text-sm text-slate-600">
              Materi: Norma dalam Kehidupan Sehari-hari (PPKn Kelas VII SMP)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak Rekap</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onBackToMap();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <Map className="w-4 h-4" />
              <span>Kembali ke Peta 3D</span>
            </button>
          </div>
        </div>

        {/* Quantitative Progress Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs font-semibold text-slate-500">Total Poin Pengalaman</p>
            <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
              {totalXP} <span className="text-sm font-medium text-slate-500">/ {maxXP} XP</span>
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs font-semibold text-slate-500">Total Bintang Penghargaan</p>
            <div className="flex items-center gap-2 mt-1">
              <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
              <p className="text-2xl font-bold text-slate-900 tabular-nums">
                {totalStars} <span className="text-sm font-medium text-slate-500">/ {maxStars}</span>
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs font-semibold text-slate-500">Ketuntasan Misi</p>
            <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
              {completedCount}/{MISSIONS.length}{' '}
              <span className="text-sm font-medium text-emerald-700">({overallPercent}%)</span>
            </p>
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Achievement Badges Grid */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-600" />
          <h2 className="text-xl font-bold text-slate-900">
            Lencana Pencapaian ({state.unlockedBadges.length}/{BADGES.length} Terbuka)
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BADGES.map((badge) => {
            const unlocked = state.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`p-4 rounded-xl border transition-colors ${
                  unlocked
                    ? 'bg-emerald-50/70 border-emerald-200'
                    : 'bg-slate-50 border-slate-200 opacity-75'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: unlocked ? badge.accentHex : '#94a3b8' }}
                  >
                    {unlocked ? <Award className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      unlocked ? 'text-emerald-700' : 'text-slate-500'
                    }`}
                  >
                    {unlocked ? 'Terbuka' : 'Terkunci'}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-slate-900">{badge.title}</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{badge.description}</p>
                <p className="text-[11px] font-semibold text-slate-500 mt-2">
                  Syarat: {badge.criteria}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mission-by-Mission Score Table */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Rincian Capaian per Misi</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-3 pr-4 font-semibold">Misi & Lokasi</th>
                <th className="py-3 px-3 font-semibold">Status</th>
                <th className="py-3 px-3 font-semibold">Skor Kuis</th>
                <th className="py-3 px-3 font-semibold">Bintang</th>
                <th className="py-3 px-3 font-semibold">XP</th>
                <th className="py-3 pl-3 font-semibold text-right no-print">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MISSIONS.map((m) => {
                const prog = state.missions[m.id];
                const statusText =
                  prog.status === 'completed'
                    ? 'Selesai'
                    : prog.status === 'in_progress'
                    ? 'Berlangsung'
                    : 'Belum Dimulai';
                return (
                  <tr key={m.id} className="hover:bg-slate-50/60">
                    <td className="py-3 pr-4">
                      <p className="font-bold text-slate-900">{m.title}</p>
                      <p className="text-xs text-slate-500">{m.islandName}</p>
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          prog.status === 'completed'
                            ? 'text-emerald-700'
                            : prog.status === 'in_progress'
                            ? 'text-sky-700'
                            : 'text-slate-500'
                        }`}
                      >
                        {prog.status === 'completed' && <CheckCircle2 className="w-3.5 h-3.5" />}
                        <span>{statusText}</span>
                      </span>
                    </td>
                    <td className="py-3 px-3 tabular-nums text-slate-700 font-medium">
                      {prog.status === 'completed'
                        ? `${prog.quizScore}/${prog.quizTotal}`
                        : `0/${m.quiz.length}`}
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={`w-4 h-4 ${
                              s <= prog.starsEarned
                                ? 'text-amber-400 fill-amber-400'
                                : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                    </td>
                    <td className="py-3 px-3 tabular-nums font-semibold text-slate-900">
                      +{prog.xpEarned}
                    </td>
                    <td className="py-3 pl-3 text-right no-print">
                      <button
                        type="button"
                        onClick={() => {
                          soundFX.playClick();
                          onOpenMission(m.id);
                        }}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        {prog.status === 'completed' ? 'Ulangi' : 'Kerjakan'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Personal Attitude Reflection & Reset */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          Refleksi Komitmen Sikap Taat Norma
        </h2>
        <p className="text-sm text-slate-600">
          Tuliskan satu kebiasaan baik terkait norma agama, kesusilaan, kesopanan, atau hukum yang akan kamu biasakan mulai hari ini di rumah atau di sekolah:
        </p>
        <textarea
          rows={3}
          value={state.reflectionNote}
          onChange={(e) => onUpdateReflection(e.target.value)}
          placeholder="Contoh: Saya berkomitmen untuk selalu berkata jujur saat ulangan, berpamitan dengan sopan kepada orang tua, dan mematuhi tata tertib kelas."
          className="w-full p-3.5 rounded-xl border border-slate-300 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 no-print">
          <p className="text-xs text-slate-500">
            Seluruh progres tersimpan otomatis pada perangkat ini.
          </p>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 text-xs font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Mulai Ulang Progres</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-rose-700">Yakin hapus semua progres?</span>
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  onResetProgress();
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 cursor-pointer"
              >
                Ya, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
