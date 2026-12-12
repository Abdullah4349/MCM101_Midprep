import React, { useState, useMemo } from 'react';
import {
  Layers,
  Clock,
  AlertCircle,
  BookOpen,
  RotateCw,
  CheckCircle2,
  AlertTriangle,
  BookmarkCheck
} from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import { TIMELINE_ITEMS } from '../data/timeline';
import { LESSONS } from '../data/lessons';
import { MCQS } from '../data/mcqs';
import { SUBJECTIVE_QUESTIONS } from '../data/subjective';
import { StudyProgress, TimelineCategory } from '../types';

interface RevisionHubViewProps {
  progress: StudyProgress;
  wrongQueueIds: string[];
  onSetFlashcardStatus: (cardId: string, status: 'mastered' | 'review') => void;
  onRecordMcq: (mcqId: string, isCorrect: boolean) => void;
  onOpenLesson: (lessonId: number) => void;
}

type RevisionTab = 'flashcards' | 'timeline' | 'review_bank' | 'cheatsheet';

export const RevisionHubView: React.FC<RevisionHubViewProps> = ({
  progress,
  wrongQueueIds,
  onSetFlashcardStatus,
  onRecordMcq,
  onOpenLesson
}) => {
  const [activeTab, setActiveTab] = useState<RevisionTab>('flashcards');
  const [cardLessonFilter, setCardLessonFilter] = useState<number | 'ALL' | 'REVIEW'>('ALL');
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const [timelineCategory, setTimelineCategory] = useState<'ALL' | TimelineCategory>('ALL');
  const [repracticePicks, setRepracticePicks] = useState<Record<string, number>>({});

  const filteredCards = useMemo(() => {
    if (cardLessonFilter === 'REVIEW') {
      const rev = FLASHCARDS.filter((c) => progress.flashcardStatus[c.id] !== 'mastered');
      return rev.length > 0 ? rev : FLASHCARDS;
    }
    if (cardLessonFilter === 'ALL') return FLASHCARDS;
    return FLASHCARDS.filter((c) => c.lessonId === cardLessonFilter);
  }, [cardLessonFilter, progress.flashcardStatus]);

  const safeIndex = Math.min(cardIndex, Math.max(filteredCards.length - 1, 0));
  const currentCard = filteredCards[safeIndex];

  const filteredTimeline = useMemo(() => {
    const list =
      timelineCategory === 'ALL'
        ? TIMELINE_ITEMS
        : TIMELINE_ITEMS.filter((t) => t.category === timelineCategory);
    return [...list].sort((a, b) => a.yearSort - b.yearSort);
  }, [timelineCategory]);

  const wrongMcqs = useMemo(
    () => MCQS.filter((m) => wrongQueueIds.includes(m.id)),
    [wrongQueueIds]
  );

  const bookmarkedMcqs = useMemo(
    () => MCQS.filter((m) => progress.bookmarkedMcqs.includes(m.id)),
    [progress.bookmarkedMcqs]
  );

  const bookmarkedSubj = useMemo(
    () => SUBJECTIVE_QUESTIONS.filter((s) => progress.bookmarkedSubjective.includes(s.id)),
    [progress.bookmarkedSubjective]
  );

  const discrepancyItems = useMemo(
    () => MCQS.filter((m) => !!m.discrepancyNote),
    []
  );

  return (
    <div className="space-y-6">
      {/* Navigation Tabs */}
      <section className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Quick Revision & Memory Hub (Lessons 1–18)
          </h1>
          <p className="text-sm text-slate-600">
            Active-recall flashcards, historical dates/laws directory, missed-question recovery queue, and verified past-paper error corrections.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'flashcards', label: 'Flashcards', Icon: Layers },
              { id: 'timeline', label: 'Dates, Books & Laws', Icon: Clock },
              {
                id: 'review_bank',
                label: `Missed & Bookmarked (${wrongMcqs.length + bookmarkedMcqs.length + bookmarkedSubj.length})`,
                Icon: AlertCircle
              },
              { id: 'cheatsheet', label: 'Cheat Sheets & Trap Fixer', Icon: BookOpen }
            ] as const
          ).map((t) => {
            const Icon = t.Icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-xs font-semibold border transition-colors min-h-[40px] ${
                  activeTab === t.id
                    ? 'bg-indigo-700 text-white border-indigo-700'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: FLASHCARDS */}
      {activeTab === 'flashcards' && (
        <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setCardLessonFilter('ALL');
                  setCardIndex(0);
                  setIsFlipped(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border min-h-[36px] ${
                  cardLessonFilter === 'ALL'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                All ({FLASHCARDS.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setCardLessonFilter('REVIEW');
                  setCardIndex(0);
                  setIsFlipped(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border min-h-[36px] ${
                  cardLessonFilter === 'REVIEW'
                    ? 'bg-amber-700 text-white border-amber-700'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                Unmastered Only
              </button>
              <select
                value={typeof cardLessonFilter === 'number' ? cardLessonFilter : ''}
                onChange={(e) => {
                  const val = e.target.value;
                  setCardLessonFilter(val ? Number(val) : 'ALL');
                  setCardIndex(0);
                  setIsFlipped(false);
                }}
                className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-800 min-h-[36px]"
              >
                <option value="">Filter by Lesson...</option>
                {LESSONS.map((l) => (
                  <option key={l.id} value={l.id}>
                    Lesson {l.id}: {l.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="font-mono-nums text-xs font-semibold text-slate-600">
              Card {safeIndex + 1} of {filteredCards.length}
            </div>
          </div>

          {currentCard && (
            <div className="max-w-2xl mx-auto space-y-4">
              <button
                type="button"
                onClick={() => setIsFlipped((f) => !f)}
                className="w-full text-left border-2 border-slate-200 hover:border-indigo-300 rounded-2xl p-6 sm:p-8 min-h-[220px] flex flex-col justify-between bg-slate-50/70 transition-colors"
              >
                <div className="flex items-center justify-between text-xs font-mono-nums text-slate-500">
                  <span>
                    Lesson {currentCard.lessonId} ({currentCard.handoutPage}) ·{' '}
                    {currentCard.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-indigo-700 font-semibold">
                    <RotateCw className="w-3.5 h-3.5" />
                    {isFlipped ? 'Showing Answer' : 'Tap to Reveal'}
                  </span>
                </div>

                <div className="py-4 text-base sm:text-lg font-bold text-slate-900 whitespace-pre-line leading-relaxed">
                  {isFlipped ? currentCard.back : currentCard.front}
                </div>

                <div className="text-xs text-slate-500 flex items-center justify-between">
                  <span>
                    {isFlipped && currentCard.memoryHook
                      ? `Memory Hook: ${currentCard.memoryHook}`
                      : 'Active Recall — answer mentally before flipping'}
                  </span>
                  {progress.flashcardStatus[currentCard.id] && (
                    <span className="font-semibold text-emerald-700 capitalize">
                      {progress.flashcardStatus[currentCard.id]}
                    </span>
                  )}
                </div>
              </button>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCardIndex((i) => (i > 0 ? i - 1 : filteredCards.length - 1));
                      setIsFlipped(false);
                    }}
                    className="px-4 py-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 min-h-[42px]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCardIndex((i) => (i + 1) % filteredCards.length);
                      setIsFlipped(false);
                    }}
                    className="px-4 py-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 min-h-[42px]"
                  >
                    Next
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSetFlashcardStatus(currentCard.id, 'review');
                      setCardIndex((i) => (i + 1) % filteredCards.length);
                      setIsFlipped(false);
                    }}
                    className="px-4 py-2.5 rounded-lg bg-amber-50 border border-amber-300 text-xs font-semibold text-amber-900 hover:bg-amber-100 min-h-[42px]"
                  >
                    Needs Review
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSetFlashcardStatus(currentCard.id, 'mastered');
                      setCardIndex((i) => (i + 1) % filteredCards.length);
                      setIsFlipped(false);
                    }}
                    className="px-4 py-2.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 min-h-[42px]"
                  >
                    Got It (Mastered)
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* TAB 2: TIMELINE & REFERENCE DIRECTORY */}
      {activeTab === 'timeline' && (
        <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
            {(
              [
                'ALL',
                'Invention & Printing',
                'Newspaper & Book',
                'Telecom & Broadcast',
                'Press Law & Ethics',
                'Theory & Model'
              ] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setTimelineCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border min-h-[36px] ${
                  timelineCategory === cat
                    ? 'bg-indigo-700 text-white border-indigo-700'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat === 'ALL' ? 'All Dates (2400 BC – 2005)' : cat}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {filteredTimeline.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl border border-slate-200 hover:border-slate-300 flex flex-col sm:flex-row sm:items-start gap-3"
              >
                <div className="sm:w-36 shrink-0">
                  <div className="font-mono-nums text-xs font-bold text-indigo-700">
                    {item.dateLabel}
                  </div>
                  <div className="text-[11px] text-slate-500">{item.category}</div>
                </div>
                <div className="flex-1 space-y-1">
                  <div className="text-sm font-bold text-slate-900">{item.title}</div>
                  <p className="text-xs sm:text-sm text-slate-700">{item.detail}</p>
                  <div className="text-xs text-slate-500 flex flex-wrap gap-x-3">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(item.lessonId)}
                      className="font-mono-nums font-semibold text-indigo-700 hover:underline"
                    >
                      Lesson {item.lessonId} ({item.handoutPage})
                    </button>
                    {item.keyPersonOrBook && (
                      <span>Key Ref: {item.keyPersonOrBook}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: MISSED & BOOKMARKED REVIEW BANK */}
      {activeTab === 'review_bank' && (
        <section className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-700" />
              Incorrect MCQ Recovery Queue ({wrongMcqs.length})
            </h2>
            {wrongMcqs.length === 0 ? (
              <p className="text-sm text-slate-600">
                You currently have zero missed MCQs waiting for review.
              </p>
            ) : (
              <div className="space-y-3">
                {wrongMcqs.map((m) => {
                  const picked = repracticePicks[m.id];
                  return (
                    <div key={m.id} className="p-4 rounded-xl border border-rose-200 bg-rose-50/30 space-y-2.5">
                      <div className="text-xs font-mono-nums text-slate-600">
                        Lesson {m.lessonId} ({m.handoutPage}) · {m.topic}
                      </div>
                      <div className="text-sm font-bold text-slate-900">{m.question}</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {m.options.map((opt, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setRepracticePicks((prev) => ({ ...prev, [m.id]: idx }));
                              onRecordMcq(m.id, idx === m.correctIndex);
                            }}
                            className={`text-left px-3 py-2 rounded-lg border text-xs min-h-[38px] ${
                              picked !== undefined && idx === m.correctIndex
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold'
                                : picked === idx
                                  ? 'bg-rose-100 border-rose-400 text-rose-900'
                                  : 'bg-white border-slate-200 text-slate-800'
                            }`}
                          >
                            {String.fromCharCode(65 + idx)}. {opt}
                          </button>
                        ))}
                      </div>
                      {picked !== undefined && (
                        <div className="text-xs text-slate-700">{m.explanation}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <BookmarkCheck className="w-4 h-4 text-indigo-700" />
              Bookmarked Questions ({bookmarkedMcqs.length + bookmarkedSubj.length})
            </h2>
            {bookmarkedMcqs.length === 0 && bookmarkedSubj.length === 0 ? (
              <p className="text-sm text-slate-600">
                Tap the bookmark icon on any question in "Expected Questions" to save it here for rapid pre-exam review.
              </p>
            ) : (
              <div className="space-y-2.5">
                {bookmarkedSubj.map((s) => (
                  <div key={s.id} className="p-3.5 rounded-lg border border-slate-200 space-y-1">
                    <div className="text-xs font-mono-nums text-indigo-700 font-semibold">
                      Lesson {s.lessonId} ({s.handoutPage}) · {s.marks}-Mark {s.type}
                    </div>
                    <div className="text-sm font-bold text-slate-900">{s.question}</div>
                    <p className="text-xs text-slate-700">{s.modelAnswer[0]}</p>
                  </div>
                ))}
                {bookmarkedMcqs.map((m) => (
                  <div key={m.id} className="p-3.5 rounded-lg border border-slate-200 space-y-1">
                    <div className="text-xs font-mono-nums text-indigo-700 font-semibold">
                      Lesson {m.lessonId} ({m.handoutPage}) · MCQ
                    </div>
                    <div className="text-sm font-bold text-slate-900">{m.question}</div>
                    <p className="text-xs text-emerald-800 font-semibold">
                      Answer: {m.options[m.correctIndex]}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB 4: CHEAT SHEETS & PAST-PAPER TRAP FIXER */}
      {activeTab === 'cheatsheet' && (
        <section className="space-y-6">
          {/* Verified Past-Paper Discrepancy Corrections */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-700" />
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Past-Paper Trap Fixer (Student File Errors vs. Official Handouts)
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              Several widely shared student past-paper PDFs contain wrong highlighted answers. Study these verified corrections carefully so you don’t lose easy marks:
            </p>
            <div className="space-y-2.5">
              {discrepancyItems.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-lg border border-amber-200 bg-amber-50/40 space-y-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-nums">
                    <span className="font-bold text-indigo-700">
                      Lesson {item.lessonId} ({item.handoutPage}) · {item.topic}
                    </span>
                    <span className="font-bold text-emerald-800">
                      Handout Answer: {item.options[item.correctIndex]}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-slate-900">{item.question}</div>
                  <div className="text-xs text-amber-950">{item.discrepancyNote}</div>
                </div>
              ))}
            </div>
          </div>

          {/* All 18 Lessons Rapid Cheat Sheet */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              All 18 Midterm Lessons — Rapid Revision Cheat Sheet
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {LESSONS.map((l) => (
                <div
                  key={l.id}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/40 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(l.id)}
                      className="text-sm font-bold text-indigo-900 hover:underline text-left"
                    >
                      L{l.id}: {l.title}
                    </button>
                    <span className="font-mono-nums text-[11px] text-slate-500 shrink-0">
                      {l.handoutPages}
                    </span>
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {l.quickRevision.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
