"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, GraduationCap, Check, BookOpen } from "lucide-react";

const steps = [
  { time: "07:20", label: "Morgen-Übersicht" },
  { time: "07:40", label: "Vor der Stunde" },
  { time: "07:47", label: "HA eintragen" },
  { time: "07:48", label: "Bestätigung" },
];

const dateOptions = ["Morgen", "Übermorgen", "Freitag"];

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-[320px]">
      {/* Phone shell */}
      <div className="relative bg-slate-900 rounded-[44px] p-[10px] shadow-2xl ring-1 ring-white/10">
        {/* Side buttons */}
        <div className="absolute -left-[3px] top-24 w-[3px] h-8 bg-slate-700 rounded-l-sm" />
        <div className="absolute -left-[3px] top-36 w-[3px] h-12 bg-slate-700 rounded-l-sm" />
        <div className="absolute -left-[3px] top-52 w-[3px] h-12 bg-slate-700 rounded-l-sm" />
        <div className="absolute -right-[3px] top-36 w-[3px] h-16 bg-slate-700 rounded-r-sm" />
        {/* Screen */}
        <div className="bg-white rounded-[36px] overflow-hidden" style={{ minHeight: 580 }}>
          {/* Status bar */}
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
          {/* Content */}
          <div className="bg-slate-100 min-h-[544px]">
            {children}
          </div>
          {/* Home indicator */}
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
        <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center flex-shrink-0">
          <GraduationCap className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="text-xs font-semibold text-slate-800">SchoolHub</span>
        <span className="text-xs text-slate-400 ml-auto">jetzt</span>
      </div>
      {children}
    </div>
  );
}

