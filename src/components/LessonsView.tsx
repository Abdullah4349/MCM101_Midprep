import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  Flame,
  BookOpen,
  ListChecks,
  HelpCircle,
  FileText,
  Layers,
  Cpu,
  AlertTriangle,
  Menu,
  X
} from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { MCQS } from '../data/mcqs';
import { SUBJECTIVE_QUESTIONS } from '../data/subjective';
import { FLASHCARDS } from '../data/flashcards';
import { StudyProgress } from '../types';
import { CommunicationModelLab } from './CommunicationModelLab';

interface LessonsViewProps {
  selectedLessonId: number;
  onSelectLesson: (lessonId: number) => void;
  progress: StudyProgress;
  onToggleComplete: (lessonId: number) => void;
  onRecordMcq: (mcqId: string, isCorrect: boolean) => void;
  onSetFlashcardStatus: (cardId: string, status: 'mastered' | 'review') => void;
}

type LessonTab = 'notes' | 'definitions' | 'models' | 'mcqs' | 'subjective' | 'flashcards';

export const LessonsView: React.FC<LessonsViewProps> = ({
  selectedLessonId,
  onSelectLesson,
  progress,
  onToggleComplete,
  onRecordMcq,
  onSetFlashcardStatus
}) => {
  const [activeTab, setActiveTab] = useState<LessonTab>('notes');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedMcqOpts, setSelectedMcqOpts] = useState<Record<string, number>>({});
  const [revealedSubj, setRevealedSubj] = useState<Record<string, boolean>>({});
  const [flippedCardIds, setFlippedCardIds] = useState<Record<string, boolean>>({});

  const lesson = useMemo(
    () => LESSONS.find((l) => l.id === selectedLessonId) ?? LESSONS[0],
    [selectedLessonId]
  );

  const lessonMcqs = useMemo(
    () => MCQS.filter((m) => m.lessonId === lesson.id),
    [lesson.id]
  );

  const lessonSubj = useMemo(
    () => SUBJECTIVE_QUESTIONS.filter((s) => s.lessonId === lesson.id),
    [lesson.id]
  );

  const lessonCards = useMemo(
    () => FLASHCARDS.filter((f) => f.lessonId === lesson.id),
    [lesson.id]
  );

  const isCompleted = progress.completedLessons.includes(lesson.id);
  const hasModelsLab = lesson.id === 4 || lesson.id === 5;

  const handleLessonSwitch = (id: number) => {
    onSelectLesson(id);
    if (activeTab === 'models' && id !== 4 && id !== 5) {
      setActiveTab('notes');
    }
    setMobileMenuOpen(false);
  };

  const tabs: { id: LessonTab; label: string; count?: number; Icon: React.FC<{ className?: string }> }[] = [
    { id: 'notes', label: 'Handout Notes', Icon: BookOpen },
    { id: 'definitions', label: 'Definitions & Revision', Icon: ListChecks },
    ...(hasModelsLab
      ? [{ id: 'models' as const, label: 'Models Lab', Icon: Cpu }]
      : []),
    { id: 'mcqs', label: 'MCQs', count: lessonMcqs.length, Icon: HelpCircle },
    { id: 'subjective', label: 'Short & Long Qs', count: lessonSubj.length, Icon: FileText },
    { id: 'flashcards', label: 'Flashcards', count: lessonCards.length, Icon: Layers }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Mobile Lesson Selector Trigger */}
      <div className="lg:hidden flex items-center justify-between bg-white border border-slate-200 rounded-xl p-3">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="flex items-center gap-2 text-sm font-bold text-slate-900 min-h-[40px]"
        >
          <Menu className="w-4 h-4 text-indigo-700" />
          <span>
            Lesson {lesson.id}/18: {lesson.title}
          </span>
        </button>
        <span className="font-mono-nums text-xs text-slate-500 shrink-0">
          {lesson.handoutPages}
        </span>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-slate-900/50 flex">
          <div className="bg-white w-80 max-w-[85vw] h-full overflow-y-auto p-4 space-y-3 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <span className="text-sm font-bold text-slate-900">
                Midterm Syllabus (L1–18)
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-slate-500 hover:text-slate-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1">
              {LESSONS.map((l) => {
                const done = progress.completedLessons.includes(l.id);
                const active = l.id === lesson.id;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => handleLessonSwitch(l.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg border text-xs flex items-start justify-between gap-2 ${
                      active
                        ? 'bg-indigo-50 border-indigo-300 text-indigo-950 font-semibold'
                        : 'bg-white border-transparent hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                      )}
                      <span>
                        L{l.id}: {l.title}
                      </span>
                    </div>
                    {l.fall2026Hot && (
                      <Flame className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Desktop Sidebar Navigator */}
      <aside className="hidden lg:block lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto space-y-3">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Lessons 1–18 Syllabus
          </span>
          <span className="font-mono-nums text-xs font-semibold text-indigo-700">
            {progress.completedLessons.length}/18 Done
          </span>
        </div>

        <div className="space-y-1">
          {LESSONS.map((l) => {
            const done = progress.completedLessons.includes(l.id);
            const active = l.id === lesson.id;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => handleLessonSwitch(l.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors flex items-start justify-between gap-2 text-xs ${
                  active
                    ? 'bg-indigo-50 border-indigo-300 text-indigo-950 font-semibold'
                    : 'bg-white border-transparent hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex items-start gap-2 min-w-0">
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0">
                    <div className="truncate">
                      <span className="font-mono-nums mr-1">L{l.id}.</span>
                      {l.title}
                    </div>
                    <div className="text-[11px] text-slate-500 font-normal">
                      {l.handoutPages} · {l.category}
                    </div>
                  </div>
                </div>
                {l.fall2026Hot && (
                  <Flame
                    className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5"
                    aria-label="Reported in Fall 2026"
                  />
                )}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Main Lesson Reader Workspace */}
      <div className="lg:col-span-8 space-y-5">
        <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-600">
                <span className="font-mono-nums font-bold text-indigo-700">
                  Lesson {lesson.id} of 18
                </span>
                <span>·</span>
                <span className="font-mono-nums">Official Handout {lesson.handoutPages}</span>
                <span>·</span>
                <span>{lesson.category}</span>
                {lesson.fall2026Hot && (
                  <>
                    <span>·</span>
                    <span className="text-amber-800 font-semibold flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 text-amber-600" />
                      Fall 2026 Focus
                    </span>
                  </>
                )}
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {lesson.title}
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lesson.easySummary}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onToggleComplete(lesson.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-xs font-semibold transition-colors shrink-0 min-h-[42px] ${
                isCompleted
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                  : 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-slate-100'
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  Completed
                </>
              ) : (
                <>
                  <Circle className="w-4 h-4 text-slate-400" />
                  Mark Complete
                </>
              )}
            </button>
          </div>

          {/* Sub-Tabs */}
          <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-3">
            {tabs.map((tab) => {
              const Icon = tab.Icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors min-h-[38px] ${
                    active
                      ? 'bg-indigo-700 text-white border-indigo-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  {tab.count !== undefined && (
                    <span className="font-mono-nums opacity-80">({tab.count})</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          {activeTab === 'notes' && (
            <div className="space-y-5">
              {/* Exam Focus Banner */}
              <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-amber-950">
                <Flame className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" />
                <div>
                  <strong className="font-semibold">Midterm Exam Focus:</strong>{' '}
                  {lesson.examFocusNote}
                </div>
              </div>

              {/* Detailed Concept Sections */}
              <div className="space-y-4">
                {lesson.sections.map((sec, idx) => (
                  <section
                    key={idx}
                    className="border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3 bg-slate-50/40"
                  >
                    <h2 className="text-base font-bold text-slate-900">
                      {sec.heading}
                    </h2>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {sec.explanation}
                    </p>
                    <ul className="space-y-1.5 text-sm text-slate-800">
                      {sec.keyPoints.map((kp, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2">
                          <span className="text-indigo-700 font-bold mt-0.5">·</span>
                          <span>{kp}</span>
                        </li>
                      ))}
                    </ul>
                    {sec.example && (
                      <div className="bg-white border border-slate-200 rounded-lg p-3 text-xs sm:text-sm text-slate-700">
                        <strong className="text-slate-900">Example / Clarification:</strong>{' '}
                        {sec.example}
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* Key Facts */}
              <section className="bg-indigo-50/50 border border-indigo-200 rounded-xl p-4 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-900">
                  Must-Memorize Key Facts ({lesson.handoutPages})
                </h3>
                <ul className="space-y-1.5 text-sm text-indigo-950">
                  {lesson.keyFacts.map((fact, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-bold text-indigo-700">·</span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          )}

          {activeTab === 'definitions' && (
            <div className="space-y-5">
              <div className="space-y-3">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                  Important Terms & Definitions
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {lesson.definitions.map((def, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1"
                    >
                      <div className="text-sm font-bold text-indigo-900">{def.term}</div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {def.definition}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl p-4 space-y-2.5 bg-white">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                  60-Second Quick Revision Bullets
                </h2>
                <ul className="space-y-1.5 text-sm text-slate-800">
                  {lesson.quickRevision.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'models' && hasModelsLab && (
            <CommunicationModelLab
              defaultModelId={lesson.id === 4 ? 'shannon-weaver' : 'schramm-osgood'}
            />
          )}

          {activeTab === 'mcqs' && (
            <div className="space-y-4">
              {lessonMcqs.length === 0 ? (
                <p className="text-sm text-slate-600">No MCQs mapped directly to this lesson.</p>
              ) : (
                lessonMcqs.map((m, idx) => {
                  const picked = selectedMcqOpts[m.id];
                  const answered = picked !== undefined;
                  return (
                    <div
                      key={m.id}
                      className="border border-slate-200 rounded-xl p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-mono-nums font-semibold">
                          MCQ {idx + 1} · {m.handoutPage} · {m.priority} Priority
                        </span>
                        <span>{m.sourceNote}</span>
                      </div>
                      <div className="text-sm font-bold text-slate-900">{m.question}</div>
                      <div className="space-y-1.5">
                        {m.options.map((opt, optIdx) => {
                          let style =
                            'bg-slate-50 border-slate-200 text-slate-800 hover:border-indigo-300';
                          if (answered) {
                            if (optIdx === m.correctIndex) {
                              style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                            } else if (picked === optIdx) {
                              style = 'bg-rose-50 border-rose-400 text-rose-900';
                            } else {
                              style = 'bg-white border-slate-200 text-slate-500';
                            }
                          }
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() => {
                                setSelectedMcqOpts((prev) => ({ ...prev, [m.id]: optIdx }));
                                onRecordMcq(m.id, optIdx === m.correctIndex);
                              }}
                              className={`w-full text-left px-3 py-2.5 rounded-lg border text-xs sm:text-sm min-h-[42px] flex items-start gap-2 ${style}`}
                            >
                              <span className="font-mono-nums font-bold">
                                {String.fromCharCode(65 + optIdx)}.
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3">
                          <strong
                            className={
                              picked === m.correctIndex
                                ? 'text-emerald-700 mr-1'
                                : 'text-rose-700 mr-1'
                            }
                          >
                            {picked === m.correctIndex ? 'Correct:' : 'Incorrect:'}
                          </strong>
                          {m.explanation}
                        </div>
                      )}
                      {m.discrepancyNote && (
                        <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-2 text-xs text-amber-950">
                          <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                          <span>{m.discrepancyNote}</span>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {activeTab === 'subjective' && (
            <div className="space-y-3">
              {lessonSubj.length === 0 ? (
                <p className="text-sm text-slate-600">
                  No standalone subjective questions recorded for this lesson yet; check the Expected Questions bank or Lesson Notes above.
                </p>
              ) : (
                lessonSubj.map((sq) => {
                  const open = !!revealedSubj[sq.id];
                  return (
                    <div
                      key={sq.id}
                      className="border border-slate-200 rounded-xl p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                        <span className="font-mono-nums font-bold text-indigo-700">
                          {sq.marks} Marks ({sq.type === 'short' ? 'Short' : 'Long'})
                        </span>
                        <span>·</span>
                        <span>{sq.priority} Priority</span>
                        <span>·</span>
                        <span>{sq.sourceNote}</span>
                      </div>
                      <div className="text-sm sm:text-base font-bold text-slate-900">
                        {sq.question}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedSubj((prev) => ({ ...prev, [sq.id]: !prev[sq.id] }))
                        }
                        className="px-3.5 py-2 rounded-lg bg-indigo-50 border border-indigo-200 text-xs font-semibold text-indigo-900 min-h-[38px]"
                      >
                        {open ? 'Hide Exam-Ready Answer' : 'Show Exam-Ready Model Answer'}
                      </button>
                      {open && (
                        <div className="border-t border-slate-200 pt-3 space-y-2 text-sm text-slate-800 leading-relaxed">
                          {sq.modelAnswer.map((p, idx) => (
                            <p key={idx}>{p}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {activeTab === 'flashcards' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {lessonCards.map((card) => {
                const flipped = !!flippedCardIds[card.id];
                const status = progress.flashcardStatus[card.id];
                return (
                  <div
                    key={card.id}
                    className="border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3 bg-slate-50/50"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setFlippedCardIds((prev) => ({
                          ...prev,
                          [card.id]: !prev[card.id]
                        }))
                      }
                      className="text-left space-y-2 min-h-[110px]"
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono-nums text-slate-500">
                        <span>{flipped ? 'ANSWER' : 'QUESTION (Tap to flip)'}</span>
                        <span>{card.handoutPage}</span>
                      </div>
                      <div className="text-sm font-semibold text-slate-900 whitespace-pre-line">
                        {flipped ? card.back : card.front}
                      </div>
                      {flipped && card.memoryHook && (
                        <div className="text-xs font-semibold text-indigo-700 pt-1">
                          Hook: {card.memoryHook}
                        </div>
                      )}
                    </button>

                    <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={() => onSetFlashcardStatus(card.id, 'mastered')}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border min-h-[36px] ${
                          status === 'mastered'
                            ? 'bg-emerald-700 text-white border-emerald-700'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        Mastered
                      </button>
                      <button
                        type="button"
                        onClick={() => onSetFlashcardStatus(card.id, 'review')}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border min-h-[36px] ${
                          status === 'review'
                            ? 'bg-amber-700 text-white border-amber-700'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        Review Again
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Previous / Next Navigation */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-200">
            <button
              type="button"
              disabled={lesson.id === 1}
              onClick={() => handleLessonSwitch(lesson.id - 1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 min-h-[40px]"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Lesson
            </button>
            <button
              type="button"
              disabled={lesson.id === 18}
              onClick={() => handleLessonSwitch(lesson.id + 1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 disabled:opacity-40 min-h-[40px]"
            >
              Next Lesson
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
};
