import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Play,
  Clock,
  CheckCircle2,
  XCircle,
  Flag,
  AlertTriangle,
  Sliders,
  Award,
  RotateCcw,
  FileText,
  HelpCircle,
  Flame
} from 'lucide-react';
import {
  MCQQuestion,
  SubjectiveQuestion,
  MockExamMode,
  MockExamConfig,
  MockExamResult
} from '../types';
import { MCQS } from '../data/mcqs';
import { SUBJECTIVE_QUESTIONS } from '../data/subjective';
import { LESSONS } from '../data/lessons';

interface ExamPracticeViewProps {
  initialLaunchRequest: { mode: MockExamMode; lessonFilter?: number[]; nonce: number } | null;
  onRecordMcqBatch: (results: Array<{ mcqId: string; isCorrect: boolean }>) => void;
  onRecordSubjPractice: (subId: string, score: number, maxMarks: number) => void;
  onSaveMockResult: (result: MockExamResult) => void;
  onOpenLesson: (lessonId: number) => void;
}

type ExamStage = 'launcher' | 'running' | 'grading' | 'results';

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const PRESET_CONFIGS: Record<Exclude<MockExamMode, 'custom'>, MockExamConfig> = {
  vu_official: {
    mode: 'vu_official',
    title: 'VU Official Midterm Simulator (38 Marks)',
    description:
      'Exact Virtual University Fall 2026 pattern: 60 minutes, Section A = 27 MCQs (Best 22 graded = 22 marks), Section B = 3 Short (3m, attempt max 2 = 6m) + 3 Long (5m, attempt max 2 = 10m).',
    durationMinutes: 60,
    mcqTotal: 27,
    mcqBestOf: 22,
    shortTotal: 3,
    shortMaxAttempt: 2,
    longTotal: 3,
    longMaxAttempt: 2
  },
  fall_2026: {
    mode: 'fall_2026',
    title: 'Fall 2026 Reported Exam Practice (Dec 7–12)',
    description:
      'Prioritizes questions and topics actually reported by VU students during December 7–12, 2026 midterm reviews in the exact 38-mark / 60-minute format.',
    durationMinutes: 60,
    mcqTotal: 27,
    mcqBestOf: 22,
    shortTotal: 3,
    shortMaxAttempt: 2,
    longTotal: 3,
    longMaxAttempt: 2
  },
  past_paper: {
    mode: 'past_paper',
    title: 'Past-Paper Archive & Trap Fixer',
    description:
      'Practice verified MCQs and subjective questions from vubuddy, Rana Abubakar Khan, and past-paper files (with handout error corrections revealed after submission).',
    durationMinutes: 45,
    mcqTotal: 27,
    mcqBestOf: 22,
    shortTotal: 3,
    shortMaxAttempt: 2,
    longTotal: 2,
    longMaxAttempt: 2
  },
  mcq_drill: {
    mode: 'mcq_drill',
    title: 'Important & Conceptual 27-MCQ Sprint',
    description:
      'Pure Section A Objective simulation: 27 conceptual & tricky MCQs from Lessons 1–18 with Best-22 grading in 25 minutes.',
    durationMinutes: 25,
    mcqTotal: 27,
    mcqBestOf: 22,
    shortTotal: 0,
    shortMaxAttempt: 0,
    longTotal: 0,
    longMaxAttempt: 0
  },
  short_drill: {
    mode: 'short_drill',
    title: '3-Mark Short Questions Test',
    description:
      'Practice concise, exam-ready 3-mark answers (3 questions presented, attempt max 2, plus full model answers).',
    durationMinutes: 20,
    mcqTotal: 0,
    mcqBestOf: 0,
    shortTotal: 3,
    shortMaxAttempt: 2,
    longTotal: 0,
    longMaxAttempt: 0
  },
  long_drill: {
    mode: 'long_drill',
    title: '5-Mark Long Question Writing Lab',
    description:
      'Timed structured essay practice on top 5-mark Fall 2026 topics (3 presented, attempt max 2, graded with rubric points).',
    durationMinutes: 30,
    mcqTotal: 0,
    mcqBestOf: 0,
    shortTotal: 0,
    shortMaxAttempt: 0,
    longTotal: 3,
    longMaxAttempt: 2
  }
};

