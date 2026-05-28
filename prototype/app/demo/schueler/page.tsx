"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, GraduationCap, Circle, CheckCircle2 } from "lucide-react";

const steps = [
  { time: "20:00", label: "Abend-Push" },
  { time: "07:15", label: "Morgen-Push" },
  { time: "jederzeit", label: "HA-Liste" },
];

const homework = [
  { id: 1, subj: "Mathematik",  text: "S. 47 Nr. 3–8",           due: "Heute",       done: false },
  { id: 2, subj: "Deutsch",     text: "Aufsatz überarbeiten",     due: "Heute",       done: false },
  { id: 3, subj: "Englisch",    text: "Vokabeln Unit 5",          due: "Morgen",      done: true  },
  { id: 4, subj: "Biologie",    text: "S. 62 Fragen beantworten", due: "Freitag",     done: false },
];

const subjectColor: Record<string, string> = {
  Mathematik: "bg-blue-100 text-blue-700",
  Deutsch:    "bg-purple-100 text-purple-700",
  Englisch:   "bg-amber-100 text-amber-700",
  Biologie:   "bg-emerald-100 text-emerald-700",
};

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-[320px]">
      <div className="relative bg-slate-900 rounded-[44px] p-[10px] shadow-2xl ring-1 ring-white/10">
        <div className="absolute -left-[3px] top-24 w-[3px] h-8 bg-slate-700 rounded-l-sm" />
        <div className="absolute -left-[3px] top-36 w-[3px] h-12 bg-slate-700 rounded-l-sm" />
        <div className="absolute -left-[3px] top-52 w-[3px] h-12 bg-slate-700 rounded-l-sm" />
        <div className="absolute -right-[3px] top-36 w-[3px] h-16 bg-slate-700 rounded-r-sm" />
        <div className="bg-white rounded-[36px] overflow-hidden" style={{ minHeight: 580 }}>
          <div className="bg-black flex items-center justify-between px-6 py-2">
            <span className="text-white text-xs font-semibold">9:41</span>
            <div className="flex items-center gap-1">
              <div className="flex gap-0.5 items-end h-3">
                {[2, 3, 4, 4].map((h, i) => (
                  <div key={i} className="w-1 bg-white rounded-sm" style={{ height: h * 3 }} />
                ))}
              </div>
              <svg className="w-4 h-3 text-white fill-white ml-1" viewBox="0 0 24 16">
                <path d="M1 5.5A10.5 10.5 0 0 1 12 0a10.5 10.5 0 0 1 11 5.5" />
                <path d="M4 9.5A7.5 7.5 0 0 1 12 4a7.5 7.5 0 0 1 8 5.5" />
                <path d="M7.5 13A4 4 0 0 1 12 10a4 4 0 0 1 4.5 3" />
                <circle cx="12" cy="16" r="1.5" />
              </svg>
              <svg className="w-6 h-3 ml-1" viewBox="0 0 25 12">
                <rect x="0" y="1" width="22" height="10" rx="2.5" className="fill-white" />
                <rect x="1" y="2" width="17" height="8" rx="1.5" className="fill-black" />
                <rect x="1" y="2" width="14" height="8" rx="1.5" className="fill-white" />
                <rect x="23" y="4" width="2" height="4" rx="1" className="fill-white opacity-40" />
              </svg>
            </div>
          </div>
          <div className="bg-slate-100 min-h-[544px]">
            {children}
          </div>
          <div className="bg-white flex justify-center py-2">
            <div className="w-28 h-1 bg-slate-300 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

function NotificationBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-3 mt-3 bg-white/90 backdrop-blur rounded-2xl p-3 shadow-sm">
      <div className="flex items-center gap-2 mb-1.5">
        <div className="w-6 h-6 rounded-md bg-emerald-600 flex items-center justify-center flex-shrink-0">
          <GraduationCap className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="text-xs font-semibold text-slate-800">SchoolHub</span>
        <span className="text-xs text-slate-400 ml-auto">jetzt</span>
      </div>
      {children}
    </div>
  );
}

