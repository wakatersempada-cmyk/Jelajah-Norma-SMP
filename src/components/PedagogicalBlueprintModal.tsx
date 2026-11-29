import React from 'react';
import { BookOpen, X } from 'lucide-react';
import { LEARNING_OBJECTIVES, MISSIONS, STORYBOARD_SPEC } from '../data/curriculumData';

interface PedagogicalBlueprintModalProps {
  open: boolean;
  onClose: () => void;
}

export const PedagogicalBlueprintModal: React.FC<PedagogicalBlueprintModalProps> = ({
  open,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-4xl w-full max-h-[88vh] flex flex-col shadow-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-sky-600" />
            <h2 className="text-lg font-bold text-slate-900">
              Dokumen Rancangan MPI untuk Guru (Analisis, Pemetaan & Storyboard)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel rancangan"
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-700">
          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">1. Analisis Materi Pembelajaran (PPKn Kelas VII SMP)</h3>
            <p className="leading-relaxed">
              Ruang lingkup materi mencakup konsep dasar norma, empat jenis norma dalam kehidupan masyarakat Indonesia (Norma Agama, Norma Kesusilaan, Norma Kesopanan, dan Norma Hukum) beserta sumber, sifat, sanksi, dan penerapannya di lingkungan keluarga, sekolah, masyarakat, serta kehidupan berbangsa dan bernegara.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">2. Pemetaan Tujuan & Aktivitas per Misi</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {MISSIONS.map((m) => (
                <div key={m.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="font-bold text-slate-900">{m.title}</p>
                  <p className="text-xs text-slate-600 mt-1">{m.subtitle}</p>
                  <p className="text-xs font-semibold text-sky-700 mt-1.5">
                    Aktivitas: {m.exploreObjects.length} Objek 3D + {m.activity.title} + {m.quiz.length} Soal Kuis
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">3. Indikator Tujuan Pembelajaran</h3>
            <ul className="space-y-1.5 list-disc pl-5">
              {LEARNING_OBJECTIVES.map((tp) => (
                <li key={tp.code}>
                  <span className="font-semibold text-slate-900">{tp.code} — {tp.title}:</span>{' '}
                  {tp.description} ({tp.missionRef})
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">4. Storyboard 8 Halaman MPI</h3>
            <div className="space-y-2">
              {STORYBOARD_SPEC.map((sb) => (
                <div key={sb.page} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="font-bold text-slate-900">{sb.page}</p>
                  <p className="text-xs mt-1"><span className="font-semibold">Tampilan:</span> {sb.visual}</p>
                  <p className="text-xs mt-0.5"><span className="font-semibold">Aktivitas:</span> {sb.activity}</p>
                  <p className="text-xs mt-0.5"><span className="font-semibold">Respons Sistem:</span> {sb.feedback}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