export const ExamPracticeView: React.FC<ExamPracticeViewProps> = ({
  initialLaunchRequest,
  onRecordMcqBatch,
  onRecordSubjPractice,
  onSaveMockResult,
  onOpenLesson
}) => {
  const [stage, setStage] = useState<ExamStage>('launcher');

  // Custom Mock Builder state
  const [customMinutes, setCustomMinutes] = useState(60);
  const [customMcqTotal, setCustomMcqTotal] = useState(27);
  const [customMcqBestOf, setCustomMcqBestOf] = useState(22);
  const [customShortTotal, setCustomShortTotal] = useState(3);
  const [customShortMax, setCustomShortMax] = useState(2);
  const [customLongTotal, setCustomLongTotal] = useState(3);
  const [customLongMax, setCustomLongMax] = useState(2);
  const [customLessonSelection, setCustomLessonSelection] = useState<number[]>([]);

  // Active Exam State
  const [activeConfig, setActiveConfig] = useState<MockExamConfig>(PRESET_CONFIGS.vu_official);
  const [examMcqs, setExamMcqs] = useState<MCQQuestion[]>([]);
  const [examShorts, setExamShorts] = useState<SubjectiveQuestion[]>([]);
  const [examLongs, setExamLongs] = useState<SubjectiveQuestion[]>([]);

  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [shortResponses, setShortResponses] = useState<Record<string, string>>({});
  const [selectedShortIds, setSelectedShortIds] = useState<string[]>([]);
  const [longResponses, setLongResponses] = useState<Record<string, string>>({});
  const [selectedLongIds, setSelectedLongIds] = useState<string[]>([]);
  const [attemptLimitNotice, setAttemptLimitNotice] = useState<string | null>(null);

  const [activeSection, setActiveSection] = useState<'mcqs' | 'shorts' | 'longs'>('mcqs');
  const [currentMcqIdx, setCurrentMcqIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(3600);
  const [durationUsed, setDurationUsed] = useState(0);

  // Grading State (Subjective Self-Scoring)
  const [subjSelfScores, setSubjSelfScores] = useState<Record<string, number>>({});
  const [savedResult, setSavedResult] = useState<MockExamResult | null>(null);

  const lastHandledNonce = useRef<number | null>(null);

  const startExam = (config: MockExamConfig) => {
    const lessonSet =
      config.lessonFilter && config.lessonFilter.length > 0
        ? new Set(config.lessonFilter)
        : null;

    let mcqPool = MCQS.filter((m) => (lessonSet ? lessonSet.has(m.lessonId) : true));
    let shortPool = SUBJECTIVE_QUESTIONS.filter(
      (s) => s.type === 'short' && (lessonSet ? lessonSet.has(s.lessonId) : true)
    );
    let longPool = SUBJECTIVE_QUESTIONS.filter(
      (s) => s.type === 'long' && (lessonSet ? lessonSet.has(s.lessonId) : true)
    );

    if (config.mode === 'fall_2026') {
      const fMcq = shuffleArray(mcqPool.filter((m) => m.origin === 'fall_2026_reported'));
      const restMcq = shuffleArray(mcqPool.filter((m) => m.origin !== 'fall_2026_reported'));
      mcqPool = [...fMcq, ...restMcq];

      const fShort = shuffleArray(shortPool.filter((s) => s.origin === 'fall_2026_reported'));
      const restShort = shuffleArray(shortPool.filter((s) => s.origin !== 'fall_2026_reported'));
      shortPool = [...fShort, ...restShort];

      const fLong = shuffleArray(longPool.filter((s) => s.origin === 'fall_2026_reported'));
      const restLong = shuffleArray(longPool.filter((s) => s.origin !== 'fall_2026_reported'));
      longPool = [...fLong, ...restLong];
    } else if (config.mode === 'past_paper') {
      const pMcq = shuffleArray(
        mcqPool.filter(
          (m) => m.origin === 'past_paper_repeated' || m.origin === 'past_paper_exact'
        )
      );
      const restMcq = shuffleArray(
        mcqPool.filter(
          (m) => m.origin !== 'past_paper_repeated' && m.origin !== 'past_paper_exact'
        )
      );
      mcqPool = [...pMcq, ...restMcq];
      shortPool = shuffleArray(shortPool);
      longPool = shuffleArray(longPool);
    } else if (config.mode === 'mcq_drill') {
      const tricky = shuffleArray(mcqPool.filter((m) => m.isConceptualTricky || m.discrepancyNote));
      const rest = shuffleArray(mcqPool.filter((m) => !m.isConceptualTricky && !m.discrepancyNote));
      mcqPool = [...tricky, ...rest];
    } else {
      mcqPool = shuffleArray(mcqPool);
      shortPool = shuffleArray(shortPool);
      longPool = shuffleArray(longPool);
    }

    const pickedMcqs = mcqPool.slice(0, Math.min(config.mcqTotal, mcqPool.length));
    const pickedShorts = shortPool.slice(0, Math.min(config.shortTotal, shortPool.length));
    const pickedLongs = longPool.slice(0, Math.min(config.longTotal, longPool.length));

    setActiveConfig({
      ...config,
      mcqTotal: pickedMcqs.length,
      mcqBestOf: Math.min(config.mcqBestOf, pickedMcqs.length),
      shortTotal: pickedShorts.length,
      shortMaxAttempt: Math.min(config.shortMaxAttempt, pickedShorts.length),
      longTotal: pickedLongs.length,
      longMaxAttempt: Math.min(config.longMaxAttempt, pickedLongs.length)
    });
    setExamMcqs(pickedMcqs);
    setExamShorts(pickedShorts);
    setExamLongs(pickedLongs);

    setMcqAnswers({});
    setFlaggedIds([]);
    setShortResponses({});
    setSelectedShortIds(pickedShorts.slice(0, config.shortMaxAttempt).map((s) => s.id));
    setLongResponses({});
    setSelectedLongIds(pickedLongs.slice(0, config.longMaxAttempt).map((l) => l.id));
    setAttemptLimitNotice(null);
    setSubjSelfScores({});
    setSavedResult(null);

    if (pickedMcqs.length > 0) setActiveSection('mcqs');
    else if (pickedShorts.length > 0) setActiveSection('shorts');
    else setActiveSection('longs');

    setCurrentMcqIdx(0);
    setSecondsLeft(config.durationMinutes * 60);
    setDurationUsed(0);
    setStage('running');
  };

  useEffect(() => {
    if (
      initialLaunchRequest &&
      initialLaunchRequest.nonce !== lastHandledNonce.current
    ) {
      lastHandledNonce.current = initialLaunchRequest.nonce;
      if (initialLaunchRequest.mode === 'custom') {
        const lessons = initialLaunchRequest.lessonFilter ?? [];
        const availableMcqs = MCQS.filter((m) =>
          lessons.length > 0 ? lessons.includes(m.lessonId) : true
        ).length;
        const availableShorts = SUBJECTIVE_QUESTIONS.filter(
          (s) => s.type === 'short' && (lessons.length > 0 ? lessons.includes(s.lessonId) : true)
        ).length;
        const availableLongs = SUBJECTIVE_QUESTIONS.filter(
          (s) => s.type === 'long' && (lessons.length > 0 ? lessons.includes(s.lessonId) : true)
        ).length;
        startExam({
          mode: 'custom',
          title:
            lessons.length === 1
              ? `Lesson ${lessons[0]} Focused Drill`
              : 'Custom Midterm Practice',
          description: 'Tailored Lessons 1–18 practice set.',
          durationMinutes: 25,
          mcqTotal: Math.min(15, availableMcqs),
          mcqBestOf: Math.min(15, availableMcqs),
          shortTotal: Math.min(2, availableShorts),
          shortMaxAttempt: Math.min(2, availableShorts),
          longTotal: Math.min(1, availableLongs),
          longMaxAttempt: Math.min(1, availableLongs),
          lessonFilter: lessons
        });
      } else {
        startExam(PRESET_CONFIGS[initialLaunchRequest.mode]);
      }
    }
  }, [initialLaunchRequest]);

  // Countdown Timer
  useEffect(() => {
    if (stage !== 'running') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          handleFinishAttempt(activeConfig.durationMinutes * 60);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage, activeConfig.durationMinutes]);

  const toggleFlag = (id: string) => {
    setFlaggedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleToggleShortSelection = (id: string) => {
    setAttemptLimitNotice(null);
    setSelectedShortIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= activeConfig.shortMaxAttempt) {
        setAttemptLimitNotice(
          `VU Midterm Rule: You may attempt at max ${activeConfig.shortMaxAttempt} of ${examShorts.length} Short Questions. Deselect one of your other short questions first.`
        );
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleToggleLongSelection = (id: string) => {
    setAttemptLimitNotice(null);
    setSelectedLongIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= activeConfig.longMaxAttempt) {
        setAttemptLimitNotice(
          `VU Midterm Rule: You may attempt at max ${activeConfig.longMaxAttempt} of ${examLongs.length} Long Questions. Deselect one of your other long questions first.`
        );
        return prev;
      }
      return [...prev, id];
    });
  };

  const finalizeExamResult = (
    usedSec: number,
    customScores: Record<string, number>
  ) => {
    // Score MCQs with Best-N rule
    const rawCorrectMcqs = examMcqs.filter(
      (m) => mcqAnswers[m.id] === m.correctIndex
    ).length;
    const mcqMax = activeConfig.mcqBestOf;
    const mcqScore = Math.min(rawCorrectMcqs, mcqMax);

    // Record MCQ stats to localStorage
    const batch = examMcqs
      .filter((m) => mcqAnswers[m.id] !== undefined)
      .map((m) => ({
        mcqId: m.id,
        isCorrect: mcqAnswers[m.id] === m.correctIndex
      }));
    onRecordMcqBatch(batch);

    // Score selected subjective questions
    const shortMax = activeConfig.shortMaxAttempt * 3;
    const shortScore = selectedShortIds.reduce(
      (sum, id) => sum + (customScores[id] ?? 0),
      0
    );

    const longMax = activeConfig.longMaxAttempt * 5;
    const longScore = selectedLongIds.reduce(
      (sum, id) => sum + (customScores[id] ?? 0),
      0
    );

    for (const id of selectedShortIds) {
      onRecordSubjPractice(id, customScores[id] ?? 0, 3);
    }
    for (const id of selectedLongIds) {
      onRecordSubjPractice(id, customScores[id] ?? 0, 5);
    }

    const totalScore = mcqScore + shortScore + longScore;
    const totalMax = mcqMax + shortMax + longMax;
    const percentage = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;

    const lessonBreakdown: Record<number, { correct: number; total: number }> = {};
    for (const m of examMcqs) {
      const entry = lessonBreakdown[m.lessonId] ?? { correct: 0, total: 0 };
      entry.total += 1;
      if (mcqAnswers[m.id] === m.correctIndex) entry.correct += 1;
      lessonBreakdown[m.lessonId] = entry;
    }

    const result: MockExamResult = {
      id: `mock-${Date.now()}`,
      dateIso: new Date().toISOString(),
      mode: activeConfig.mode,
      title: activeConfig.title,
      durationUsedSeconds: usedSec,
      mcqScore,
      mcqMax,
      shortScore,
      shortMax,
      longScore,
      longMax,
      totalScore,
      totalMax,
      percentage,
      lessonBreakdown
    };

    setSavedResult(result);
    onSaveMockResult(result);
    setStage('results');
  };

  const handleFinishAttempt = (overrideUsedSeconds?: number) => {
    const used =
      overrideUsedSeconds ?? Math.max(activeConfig.durationMinutes * 60 - secondsLeft, 1);
    setDurationUsed(used);

    const hasSubjectiveToGrade =
      selectedShortIds.length > 0 || selectedLongIds.length > 0;
    if (hasSubjectiveToGrade) {
      // Pre-fill default 0 or suggested score for attempted subjective items
      const initScores: Record<string, number> = {};
      for (const id of selectedShortIds) initScores[id] = shortResponses[id]?.trim() ? 2 : 0;
      for (const id of selectedLongIds) initScores[id] = longResponses[id]?.trim() ? 3 : 0;
      setSubjSelfScores(initScores);
      setStage('grading');
    } else {
      finalizeExamResult(used, {});
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const rawMcqCorrectCount = useMemo(
    () => examMcqs.filter((m) => mcqAnswers[m.id] === m.correctIndex).length,
    [examMcqs, mcqAnswers]
  );

  // STAGE 1: LAUNCHER
  if (stage === 'launcher') {
    const customTotalMarks =
      Math.min(customMcqBestOf, customMcqTotal) +
      customShortMax * 3 +
      customLongMax * 5;

    return (
      <div className="space-y-6">
        <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            Lessons 1–18 Examination Simulator
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Midterm Practice & Official 38-Mark Mock Exams
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl">
            Practice under authentic Virtual University rules: 60 minutes, 38 total marks — Section A with 27 MCQs (best 22 graded) and Section B with 3 Short (3 marks, max 2) + 3 Long (5 marks, max 2).
          </p>
        </section>

        {/* Preset Modes */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(Object.values(PRESET_CONFIGS) as MockExamConfig[]).map((cfg) => {
            const totalMarks =
              cfg.mcqBestOf + cfg.shortMaxAttempt * 3 + cfg.longMaxAttempt * 5;
            const isPrimary = cfg.mode === 'vu_official' || cfg.mode === 'fall_2026';

            return (
              <div
                key={cfg.mode}
                className={`bg-white rounded-xl p-5 border flex flex-col justify-between gap-4 ${
                  cfg.mode === 'vu_official'
                    ? 'border-indigo-400 ring-1 ring-indigo-100'
                    : 'border-slate-200'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono-nums">
                    <span
                      className={`font-bold flex items-center gap-1 ${
                        cfg.mode === 'fall_2026'
                          ? 'text-amber-700'
                          : isPrimary
                            ? 'text-indigo-700'
                            : 'text-slate-600'
                      }`}
                    >
                      {cfg.mode === 'fall_2026' && <Flame className="w-3.5 h-3.5" />}
                      {totalMarks} Marks · {cfg.durationMinutes} Min
                    </span>
                    <span className="text-slate-500">L1–18</span>
                  </div>
                  <h2 className="text-base font-bold text-slate-900">{cfg.title}</h2>
                  <p className="text-xs text-slate-600 leading-relaxed">{cfg.description}</p>
                </div>

                <div className="space-y-3">
                  <div className="text-[11px] font-mono-nums text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                    {cfg.mcqTotal > 0 && (
                      <span>
                        MCQs: {cfg.mcqTotal} (Best {cfg.mcqBestOf})
                      </span>
                    )}
                    {cfg.mcqTotal > 0 && (cfg.shortTotal > 0 || cfg.longTotal > 0) && (
                      <span> · </span>
                    )}
                    {cfg.shortTotal > 0 && (
                      <span>
                        Short: {cfg.shortMaxAttempt}/{cfg.shortTotal} (3m)
                      </span>
                    )}
                    {cfg.shortTotal > 0 && cfg.longTotal > 0 && <span> · </span>}
                    {cfg.longTotal > 0 && (
                      <span>
                        Long: {cfg.longMaxAttempt}/{cfg.longTotal} (5m)
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => startExam(cfg)}
                    className={`w-full py-2.5 px-4 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-2 min-h-[42px] transition-colors ${
                      cfg.mode === 'vu_official'
                        ? 'bg-indigo-700 hover:bg-indigo-800 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5" />
                    Start Exam
                  </button>
                </div>
              </div>
            );
          })}
        </section>

        {/* Custom Configurable Mock Exam Builder */}
        <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-700" />
              <h2 className="text-base font-bold text-slate-900">
                Custom Mixed Mock Exam Builder
              </h2>
            </div>
            <div className="font-mono-nums text-xs font-bold text-indigo-700">
              Configured Total: {customTotalMarks} Marks · {customMinutes} Minutes
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <label className="space-y-1">
              <span className="font-semibold text-slate-700 block">
                Timer (Minutes)
              </span>
              <input
                type="number"
                min={5}
                max={120}
                value={customMinutes}
                onChange={(e) => setCustomMinutes(Math.max(5, Number(e.target.value)))}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 font-mono-nums"
              />
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-slate-700 block">
                MCQs Presented / Best Graded
              </span>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={0}
                  max={46}
                  value={customMcqTotal}
                  onChange={(e) => {
                    const val = Math.max(0, Math.min(46, Number(e.target.value)));
                    setCustomMcqTotal(val);
                    if (customMcqBestOf > val) setCustomMcqBestOf(val);
                  }}
                  className="w-1/2 px-3 py-2 rounded-lg border border-slate-200 font-mono-nums"
                />
                <input
                  type="number"
                  min={0}
                  max={customMcqTotal}
                  value={customMcqBestOf}
                  onChange={(e) =>
                    setCustomMcqBestOf(
                      Math.max(0, Math.min(customMcqTotal, Number(e.target.value)))
                    )
                  }
                  className="w-1/2 px-3 py-2 rounded-lg border border-slate-200 font-mono-nums"
                />
              </div>
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-slate-700 block">
                3-Mark Short (Total / Max Attempt)
              </span>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={0}
                  max={6}
                  value={customShortTotal}
                  onChange={(e) => {
                    const val = Math.max(0, Math.min(6, Number(e.target.value)));
                    setCustomShortTotal(val);
                    if (customShortMax > val) setCustomShortMax(val);
                  }}
                  className="w-1/2 px-3 py-2 rounded-lg border border-slate-200 font-mono-nums"
                />
                <input
                  type="number"
                  min={0}
                  max={customShortTotal}
                  value={customShortMax}
                  onChange={(e) =>
                    setCustomShortMax(
                      Math.max(0, Math.min(customShortTotal, Number(e.target.value)))
                    )
                  }
                  className="w-1/2 px-3 py-2 rounded-lg border border-slate-200 font-mono-nums"
                />
              </div>
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-slate-700 block">
                5-Mark Long (Total / Max Attempt)
              </span>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={0}
                  max={6}
                  value={customLongTotal}
                  onChange={(e) => {
                    const val = Math.max(0, Math.min(6, Number(e.target.value)));
                    setCustomLongTotal(val);
                    if (customLongMax > val) setCustomLongMax(val);
                  }}
                  className="w-1/2 px-3 py-2 rounded-lg border border-slate-200 font-mono-nums"
                />
                <input
                  type="number"
                  min={0}
                  max={customLongTotal}
                  value={customLongMax}
                  onChange={(e) =>
                    setCustomLongMax(
                      Math.max(0, Math.min(customLongTotal, Number(e.target.value)))
                    )
                  }
                  className="w-1/2 px-3 py-2 rounded-lg border border-slate-200 font-mono-nums"
                />
              </div>
            </label>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">
                Filter Specific Lessons (leave empty for all Lessons 1–18):
              </span>
              {customLessonSelection.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCustomLessonSelection([])}
                  className="text-indigo-700 font-semibold hover:underline"
                >
                  Clear ({customLessonSelection.length})
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {LESSONS.map((l) => {
                const active = customLessonSelection.includes(l.id);
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() =>
                      setCustomLessonSelection((prev) =>
                        prev.includes(l.id)
                          ? prev.filter((x) => x !== l.id)
                          : [...prev, l.id]
                      )
                    }
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-mono-nums font-semibold border min-h-[34px] ${
                      active
                        ? 'bg-indigo-700 text-white border-indigo-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    L{l.id}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            disabled={customMcqTotal + customShortTotal + customLongTotal === 0}
            onClick={() =>
              startExam({
                mode: 'custom',
                title: 'Custom Midterm Mock Exam',
                description: 'User-configured mixed test within Lessons 1–18.',
                durationMinutes: customMinutes,
                mcqTotal: customMcqTotal,
                mcqBestOf: customMcqBestOf,
                shortTotal: customShortTotal,
                shortMaxAttempt: customShortMax,
                longTotal: customLongTotal,
                longMaxAttempt: customLongMax,
                lessonFilter: customLessonSelection
              })
            }
            className="px-5 py-2.5 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-semibold inline-flex items-center gap-2 min-h-[42px] disabled:opacity-40"
          >
            <Play className="w-3.5 h-3.5" />
            Launch Custom Mock Exam
          </button>
        </section>
      </div>
    );
  }

  // STAGE 2: RUNNING EXAM
  if (stage === 'running') {
    const activeMcq = examMcqs[currentMcqIdx];
    const answeredMcqCount = Object.keys(mcqAnswers).length;

    return (
      <div className="space-y-4">
        {/* Sticky Top Exam Bar */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-indigo-700">{activeConfig.title}</div>
            <div className="text-xs text-slate-600 font-mono-nums">
              {examMcqs.length > 0 && `MCQs Answered: ${answeredMcqCount}/${examMcqs.length}`}
              {examMcqs.length > 0 && examShorts.length > 0 && ' · '}
              {examShorts.length > 0 &&
                `Short Attempted: ${selectedShortIds.length}/${activeConfig.shortMaxAttempt} (of ${examShorts.length})`}
              {(examMcqs.length > 0 || examShorts.length > 0) && examLongs.length > 0 && ' · '}
              {examLongs.length > 0 &&
                `Long Attempted: ${selectedLongIds.length}/${activeConfig.longMaxAttempt} (of ${examLongs.length})`}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border font-mono-nums text-sm font-bold ${
                secondsLeft < 300
                  ? 'bg-rose-50 border-rose-300 text-rose-800'
                  : 'bg-slate-50 border-slate-200 text-slate-900'
              }`}
            >
              <Clock className="w-4 h-4" />
              {formatTimer(secondsLeft)}
            </div>

            <button
              type="button"
              onClick={() => handleFinishAttempt()}
              className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold min-h-[40px]"
            >
              Submit Exam
            </button>
          </div>
        </div>

        {/* Section Switcher */}
        <div className="flex flex-wrap gap-2">
          {examMcqs.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveSection('mcqs')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border min-h-[40px] flex items-center gap-1.5 ${
                activeSection === 'mcqs'
                  ? 'bg-indigo-700 text-white border-indigo-700'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Section A: MCQs ({examMcqs.length}, Best {activeConfig.mcqBestOf})
            </button>
          )}
          {examShorts.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveSection('shorts')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border min-h-[40px] flex items-center gap-1.5 ${
                activeSection === 'shorts'
                  ? 'bg-indigo-700 text-white border-indigo-700'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Section B1: Short 3-Mark (Max {activeConfig.shortMaxAttempt} of {examShorts.length})
            </button>
          )}
          {examLongs.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveSection('longs')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border min-h-[40px] flex items-center gap-1.5 ${
                activeSection === 'longs'
                  ? 'bg-indigo-700 text-white border-indigo-700'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Section B2: Long 5-Mark (Max {activeConfig.longMaxAttempt} of {examLongs.length})
            </button>
          )}
        </div>

        {attemptLimitNotice && (
          <div className="bg-amber-50 border border-amber-300 rounded-lg p-3 flex items-start gap-2 text-xs text-amber-950">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>{attemptLimitNotice}</span>
          </div>
        )}

        {/* SECTION A: MCQs */}
        {activeSection === 'mcqs' && activeMcq && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-mono-nums font-bold text-slate-800">
                  Question {currentMcqIdx + 1} of {examMcqs.length} · 1 Mark
                </span>
                <button
                  type="button"
                  onClick={() => toggleFlag(activeMcq.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded border text-xs font-semibold ${
                    flaggedIds.includes(activeMcq.id)
                      ? 'bg-amber-50 border-amber-300 text-amber-800'
                      : 'bg-white border-slate-200 text-slate-600'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  {flaggedIds.includes(activeMcq.id) ? 'Flagged' : 'Flag for Review'}
                </button>
              </div>

              <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                {activeMcq.question}
              </h2>

              <div className="space-y-2">
                {activeMcq.options.map((opt, idx) => {
                  const chosen = mcqAnswers[activeMcq.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setMcqAnswers((prev) => ({ ...prev, [activeMcq.id]: idx }))
                      }
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm min-h-[46px] flex items-start gap-2.5 transition-colors ${
                        chosen
                          ? 'bg-indigo-50 border-indigo-700 text-indigo-950 font-semibold'
                          : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-indigo-300'
                      }`}
                    >
                      <span className="font-mono-nums font-bold shrink-0">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                <button
                  type="button"
                  disabled={currentMcqIdx === 0}
                  onClick={() => setCurrentMcqIdx((i) => i - 1)}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 disabled:opacity-40 min-h-[40px]"
                >
                  Previous MCQ
                </button>
                <div className="flex gap-2">
                  {currentMcqIdx < examMcqs.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentMcqIdx((i) => i + 1)}
                      className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold min-h-[40px]"
                    >
                      Next MCQ
                    </button>
                  ) : examShorts.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => setActiveSection('shorts')}
                      className="px-4 py-2 rounded-lg bg-indigo-700 text-white text-xs font-semibold min-h-[40px]"
                    >
                      Go to Section B (Short Qs)
                    </button>
                  ) : examLongs.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => setActiveSection('longs')}
                      className="px-4 py-2 rounded-lg bg-indigo-700 text-white text-xs font-semibold min-h-[40px]"
                    >
                      Go to Long Qs
                    </button>
                  ) : null}
                </div>
              </div>
            </div>

            {/* Question Navigator Palette */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Section A Palette (Best {activeConfig.mcqBestOf} Graded)
              </div>
              <div className="grid grid-cols-6 sm:grid-cols-9 lg:grid-cols-6 gap-1.5">
                {examMcqs.map((m, idx) => {
                  const answered = mcqAnswers[m.id] !== undefined;
                  const flagged = flaggedIds.includes(m.id);
                  const current = idx === currentMcqIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setCurrentMcqIdx(idx)}
                      className={`h-9 rounded-md font-mono-nums text-xs font-bold border ${
                        current
                          ? 'ring-2 ring-indigo-700 border-indigo-700 bg-indigo-50 text-indigo-950'
                          : flagged
                            ? 'bg-amber-50 border-amber-400 text-amber-900'
                            : answered
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                              : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* SECTION B1: SHORT QUESTIONS (3 MARKS, MAX 2 OF 3) */}
        {activeSection === 'shorts' && (
          <div className="space-y-4">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-700">
              <strong>VU Section B1 Instructions:</strong> There are {examShorts.length} Short Questions (3 marks each). Attempt <strong>at max {activeConfig.shortMaxAttempt}</strong> questions ({activeConfig.shortMaxAttempt * 3} marks max). Toggle which {activeConfig.shortMaxAttempt} questions you want graded.
            </div>
            {examShorts.map((sq, idx) => {
              const selected = selectedShortIds.includes(sq.id);
              return (
                <div
                  key={sq.id}
                  className={`bg-white border rounded-xl p-5 space-y-3 ${
                    selected ? 'border-indigo-400' : 'border-slate-200 opacity-80'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-nums text-xs font-bold text-indigo-700">
                      Short Q{idx + 1} · 3 Marks
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleShortSelection(sq.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border min-h-[36px] ${
                        selected
                          ? 'bg-indigo-700 text-white border-indigo-700'
                          : 'bg-slate-50 text-slate-700 border-slate-300'
                      }`}
                    >
                      {selected ? 'Selected to Attempt (Max 2)' : 'Click to Attempt This Question'}
                    </button>
                  </div>
                  <div className="text-sm sm:text-base font-bold text-slate-900">
                    {sq.question}
                  </div>
                  <textarea
                    rows={4}
                    disabled={!selected}
                    value={shortResponses[sq.id] ?? ''}
                    onChange={(e) =>
                      setShortResponses((prev) => ({ ...prev, [sq.id]: e.target.value }))
                    }
                    placeholder={
                      selected
                        ? 'Write your concise 3-mark answer here (3–5 clear sentences or bullet points)...'
                        : 'Deselected — toggle "Click to Attempt" above to answer this question instead of another.'
                    }
                    className="w-full p-3 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 disabled:bg-slate-100"
                  />
                </div>
              );
            })}
            {examLongs.length > 0 && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveSection('longs')}
                  className="px-4 py-2.5 rounded-lg bg-indigo-700 text-white text-xs font-semibold min-h-[40px]"
                >
                  Continue to Section B2: Long Questions
                </button>
              </div>
            )}
          </div>
        )}

        {/* SECTION B2: LONG QUESTIONS (5 MARKS, MAX 2 OF 3) */}
        {activeSection === 'longs' && (
          <div className="space-y-4">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-700">
              <strong>VU Section B2 Instructions:</strong> There are {examLongs.length} Long Questions (5 marks each). Attempt <strong>at max {activeConfig.longMaxAttempt}</strong> questions ({activeConfig.longMaxAttempt * 5} marks max).
            </div>
            {examLongs.map((lq, idx) => {
              const selected = selectedLongIds.includes(lq.id);
              return (
                <div
                  key={lq.id}
                  className={`bg-white border rounded-xl p-5 space-y-3 ${
                    selected ? 'border-indigo-400' : 'border-slate-200 opacity-80'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-nums text-xs font-bold text-indigo-700">
                      Long Q{idx + 1} · 5 Marks
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleLongSelection(lq.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border min-h-[36px] ${
                        selected
                          ? 'bg-indigo-700 text-white border-indigo-700'
                          : 'bg-slate-50 text-slate-700 border-slate-300'
                      }`}
                    >
                      {selected ? 'Selected to Attempt (Max 2)' : 'Click to Attempt This Question'}
                    </button>
                  </div>
                  <div className="text-sm sm:text-base font-bold text-slate-900">
                    {lq.question}
                  </div>
                  <textarea
                    rows={6}
                    disabled={!selected}
                    value={longResponses[lq.id] ?? ''}
                    onChange={(e) =>
                      setLongResponses((prev) => ({ ...prev, [lq.id]: e.target.value }))
                    }
                    placeholder={
                      selected
                        ? 'Write your structured 5-mark answer here (definition, numbered points, and handout examples)...'
                        : 'Deselected — toggle "Click to Attempt" above to answer this question instead of another.'
                    }
                    className="w-full p-3 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 disabled:bg-slate-100"
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // STAGE 3: SELF-GRADING SUBJECTIVE AGAINST OFFICIAL RUBRICS
  if (stage === 'grading') {
    const attemptedShorts = examShorts.filter((s) => selectedShortIds.includes(s.id));
    const attemptedLongs = examLongs.filter((l) => selectedLongIds.includes(l.id));

    return (
      <div className="space-y-5">
        <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            Step 2 of 2: Subjective Rubric Self-Evaluation
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Grade Your Attempted Section B Answers
          </h2>
          <p className="text-sm text-slate-600">
            Your Section A MCQs are already scored ({Math.min(rawMcqCorrectCount, activeConfig.mcqBestOf)}/{activeConfig.mcqBestOf} marks via Best {activeConfig.mcqBestOf} of {examMcqs.length}). Compare each attempted subjective response below against the Official Handout model answer and assign your marks honestly.
          </p>
        </section>

        {[...attemptedShorts, ...attemptedLongs].map((sq) => {
          const userAns =
            sq.type === 'short' ? shortResponses[sq.id] ?? '' : longResponses[sq.id] ?? '';
          const score = subjSelfScores[sq.id] ?? 0;

          return (
            <div key={sq.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-nums text-xs font-bold text-indigo-700">
                  {sq.marks}-Mark {sq.type === 'short' ? 'Short' : 'Long'} · Lesson {sq.lessonId} ({sq.handoutPage})
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-slate-700 mr-1">
                    Award Marks:
                  </span>
                  {Array.from({ length: sq.marks + 1 }, (_, n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() =>
                        setSubjSelfScores((prev) => ({ ...prev, [sq.id]: n }))
                      }
                      className={`w-8 h-8 rounded-lg font-mono-nums text-xs font-bold border ${
                        score === n
                          ? 'bg-indigo-700 text-white border-indigo-700'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-sm sm:text-base font-bold text-slate-900">{sq.question}</div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Your Written Response
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-line">
                    {userAns.trim() ? userAns : '(No written text entered — score 0 unless answered on paper.)'}
                  </p>
                </div>

                <div className="bg-emerald-50/50 border border-emerald-200 rounded-lg p-3.5 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                    Official Handout Model Answer & Key Points
                  </div>
                  <div className="space-y-1.5 text-xs text-slate-800 leading-relaxed">
                    {sq.modelAnswer.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  <ul className="pt-2 border-t border-emerald-200 space-y-1 text-xs text-emerald-950">
                    {sq.keyGradingPoints.map((pt, i) => (
                      <li key={i}>✓ {pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => finalizeExamResult(durationUsed, subjSelfScores)}
            className="px-6 py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold min-h-[44px]"
          >
            Calculate Final Result & Save History
          </button>
        </div>
      </div>
    );
  }

  // STAGE 4: DETAILED DIAGNOSTIC RESULTS
  return (
    <div className="space-y-6">
      {savedResult && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                Midterm Diagnostic Report
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {savedResult.title}
              </h1>
              <p className="text-xs text-slate-500 font-mono-nums">
                Completed in {Math.floor(savedResult.durationUsedSeconds / 60)}m{' '}
                {savedResult.durationUsedSeconds % 60}s
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="font-mono-nums text-3xl font-extrabold text-indigo-700">
                  {savedResult.totalScore} / {savedResult.totalMax}
                </div>
                <div className="text-xs font-semibold text-slate-600">
                  Final Score ({savedResult.percentage}%)
                </div>
              </div>
              <Award className="w-10 h-10 text-amber-600 shrink-0" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            {savedResult.mcqMax > 0 && (
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="font-semibold text-slate-700">Section A: Objective (MCQs)</div>
                <div className="font-mono-nums text-lg font-bold text-slate-900">
                  {savedResult.mcqScore} / {savedResult.mcqMax} Marks
                </div>
                <div className="text-slate-600">
                  Raw correct: {rawMcqCorrectCount}/{examMcqs.length} (Best{' '}
                  {savedResult.mcqMax} graded)
                </div>
              </div>
            )}
            {savedResult.shortMax > 0 && (
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="font-semibold text-slate-700">Section B1: Short Qs (3m)</div>
                <div className="font-mono-nums text-lg font-bold text-slate-900">
                  {savedResult.shortScore} / {savedResult.shortMax} Marks
                </div>
                <div className="text-slate-600">
                  Best/Attempted {activeConfig.shortMaxAttempt} of {examShorts.length}
                </div>
              </div>
            )}
            {savedResult.longMax > 0 && (
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="font-semibold text-slate-700">Section B2: Long Qs (5m)</div>
                <div className="font-mono-nums text-lg font-bold text-slate-900">
                  {savedResult.longScore} / {savedResult.longMax} Marks
                </div>
                <div className="text-slate-600">
                  Best/Attempted {activeConfig.longMaxAttempt} of {examLongs.length}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setStage('launcher')}
              className="px-4 py-2.5 rounded-lg bg-indigo-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 min-h-[40px]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Back to Exam Modes
            </button>
          </div>
        </section>
      )}

      {/* Detailed MCQ Review */}
      {examMcqs.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Section A Answer Key & Handout Explanations
          </h2>
          <div className="space-y-3">
            {examMcqs.map((m, idx) => {
              const picked = mcqAnswers[m.id];
              const isCorrect = picked === m.correctIndex;
              return (
                <div
                  key={m.id}
                  className={`bg-white border rounded-xl p-4 space-y-2 ${
                    isCorrect ? 'border-emerald-200' : 'border-rose-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono-nums font-bold flex items-center gap-1.5">
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-700" />
                      )}
                      MCQ {idx + 1} · {isCorrect ? 'Correct' : picked === undefined ? 'Unattempted' : 'Incorrect'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenLesson(m.lessonId)}
                      className="font-mono-nums font-semibold text-indigo-700 hover:underline"
                    >
                      Lesson {m.lessonId} ({m.handoutPage})
                    </button>
                  </div>

                  <div className="text-sm font-bold text-slate-900">{m.question}</div>

                  <div className="text-xs space-y-1">
                    {picked !== undefined && !isCorrect && (
                      <div className="text-rose-700">
                        Your choice: {m.options[picked]}
                      </div>
                    )}
                    <div className="text-emerald-800 font-semibold">
                      Verified Answer: {m.options[m.correctIndex]}
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                    {m.explanation}
                  </p>

                  {m.discrepancyNote && (
                    <div className="text-xs text-amber-950 bg-amber-50 border border-amber-200 rounded-lg p-2.5">
                      <strong>Past-Paper Correction:</strong> {m.discrepancyNote}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
