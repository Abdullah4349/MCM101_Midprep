import React, { useState, useMemo } from 'react';
import {
  MessageSquareText,
  Calendar,
  Clock,
  Eye,
  EyeOff,
  AlertTriangle,
  BookOpen,
  UserCheck,
  Search,
  Repeat
} from 'lucide-react';
import { COMPILED_UNIQUE_REVIEWS, REVIEW_SHIFT_LOGS } from '../data/compiledReviews';
import { ReviewDateKey, DeduplicatedReviewQuestion } from '../types';

interface CompiledReviewsViewProps {
  onOpenLesson: (lessonId: number) => void;
}

type DateFilter = 'ALL' | ReviewDateKey;
type FrequencyFilter = 'ALL' | 'repeated' | 'single';
type TypeFilter = 'ALL' | DeduplicatedReviewQuestion['questionType'];

export const CompiledReviewsView: React.FC<CompiledReviewsViewProps> = ({
  onOpenLesson
}) => {
  const [activeSubView, setActiveSubView] = useState<'unique_qa' | 'shift_notes'>('unique_qa');
  const [dateFilter, setDateFilter] = useState<DateFilter>('ALL');
  const [freqFilter, setFreqFilter] = useState<FrequencyFilter>('ALL');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('ALL');
  const [showAllAnswers, setShowAllAnswers] = useState(true);
  const [toggledItems, setToggledItems] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COMPILED_UNIQUE_REVIEWS.filter((item) => {
      if (dateFilter !== 'ALL' && !item.dateKeys.includes(dateFilter)) return false;
      if (freqFilter === 'repeated' && item.reportCount < 2) return false;
      if (freqFilter === 'single' && item.reportCount !== 1) return false;
      if (typeFilter !== 'ALL' && item.questionType !== typeFilter) return false;
      if (
        q &&
        !item.canonicalQuestion.toLowerCase().includes(q) &&
        !item.reportedVariants.some((v) => v.toLowerCase().includes(q)) &&
        !item.verifiedAnswer.some((a) => a.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [dateFilter, freqFilter, typeFilter, searchQuery]);

  const filteredShiftLogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return REVIEW_SHIFT_LOGS.filter((log) => {
      if (dateFilter !== 'ALL' && log.dateKey !== dateFilter) return false;
      if (
        q &&
        !log.sharedBy.toLowerCase().includes(q) &&
        !log.mcqNote.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [dateFilter, searchQuery]);

  const isAnswerVisible = (id: string) => {
    if (toggledItems[id] !== undefined) return toggledItems[id];
    return showAllAnswers;
  };

  const toggleItemAnswer = (id: string) => {
    setToggledItems((prev) => ({
      ...prev,
      [id]: !(prev[id] !== undefined ? prev[id] : showAllAnswers)
    }));
  };

  const handleGlobalToggle = () => {
    setShowAllAnswers((prev) => !prev);
    setToggledItems({});
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
              <MessageSquareText className="w-4 h-4" />
              Deduplicated Fall 2026 User Reviews (Dec 7–12, 2026)
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Compiled User Reviews with Answers (Zero Repeats)
            </h1>
            <p className="text-sm text-slate-600 max-w-3xl">
              All {REVIEW_SHIFT_LOGS.length} student review submissions merged into{' '}
              <strong>{COMPILED_UNIQUE_REVIEWS.length} unique, non-repeating questions & topics</strong>. Repeated questions across shifts are combined into a single verified entry showing report frequency and wording variants.
            </p>
          </div>

          {activeSubView === 'unique_qa' && (
            <button
              type="button"
              onClick={handleGlobalToggle}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 shrink-0 min-h-[42px]"
            >
              {showAllAnswers ? (
                <>
                  <EyeOff className="w-4 h-4 text-slate-600" />
                  Hide All Answers (Self-Test)
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 text-indigo-700" />
                  Show All Answers
                </>
              )}
            </button>
          )}
        </div>

        {/* Sub-view & Filters */}
        <div className="space-y-3 pt-2 border-t border-slate-200">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setActiveSubView('unique_qa')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold border min-h-[38px] ${
                  activeSubView === 'unique_qa'
                    ? 'bg-indigo-700 text-white border-indigo-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                Unique Questions & Answers ({filteredQuestions.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveSubView('shift_notes')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold border min-h-[38px] ${
                  activeSubView === 'shift_notes'
                    ? 'bg-indigo-700 text-white border-indigo-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                Shift Difficulty & MCQ Notes ({filteredShiftLogs.length})
              </button>
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search review topic or keyword..."
                className="w-full pl-8 pr-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 min-h-[38px]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Date Filter */}
            <div className="flex flex-wrap items-center gap-1">
              {(['ALL', 'Dec 12', 'Dec 11', 'Dec 10', 'Dec 9', 'Dec 8', 'Dec 7'] as const).map(
                (d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDateFilter(d)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-mono-nums font-semibold border min-h-[34px] ${
                      dateFilter === d
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {d === 'ALL' ? 'All Dates' : d}
                  </button>
                )
              )}
            </div>

            {activeSubView === 'unique_qa' && (
              <>
                <span className="text-slate-300 hidden sm:inline">|</span>
                {/* Frequency Filter */}
                <div className="flex flex-wrap items-center gap-1">
                  {(
                    [
                      { id: 'ALL', label: 'All Frequency' },
                      { id: 'repeated', label: 'Repeated (2×–4×)' },
                      { id: 'single', label: '1× Report' }
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFreqFilter(f.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border min-h-[34px] ${
                        freqFilter === f.id
                          ? 'bg-amber-700 text-white border-amber-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <span className="text-slate-300 hidden sm:inline">|</span>
                {/* Format Filter */}
                <div className="flex flex-wrap items-center gap-1">
                  {(
                    [
                      { id: 'ALL', label: 'All Types' },
                      { id: 'Short Q (3m)', label: 'Short (3m)' },
                      { id: 'Long Q (5m)', label: 'Long (5m)' },
                      { id: 'MCQ Topics Recap', label: 'MCQ Recap' }
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTypeFilter(t.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border min-h-[34px] ${
                        typeFilter === t.id
                          ? 'bg-indigo-700 text-white border-indigo-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* UNIQUE DEDUPLICATED QUESTIONS + ANSWERS */}
      {activeSubView === 'unique_qa' && (
        <section className="space-y-3.5">
          {filteredQuestions.map((item, idx) => {
            const open = isAnswerVisible(item.id);
            return (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="font-mono-nums font-bold text-slate-900">
                      #{idx + 1}
                    </span>
                    <span className="text-slate-300">·</span>
                    <span
                      className={`font-semibold inline-flex items-center gap-1 ${
                        item.reportCount >= 2 ? 'text-rose-700' : 'text-slate-600'
                      }`}
                    >
                      <Repeat className="w-3.5 h-3.5" />
                      Reported {item.reportCount}×
                    </span>
                    <span className="text-slate-300">·</span>
                    <span className="font-semibold text-amber-800">{item.questionType}</span>
                    <span className="text-slate-300">·</span>
                    <button
                      type="button"
                      onClick={() => onOpenLesson(item.lessonId)}
                      className="inline-flex items-center gap-1 font-mono-nums font-semibold text-indigo-700 hover:underline"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Lesson {item.lessonId} ({item.handoutPage})
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleItemAnswer(item.id)}
                    className="text-xs font-semibold text-indigo-700 hover:text-indigo-900 py-1"
                  >
                    {open ? 'Hide Answer' : 'Show Answer'}
                  </button>
                </div>

                <h2 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                  {item.canonicalQuestion}
                </h2>

                <div className="text-xs text-slate-500">
                  <strong>Reported in:</strong> {item.reportedByDates.join(' · ')}
                </div>

                {item.reportedVariants.length > 1 && (
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-700 space-y-1">
                    <div className="font-semibold text-slate-800">
                      Combined Student Phrasings (Merged to Prevent Repeats):
                    </div>
                    {item.reportedVariants.map((variant, vIdx) => (
                      <div key={vIdx}>· {variant}</div>
                    ))}
                  </div>
                )}

                {item.clarificationNote && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5 flex items-start gap-2 text-xs text-amber-950">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>{item.clarificationNote}</span>
                  </div>
                )}

                {open && (
                  <div className="bg-emerald-50/40 border border-emerald-200 rounded-lg p-3.5 space-y-1.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                      Verified Handout Answer
                    </div>
                    {item.verifiedAnswer.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                )}
              </article>
            );
          })}

          {filteredQuestions.length === 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-600">
              No unique review questions match the selected filters.
            </div>
          )}
        </section>
      )}

      {/* SHIFT LOGS (METADATA ONLY, NO REPEATED QUESTIONS) */}
      {activeSubView === 'shift_notes' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredShiftLogs.map((log) => (
            <article
              key={log.id}
              className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-slate-100 pb-2">
                <span className="inline-flex items-center gap-1.5 font-bold text-slate-900">
                  <UserCheck className="w-4 h-4 text-indigo-700" />
                  {log.sharedBy}
                </span>
                <div className="flex items-center gap-2 font-mono-nums text-slate-600">
                  <span className="inline-flex items-center gap-1 text-indigo-700 font-semibold">
                    <Calendar className="w-3.5 h-3.5" />
                    {log.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {log.time}
                  </span>
                </div>
              </div>
              <div className="text-xs text-slate-700">
                <strong>Overall Difficulty:</strong> {log.difficultyNote}
              </div>
              <div className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                <strong>MCQ & Paper Feedback:</strong> {log.mcqNote}
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
};