export default function LehrerDemo() {
  const [step, setStep] = useState(0);
  const [haText, setHaText] = useState("");
  const [dateChoice, setDateChoice] = useState<string | null>(null);

  const canSave = haText.trim().length > 0 && dateChoice !== null;

  function next() { if (step < steps.length - 1) setStep(s => s + 1); }
  function prev() { if (step > 0) setStep(s => s - 1); }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 to-slate-900 flex flex-col items-center justify-center p-4 gap-6">
      {/* Header */}
      <div className="text-center">
        <Link href="/" className="text-slate-400 text-xs hover:text-white mb-3 inline-flex items-center gap-1">
          <ChevronLeft className="w-3 h-3" /> zurück zur Demo
        </Link>
        <h1 className="text-white font-bold text-xl">Lehrkraft-Workflow</h1>
        <p className="text-slate-400 text-sm">Frau Schmidt · Mathematik & Physik</p>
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
        {/* STEP 0: Morning overview */}
        {step === 0 && (
          <div
            className="min-h-[544px] relative"
            style={{
              background: "linear-gradient(160deg, #1e3a5f 0%, #0f172a 100%)",
            }}
          >
            <div className="px-6 pt-8 pb-4">
              <p className="text-white/60 text-xs">Donnerstag, 14. Mai</p>
              <p className="text-white text-3xl font-thin mt-1">07:20</p>
            </div>
            <NotificationBubble>
              <p className="text-sm font-semibold text-slate-900">Guten Morgen, Frau Schmidt</p>
              <div className="mt-2 space-y-1.5">
                {[
                  { std: "1.", time: "07:45", fach: "Mathematik 6A", raum: "R204" },
                  { std: "4.", time: "10:25", fach: "Mathematik 7B", raum: "R204" },
                  { std: "5.", time: "11:25", fach: "Physik 8C",     raum: "R301" },
                ].map(l => (
                  <div key={l.std} className="flex items-center gap-2 text-xs">
                    <span className="text-slate-400 w-5">{l.std}</span>
                    <span className="text-slate-500 w-10">{l.time}</span>
                    <span className="text-slate-800 font-medium flex-1">{l.fach}</span>
                    <span className="text-slate-400">{l.raum}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400 mt-2">Keine Änderungen heute.</p>
            </NotificationBubble>
            <div className="absolute bottom-8 left-0 right-0 flex justify-center">
              <p className="text-white/30 text-xs">nach oben wischen</p>
            </div>
          </div>
        )}

        {/* STEP 1: Pre-lesson notification */}
        {step === 1 && (
          <div
            className="min-h-[544px] relative"
            style={{
              background: "linear-gradient(160deg, #1e3a5f 0%, #0f172a 100%)",
            }}
          >
            <div className="px-6 pt-8 pb-4">
              <p className="text-white/60 text-xs">Donnerstag, 14. Mai</p>
              <p className="text-white text-3xl font-thin mt-1">07:40</p>
            </div>
            <NotificationBubble>
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-bold text-blue-700">In 5 Min · R204</p>
                <span className="text-xs bg-blue-100 text-blue-700 rounded-full px-2 py-0.5 font-semibold">⏱ 5 Min</span>
              </div>
              <p className="text-sm font-semibold text-slate-900 mt-0.5">Mathematik 6A</p>
              <div className="mt-2 pt-2 border-t border-slate-100 space-y-1">
                <p className="text-xs text-slate-500">
                  <span className="font-medium text-slate-700">Letztes Mal</span> · Di, 12. Mai
                </p>
                <p className="text-xs text-slate-600">Gleichungen — Einführung</p>
              </div>
              <div className="mt-2 pt-2 border-t border-slate-100">
                <p className="text-xs text-slate-500 mb-1">
                  <span className="font-medium text-slate-700">Hausaufgabe fällig</span> heute
                </p>
                <p className="text-xs text-slate-600">S. 47 Nr. 3–8</p>
              </div>
              <button
                onClick={() => setStep(2)}
                className="mt-3 w-full bg-blue-600 text-white text-xs font-semibold rounded-xl py-2 flex items-center justify-center gap-1.5"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Hausaufgabe hinzufügen
              </button>
            </NotificationBubble>
            <div className="absolute bottom-8 left-0 right-0 flex justify-center">
              <p className="text-white/30 text-xs">nach oben wischen</p>
            </div>
          </div>
        )}

        {/* STEP 2: HA entry form */}
        {step === 2 && (
          <div className="min-h-[544px] bg-slate-100">
            {/* App header */}
            <div className="bg-white px-4 py-3 flex items-center gap-3 border-b border-slate-100 shadow-sm">
              <button onClick={() => setStep(1)} className="p-1.5 rounded-lg hover:bg-slate-100">
                <ChevronLeft className="w-4 h-4 text-slate-500" />
              </button>
              <div>
                <p className="text-sm font-bold text-slate-900">Hausaufgabe</p>
                <p className="text-xs text-slate-400">Mathematik 6A</p>
              </div>
            </div>

            <div className="p-4 flex flex-col gap-4">
              {/* Class chip */}
              <div className="bg-blue-50 border border-blue-100 rounded-xl px-3 py-2 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                <p className="text-xs text-blue-800 font-medium">Vorausgefüllt aus dem Stundenplan</p>
              </div>

              {/* What */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Was?</label>
                <input
                  value={haText}
                  onChange={e => setHaText(e.target.value)}
                  placeholder="z.B. S. 47 Nr. 3–8"
                  autoFocus
                  className="w-full border border-slate-200 rounded-xl px-3 py-3 text-sm bg-white focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Until when */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Bis wann?</label>
                <div className="flex gap-2">
                  {dateOptions.map(d => (
                    <button
                      key={d}
                      onClick={() => setDateChoice(d)}
                      className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${dateChoice === d ? "bg-blue-600 text-white border-blue-600 shadow-sm" : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"}`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => { if (canSave) setStep(3); }}
                disabled={!canSave}
                className={`w-full py-3.5 rounded-2xl font-bold text-sm transition-all ${canSave ? "bg-emerald-600 text-white shadow-sm" : "bg-slate-200 text-slate-400"}`}
              >
                Speichern
              </button>

              <p className="text-center text-xs text-slate-400">
                Erscheint sofort bei allen 28 Schülern der 6A
              </p>
            </div>
          </div>
        )}

        {/* STEP 3: Confirmation */}
        {step === 3 && (
          <div className="min-h-[544px] bg-slate-100 flex flex-col">
            <div className="bg-white px-4 py-3 border-b border-slate-100">
              <p className="text-sm font-bold text-slate-900">Mathematik 6A</p>
              <p className="text-xs text-slate-400">Hausaufgabe gespeichert</p>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center gap-4 p-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                <Check className="w-8 h-8 text-emerald-600" />
              </div>
              <div className="text-center">
                <p className="font-bold text-slate-900 text-lg">Gespeichert</p>
                <p className="text-slate-500 text-sm mt-1">Mathematik 6A</p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 w-full">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {haText || "S. 47 Nr. 3–8"}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      fällig {dateChoice || "Morgen"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 w-full text-center">
                <p className="text-xs text-emerald-700 font-medium">
                  28 Schüler wurden benachrichtigt
                </p>
                <p className="text-xs text-emerald-600 mt-0.5">
                  Eltern sehen die Aufgabe ebenfalls.
                </p>
              </div>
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
        {step === 0 && <p className="text-slate-400 text-sm">Frau Schmidt sieht morgens per Push ihre 3 Stunden — ohne die App zu öffnen. <strong className="text-white">Aufwand: 0.</strong></p>}
        {step === 1 && <p className="text-slate-400 text-sm">5 Minuten vorher: Raum, was zuletzt dran war, welche HA heute fällig ist — und der Button zum Eintragen der neuen HA bereits bereit. <strong className="text-white">Aufwand: 0.</strong></p>}
        {step === 2 && <p className="text-slate-400 text-sm">Klasse & Fach sind vorausgefüllt. Nur Text eingeben + Schnellwahl-Button. <strong className="text-white">Aufwand: 10–15 Sekunden.</strong></p>}
        {step === 3 && <p className="text-slate-400 text-sm">Gespeichert. Alle 28 Schüler + Eltern sehen die Aufgabe sofort. <strong className="text-white">Keine weitere Aktion nötig.</strong></p>}
      </div>

      <Link href="/demo/schueler" className="text-blue-400 text-sm hover:text-blue-300 underline">
        → Schüler-Workflow ansehen
      </Link>
    </div>
  );
}