export default function SchuelerDemo() {
  const [step, setStep] = useState(0);
  const [checked, setChecked] = useState<Record<number, boolean>>({ 3: true });

  function next() { if (step < steps.length - 1) setStep(s => s + 1); }
  function prev() { if (step > 0) setStep(s => s - 1); }

  const grouped = {
    "Heute":    homework.filter(h => h.due === "Heute"),
    "Morgen":   homework.filter(h => h.due === "Morgen"),
    "Freitag":  homework.filter(h => h.due === "Freitag"),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 to-slate-900 flex flex-col items-center justify-center p-4 gap-6">
      {/* Header */}
      <div className="text-center">
        <Link href="/" className="text-slate-400 text-xs hover:text-white mb-3 inline-flex items-center gap-1">
          <ChevronLeft className="w-3 h-3" /> zurück zur Demo
        </Link>
        <h1 className="text-white font-bold text-xl">Schüler-Workflow</h1>
        <p className="text-slate-400 text-sm">Leon Müller · Klasse 6A</p>
      </div>

      {/* Step tabs */}
      <div className="flex gap-2">
        {steps.map((s, i) => (
          <button
            key={i}
            onClick={() => setStep(i)}
            className={`flex flex-col items-center px-3 py-2 rounded-xl text-xs transition-all ${step === i ? "bg-white text-slate-900 font-semibold shadow" : "text-slate-400 hover:text-white"}`}
          >
            <span className="font-mono text-[10px] mb-0.5">{s.time}</span>
            {s.label}
          </button>
        ))}
      </div>

      {/* Phone */}
      <PhoneFrame>
        {/* STEP 0: Evening push */}
        {step === 0 && (
          <div
            className="min-h-[544px]"
            style={{ background: "linear-gradient(160deg, #064e3b 0%, #0f172a 100%)" }}
          >
            <div className="px-6 pt-8 pb-4">
              <p className="text-white/60 text-xs">Mittwoch, 13. Mai</p>
              <p className="text-white text-3xl font-thin mt-1">20:00</p>
            </div>
            <NotificationBubble>
              <p className="text-sm font-bold text-slate-900">Morgen · Donnerstag, 14. Mai</p>

              {/* Subjects row */}
              <div className="mt-2 flex flex-wrap gap-1">
                {["Mathe", "Deutsch", "Englisch", "Sport", "Physik", "Bio"].map(f => (
                  <span key={f} className="text-xs bg-slate-100 text-slate-600 rounded-full px-2 py-0.5">{f}</span>
                ))}
              </div>

              {/* Bring */}
              <div className="mt-2.5 pt-2 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-700 mb-1">Mitnehmen</p>
                <div className="space-y-0.5">
                  <p className="text-xs text-slate-600">📐 Taschenrechner <span className="text-slate-400">(Mathe)</span></p>
                  <p className="text-xs text-slate-600">👟 Sportzeug <span className="text-slate-400">(Sport)</span></p>
                </div>
              </div>

              {/* Homework due */}
              <div className="mt-2.5 pt-2 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-700 mb-1">Hausaufgaben fällig</p>
                <div className="space-y-0.5">
                  <p className="text-xs text-slate-600">· Mathe: S. 47 Nr. 3–8</p>
                  <p className="text-xs text-slate-600">· Deutsch: Aufsatz überarbeiten</p>
                </div>
              </div>
            </NotificationBubble>

            <div className="mx-3 mt-2 bg-white/10 rounded-2xl p-3">
              <p className="text-xs text-white/50 text-center">
                Push erscheint täglich um 20:00 Uhr — nur wenn morgen Schule ist.
              </p>
            </div>
          </div>
        )}

        {/* STEP 1: Morning substitution push */}
        {step === 1 && (
          <div
            className="min-h-[544px]"
            style={{ background: "linear-gradient(160deg, #064e3b 0%, #0f172a 100%)" }}
          >
            <div className="px-6 pt-8 pb-4">
              <p className="text-white/60 text-xs">Donnerstag, 14. Mai</p>
              <p className="text-white text-3xl font-thin mt-1">07:15</p>
            </div>

            {/* Substitution notification — highlighted */}
            <div className="mx-3 mt-3 bg-amber-50 rounded-2xl p-3 shadow-sm border border-amber-200">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-6 h-6 rounded-md bg-emerald-600 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-xs font-semibold text-slate-800">SchoolHub</span>
                <span className="text-xs bg-amber-200 text-amber-800 rounded-full px-1.5 font-semibold ml-auto">Änderung</span>
              </div>
              <p className="text-sm font-bold text-amber-800">Deine 3. Stunde fällt aus</p>
              <p className="text-xs text-amber-700 mt-0.5">Biologie · Herr Lange · krank</p>
              <div className="mt-2 pt-2 border-t border-amber-200">
                <p className="text-xs text-slate-600">
                  Nächste Stunde: <strong>Sport 10:25 · Halle</strong>
                </p>
              </div>
            </div>

            {/* Rest of day unchanged */}
            <div className="mx-3 mt-2 bg-white/10 rounded-2xl p-3">
              <p className="text-xs text-white/70 font-medium mb-1.5">Rest des Tages unverändert</p>
              <div className="space-y-1">
                {[
                  { std: "1.", fach: "Mathematik", raum: "R204" },
                  { std: "2.", fach: "Deutsch",    raum: "R101" },
                  { std: "4.", fach: "Sport",       raum: "Halle", bold: true },
                  { std: "5.", fach: "Physik",      raum: "R301" },
                ].map(l => (
                  <div key={l.std} className="flex items-center gap-2 text-xs">
                    <span className="text-white/40 w-5">{l.std}</span>
                    <span className={l.bold ? "text-white font-semibold flex-1" : "text-white/70 flex-1"}>{l.fach}</span>
                    <span className="text-white/40">{l.raum}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mx-3 mt-2 bg-white/5 rounded-2xl p-3">
              <p className="text-xs text-white/40 text-center">
                Push nur bei Änderungen. Normale Tage: kein Rauschen.
              </p>
            </div>
          </div>
        )}

        {/* STEP 2: Homework list in-app */}
        {step === 2 && (
          <div className="min-h-[544px] bg-slate-50">
            {/* App header */}
            <div className="bg-white px-4 py-3 border-b border-slate-100">
              <p className="text-base font-bold text-slate-900">Hausaufgaben</p>
              <p className="text-xs text-slate-400">
                {homework.filter(h => !checked[h.id]).length} offen
              </p>
            </div>

            <div className="p-3 space-y-4">
              {(Object.entries(grouped) as [string, typeof homework][]).map(([label, items]) => (
                <div key={label}>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide px-1 mb-1.5">
                    {label}
                  </p>
                  <div className="space-y-2">
                    {items.map(h => {
                      const done = !!checked[h.id];
                      return (
                        <button
                          key={h.id}
                          onClick={() => setChecked(c => ({ ...c, [h.id]: !c[h.id] }))}
                          className={`w-full flex items-start gap-3 bg-white rounded-2xl p-3 border text-left transition-all ${done ? "border-slate-100 opacity-50" : "border-slate-100 shadow-sm"}`}
                        >
                          {done
                            ? <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                            : <Circle className="w-5 h-5 text-slate-200 flex-shrink-0 mt-0.5" />
                          }
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${subjectColor[h.subj] ?? "bg-slate-100 text-slate-600"}`}>
                                {h.subj}
                              </span>
                            </div>
                            <p className={`text-sm font-medium ${done ? "line-through text-slate-400" : "text-slate-800"}`}>
                              {h.text}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </PhoneFrame>

      {/* Navigation */}
      <div className="flex items-center gap-6">
        <button
          onClick={prev}
          disabled={step === 0}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Zurück
        </button>
        <div className="flex gap-2">
          {steps.map((_, i) => (
            <button key={i} onClick={() => setStep(i)}
              className={`w-2 h-2 rounded-full transition-all ${step === i ? "bg-white w-6" : "bg-white/30"}`} />
          ))}
        </div>
        <button
          onClick={next}
          disabled={step === steps.length - 1}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
        >
          Weiter <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Step explanation */}
      <div className="text-center max-w-xs">
        {step === 0 && <p className="text-slate-400 text-sm">Abends um 20:00: Fächer, was einpacken, welche HA fällig. Ranzen packen mit Information. <strong className="text-white">Kein Öffnen der App nötig.</strong></p>}
        {step === 1 && <p className="text-slate-400 text-sm">Nur wenn sich etwas ändert. Kein tägliches Rauschen das man abstellt. <strong className="text-white">Der Moment, wo Schüler die App empfehlen.</strong></p>}
        {step === 2 && <p className="text-slate-400 text-sm">HA-Liste bei Bedarf. Tippen zum Abhaken. Kein eigenes Eintragen — kommt vom Lehrer. <strong className="text-white">Leon tut: nichts außer lesen.</strong></p>}
      </div>

      <Link href="/demo/lehrer" className="text-emerald-400 text-sm hover:text-emerald-300 underline">
        ← Lehrkraft-Workflow ansehen
      </Link>
    </div>
  );
}
