import React, { useState } from 'react';
import {
  ArrowRight,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Sliders,
  Radio,
  Info
} from 'lucide-react';
import { COMMUNICATION_MODELS } from '../data/modelsData';

interface CommunicationModelLabProps {
  defaultModelId?: 'shannon-weaver' | 'lasswell' | 'schramm-osgood' | 'berlo-smcr';
}

export const CommunicationModelLab: React.FC<CommunicationModelLabProps> = ({
  defaultModelId = 'shannon-weaver'
}) => {
  const [activeId, setActiveId] = useState(defaultModelId);
  const [selectedStep, setSelectedStep] = useState<string | null>(null);
  const [simulateNoise, setSimulateNoise] = useState(false);
  const [fieldOverlap, setFieldOverlap] = useState(65);
  const [contextMode, setContextMode] = useState<'rifle' | 'theater'>('rifle');

  const model =
    COMMUNICATION_MODELS.find((m) => m.id === activeId) ?? COMMUNICATION_MODELS[0];

  const activeElement =
    model.elements.find((el) => el.id === selectedStep) ?? model.elements[0];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Interactive Communication Models Lab
          </h3>
          <p className="text-sm text-slate-600">
            Explore elements, feedback loops, noise, and exam limitations (Lessons 4 & 5 · Handout pp. 12–20).
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {COMMUNICATION_MODELS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setActiveId(m.id);
                setSelectedStep(m.elements[0]?.id ?? null);
              }}
              className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors min-h-[40px] ${
                activeId === m.id
                  ? 'bg-indigo-700 text-white border-indigo-700'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {m.name.split(' ')[0]} ({m.year.split('/')[0]})
            </button>
          ))}
        </div>
      </div>

      {/* Model Metadata Header */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-600">
        <span className="text-slate-900 font-semibold">{model.name}</span>
        <span>·</span>
        <span>{model.proponents}</span>
        <span>·</span>
        <span className="font-mono-nums">Lesson {model.lessonId} ({model.handoutPage})</span>
        <span>·</span>
        <span className="text-indigo-700 font-semibold">{model.directionality}</span>
      </div>

      <p className="text-sm text-slate-700 leading-relaxed">{model.summary}</p>

      {/* Interactive Controls Specific to Model */}
      {model.id === 'shannon-weaver' && (
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <Radio className="w-4 h-4 text-indigo-700 mt-0.5 shrink-0" />
            <div className="text-xs text-slate-700">
              <span className="font-semibold text-slate-900">Signal Interference Test:</span>{' '}
              Toggle physical noise to see how mechanical interference distorts the transmitted signal without a feedback loop to verify receipt.
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSimulateNoise((prev) => !prev)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors shrink-0 min-h-[40px] ${
              simulateNoise
                ? 'bg-rose-700 text-white border-rose-700'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
            }`}
          >
            {simulateNoise ? 'Physical Noise: ON (Signal Distorted)' : 'Simulate Physical Noise'}
          </button>
        </div>
      )}

      {model.id === 'schramm-osgood' && (
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-800 mb-1.5">
                <span className="flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-indigo-700" />
                  Field of Experience Overlap
                </span>
                <span className="font-mono-nums text-indigo-700">{fieldOverlap}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                step={5}
                value={fieldOverlap}
                onChange={(e) => setFieldOverlap(Number(e.target.value))}
                className="w-full accent-indigo-700"
              />
              <p className="text-xs text-slate-600 mt-1">
                {fieldOverlap >= 70
                  ? 'High overlap: Shared vocabulary and culture enable clear decoding.'
                  : fieldOverlap >= 40
                    ? 'Moderate overlap: Requires moderately direct feedback to clarify meaning.'
                    : 'Low overlap: Severe semantic noise — participants decode different meanings.'}
              </p>
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-800 mb-1.5">
                Context Switcher — Word: "FIRE!" (Handout p. 17)
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setContextMode('rifle')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold border min-h-[40px] ${
                    contextMode === 'rifle'
                      ? 'bg-indigo-700 text-white border-indigo-700'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  On a Rifle Range
                </button>
                <button
                  type="button"
                  onClick={() => setContextMode('theater')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold border min-h-[40px] ${
                    contextMode === 'theater'
                      ? 'bg-rose-700 text-white border-rose-700'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  In a Crowded Theater
                </button>
              </div>
              <p className="text-xs text-slate-600 mt-1.5">
                {contextMode === 'rifle'
                  ? 'Meaning: Authorized command to shoot targets calmly.'
                  : 'Meaning: Urgent danger warning triggering evacuation panic.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Visual Flow Nodes */}
      <div className="space-y-3">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Interactive Flow Diagram (Tap any stage to inspect)
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {model.elements.map((el, index) => {
            const isSelected = activeElement?.id === el.id;
            const isNoiseNode = el.id === 'noise';
            return (
              <React.Fragment key={el.id}>
                <button
                  type="button"
                  onClick={() => setSelectedStep(el.id)}
                  className={`px-3.5 py-2.5 rounded-lg border text-left transition-all min-h-[44px] ${
                    isSelected
                      ? 'bg-indigo-50 border-indigo-700 ring-1 ring-indigo-700 text-indigo-950'
                      : isNoiseNode && simulateNoise
                        ? 'bg-rose-50 border-rose-400 text-rose-900'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <div className="text-[11px] font-mono-nums text-slate-500">
                    Step {index + 1}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold">{el.label}</div>
                </button>
                {index < model.elements.length - 1 && (
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${
                      simulateNoise && model.id === 'shannon-weaver' && index >= 2
                        ? 'text-rose-500'
                        : 'text-slate-400'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
          {model.id === 'schramm-osgood' && (
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 pl-2">
              <RefreshCw className="w-4 h-4" />
              <span>Continuous Two-Way Loop</span>
            </div>
          )}
        </div>

        {/* Selected Node Detail */}
        {activeElement && (
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1.5">
            <div className="text-sm font-bold text-slate-900">{activeElement.label}</div>
            <p className="text-sm text-slate-700">{activeElement.role}</p>
            <p className="text-xs text-slate-600">
              <span className="font-semibold text-slate-800">Handout Example:</span>{' '}
              {activeElement.example}
            </p>
            {simulateNoise && model.id === 'shannon-weaver' && (
              <p className="text-xs font-medium text-rose-700 pt-1">
                Active Physical Noise Warning: Passing motorbike or TV "snow" degrades the channel signal, and because Shannon–Weaver is linear, the sender receives no automatic alert.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Strengths & Limitations Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border border-slate-200 rounded-lg p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            Key Strengths
          </div>
          <ul className="space-y-1.5 text-sm text-slate-700">
            {model.strengths.map((s, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-emerald-700 font-bold">·</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="border border-slate-200 rounded-lg p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-800">
            <AlertTriangle className="w-4 h-4 text-amber-700" />
            Exam-Critical Limitations
          </div>
          <ul className="space-y-1.5 text-sm text-slate-700">
            {model.limitations.map((l, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-amber-700 font-bold">·</span>
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Exam Focus Callout */}
      <div className="bg-indigo-50/70 border border-indigo-200 rounded-lg p-3.5 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-indigo-700 mt-0.5 shrink-0" />
        <p className="text-xs sm:text-sm text-indigo-950 leading-relaxed">
          <span className="font-semibold">Midterm Exam Tip:</span> {model.examTip}
        </p>
      </div>
    </div>
  );
};
