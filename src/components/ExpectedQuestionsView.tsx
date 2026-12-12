import React, { useState, useMemo } from 'react';
import {
  Flame,
  AlertTriangle,
  CheckCircle2,
  Bookmark,
  BookmarkCheck,
  ChevronDown,
  ChevronUp,
  Info,
  History,
  Sparkles,
  FileCheck2
} from 'lucide-react';
import { MCQS } from '../data/mcqs';
import { SUBJECTIVE_QUESTIONS } from '../data/subjective';
import { LESSONS } from '../data/lessons';
import { PriorityLevel, QuestionOrigin, StudyProgress } from '../types';

interface ExpectedQuestionsViewProps {
  progress: StudyProgress;
  initialFilterText?: string;
  onRecordMcq: (mcqId: string, isCorrect: boolean) => void;
  onToggleBookmarkMcq: (mcqId: string) => void;
  onToggleBookmarkSubj: (subId: string) => void;
  onRecordSubjPractice: (subId: string, score: number, maxMarks: number) => void;
  onOpenLesson: (lessonId: number) => void;
}

const ORIGIN_META: Record<
  QuestionOrigin,
  { label: string; toneClass: string; Icon: React.FC<{ className?: string }> }
> = {
  fall_2026_reported: {
    label: 'Actual Fall 2026 Review (Dec 7–12)',
    toneClass: 'text-amber-800',
    Icon: Flame
  },
  past_paper_repeated: {
    label: 'Repeated Past Paper',
    toneClass: 'text-indigo-800',
    Icon: History
  },
  past_paper_exact: {
    label: 'Exact Past Paper Question',
    toneClass: 'text-slate-700',
    Icon: FileCheck2
  },
  predicted_handout: {
    label: 'Predicted Handout Variation (Exam-Style)',
    toneClass: 'text-emerald-800',
    Icon: Sparkles
  }
};

export const ExpectedQuestionsView: React.FC<ExpectedQuestionsViewProps> = ({
  progress,
  initialFilterText = '',
  onRecordMcq,
  onToggleBookmarkMcq,
  onToggleBookmarkSubj,
  onRecordSubjPractice,
  onOpenLesson
}) => {
  const [priorityFilter, setPriorityFilter] = useState<'ALL' | PriorityLevel>('ALL');
  const [originFilter, setOriginFilter] = useState<'ALL' | 'actual' | 'predicted'>('ALL');
  const [formatFilter, setFormatFilter] = useState<'ALL' | 'mcq' | 'short' | 'long'>('ALL');
  const [lessonFilter, setLessonFilter] = useState<number | 'ALL'>('ALL');
  const [searchText, setSearchText] = useState(initialFilterText);

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [expandedSubj, setExpandedSubj] = useState<Record<string, boolean>>({});
  const [checkedRubrics, setCheckedRubrics] = useState<Record<string, number[]>>({});

  const priorityRank: Record<PriorityLevel, number> = {
    'Very High': 0,
    High: 1,
    Medium: 2
  };

  const originRank: Record<QuestionOrigin, number> = {
    fall_2026_reported: 0,
    past_paper_repeated: 1,
    past_paper_exact: 2,
    predicted_handout: 3
  };

  const filteredSubjective = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return SUBJECTIVE_QUESTIONS.filter((item) => {
      if (formatFilter === 'mcq') return false;
      if (formatFilter === 'short' && item.type !== 'short') return false;
      if (formatFilter === 'long' && item.type !== 'long') return false;
      if (priorityFilter !== 'ALL' && item.priority !== priorityFilter) return false;
      if (lessonFilter !== 'ALL' && item.lessonId !== lessonFilter) return false;
      if (originFilter === 'actual' && item.origin === 'predicted_handout') return false;
      if (originFilter === 'predicted' && item.origin !== 'predicted_handout') return false;
      if (
        q &&
        !item.question.toLowerCase().includes(q) &&
        !item.topic.toLowerCase().includes(q) &&
        !item.sourceNote.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (originRank[a.origin] !== originRank[b.origin]) {
        return originRank[a.origin] - originRank[b.origin];
      }
      return priorityRank[a.priority] - priorityRank[b.priority];
    });
  }, [priorityFilter, originFilter, formatFilter, lessonFilter, searchText]);

  const filteredMcqs = useMemo(() => {
    if (formatFilter === 'short' || formatFilter === 'long') return [];
    const q = searchText.trim().toLowerCase();
    return MCQS.filter((item) => {
      if (priorityFilter !== 'ALL' && item.priority !== priorityFilter) return false;
      if (lessonFilter !== 'ALL' && item.lessonId !== lessonFilter) return false;
      if (originFilter === 'actual' && item.origin === 'predicted_handout') return false;
      if (originFilter === 'predicted' && item.origin !== 'predicted_handout') return false;
      if (
        q &&
        !item.question.toLowerCase().includes(q) &&
        !item.topic.toLowerCase().includes(q) &&
        !item.sourceNote.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (originRank[a.origin] !== originRank[b.origin]) {
        return originRank[a.origin] - originRank[b.origin];
      }
      return priorityRank[a.priority] - priorityRank[b.priority];
    });
  }, [priorityFilter, originFilter, formatFilter, lessonFilter, searchText]);

  const handleSelectMcqOption = (mcqId: string, optIdx: number, correctIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [mcqId]: optIdx }));
    onRecordMcq(mcqId, optIdx === correctIdx);
  };

  const toggleRubricPoint = (subId: string, idx: number, totalPoints: number, maxMarks: 3 | 5) => {
    setCheckedRubrics((prev) => {
      const current = prev[subId] ?? [];
      const next = current.includes(idx)
        ? current.filter((i) => i !== idx)
        : [...current, idx];
      const computedScore = Math.round((next.length / Math.max(totalPoints, 1)) * maxMarks);
      onRecordSubjPractice(subId, computedScore, maxMarks);
      return { ...prev, [subId]: next };
    });
  };

  return (
    <div className="space-y-6">
      {/* Header + Honest Prediction Disclaimer */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
              <Flame className="w-4 h-4 text-amber-600" />
              High-Probability Midterm Forecast · Lessons 1–18
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Most Expected Exam Questions
            </h1>
            <p className="text-sm text-slate-600 max-w-3xl">
              Ranked by recency in Fall 2026 student reviews (December 7–12, 2026), cross-paper repetition frequency, and core Official Handout concepts.
            </p>
          </div>
          <div className="font-mono-nums text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 shrink-0">
            Showing <strong className="text-slate-900">{filteredSubjective.length}</strong> Subjective +{' '}
            <strong className="text-slate-900">{filteredMcqs.length}</strong> MCQs
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 flex items-start gap-2.5 text-xs text-slate-700">
          <Info className="w-4 h-4 text-indigo-700 mt-0.5 shrink-0" />
          <p className="leading-relaxed">
            <strong>Source Transparency (No Guarantees Claimed):</strong> Every question is explicitly labeled either as an{' '}
            <strong>Actual Reported / Past Paper Question</strong> (with dates & corrections where student keys differed from Official Handouts) or a{' '}
            <strong>Predicted Handout Variation</strong>. Priorities reflect historical exam frequency—not a guarantee of exact wording.
          </p>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          {/* Format Segmented Control */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Question Type
            </label>
            <div className="flex flex-wrap gap-1">
              {(
                [
                  { id: 'ALL', label: 'All' },
                  { id: 'short', label: '3-Mark Short' },
                  { id: 'long', label: '5-Mark Long' },
                  { id: 'mcq', label: 'MCQs' }
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFormatFilter(opt.id)}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg border min-h-[36px] ${
                    formatFilter === opt.id
                      ? 'bg-indigo-700 text-white border-indigo-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Priority Filter */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Priority Rank
            </label>
            <div className="flex flex-wrap gap-1">
              {(['ALL', 'Very High', 'High', 'Medium'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriorityFilter(p)}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg border min-h-[36px] ${
                    priorityFilter === p
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {p === 'ALL' ? 'All Ranks' : p}
                </button>
              ))}
            </div>
          </div>

          {/* Origin Filter */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Provenance
            </label>
            <div className="flex flex-wrap gap-1">
              {(
                [
                  { id: 'ALL', label: 'All Sources' },
                  { id: 'actual', label: 'Actual Past/2026' },
                  { id: 'predicted', label: 'Predicted Handout' }
                ] as const
              ).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setOriginFilter(o.id)}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg border min-h-[36px] ${
                    originFilter === o.id
                      ? 'bg-amber-700 text-white border-amber-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          {/* Lesson + Text Filter */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Lesson & Keyword
            </label>
            <div className="flex gap-1.5">
              <select
                value={lessonFilter}
                onChange={(e) =>
                  setLessonFilter(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))
                }
                className="w-28 px-2 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-800 min-h-[36px]"
              >
                <option value="ALL">All L1–18</option>
                {LESSONS.map((l) => (
                  <option key={l.id} value={l.id}>
                    L{l.id}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Filter topic..."
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-800 placeholder:text-slate-400 min-h-[36px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Subjective Expected Questions Section */}
      {filteredSubjective.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Expected & Reported Subjective Questions (3-Mark Short & 5-Mark Long)
          </h2>
          <div className="space-y-3">
            {filteredSubjective.map((sq) => {
              const originInfo = ORIGIN_META[sq.origin];
              const OriginIcon = originInfo.Icon;
              const isExpanded = !!expandedSubj[sq.id];
              const isBookmarked = progress.bookmarkedSubjective.includes(sq.id);
              const checked = checkedRubrics[sq.id] ?? [];

              return (
                <article
                  key={sq.id}
                  className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span className={`font-semibold flex items-center gap-1 ${originInfo.toneClass}`}>
                        <OriginIcon className="w-3.5 h-3.5" />
                        {originInfo.label}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span
                        className={`font-bold ${
                          sq.priority === 'Very High'
                            ? 'text-rose-700'
                            : sq.priority === 'High'
                              ? 'text-amber-700'
                              : 'text-slate-600'
                        }`}
                      >
                        {sq.priority} Priority
                      </span>
                      <span className="text-slate-300">·</span>
                      <span className="font-mono-nums font-semibold text-slate-800">
                        {sq.marks} Marks ({sq.type === 'short' ? 'Short' : 'Long'})
                      </span>
                      <span className="text-slate-300">·</span>
                      <button
                        type="button"
                        onClick={() => onOpenLesson(sq.lessonId)}
                        className="font-mono-nums font-semibold text-indigo-700 hover:underline"
                      >
                        Lesson {sq.lessonId} ({sq.handoutPage})
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleBookmarkSubj(sq.id)}
                      aria-label="Bookmark question"
                      className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-indigo-700"
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="w-4 h-4 text-indigo-700" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {sq.question}
                  </h3>

                  <div className="text-xs text-slate-500">
                    Source: {sq.sourceNote}
                    {sq.reportedDates && sq.reportedDates.length > 0
                      ? ` · Reported: ${sq.reportedDates.join(', ')}`
                      : ''}
                  </div>

                  {sq.alternativePhrasings && sq.alternativePhrasings.length > 0 && (
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-700 space-y-1">
                      <div className="font-semibold text-slate-800">
                        Alternative Exam-Style Phrasings:
                      </div>
                      {sq.alternativePhrasings.map((alt, i) => (
                        <div key={i}>· {alt}</div>
                      ))}
                    </div>
                  )}

                  {sq.discrepancyNote && (
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start gap-2 text-xs text-amber-950">
                      <AlertTriangle className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" />
                      <span>{sq.discrepancyNote}</span>
                    </div>
                  )}

                  <div className="pt-1 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedSubj((prev) => ({ ...prev, [sq.id]: !prev[sq.id] }))
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100 text-xs font-semibold text-indigo-900 min-h-[38px]"
                    >
                      {isExpanded ? (
                        <>
                          <ChevronUp className="w-4 h-4" />
                          Hide Model Answer & Rubric
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-4 h-4" />
                          View Exam-Ready Model Answer
                        </>
                      )}
                    </button>

                    {progress.subjectivePracticed[sq.id] && (
                      <span className="text-xs font-mono-nums font-semibold text-emerald-700">
                        Self-Score: {progress.subjectivePracticed[sq.id].lastScore}/{sq.marks}
                      </span>
                    )}
                  </div>

                  {isExpanded && (
                    <div className="border-t border-slate-200 pt-3.5 space-y-3">
                      <div className="space-y-2 text-sm text-slate-800 leading-relaxed">
                        {sq.modelAnswer.map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>

                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-2">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                          Grading Rubric Checklist (Tap points you know to track readiness)
                        </div>
                        <div className="space-y-1.5">
                          {sq.keyGradingPoints.map((pt, idx) => {
                            const isChecked = checked.includes(idx);
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() =>
                                  toggleRubricPoint(
                                    sq.id,
                                    idx,
                                    sq.keyGradingPoints.length,
                                    sq.marks
                                  )
                                }
                                className="w-full text-left flex items-start gap-2 text-xs text-slate-700 hover:text-slate-900 py-1"
                              >
                                <CheckCircle2
                                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                                    isChecked ? 'text-emerald-700' : 'text-slate-300'
                                  }`}
                                />
                                <span className={isChecked ? 'font-medium text-emerald-950' : ''}>
                                  {pt}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Expected & Past Paper MCQs Section */}
      {filteredMcqs.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Expected, Fall 2026 & Verified Past-Paper MCQs
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            {filteredMcqs.map((m) => {
              const originInfo = ORIGIN_META[m.origin];
              const OriginIcon = originInfo.Icon;
              const picked = selectedAnswers[m.id];
              const hasAnswered = picked !== undefined;
              const isBookmarked = progress.bookmarkedMcqs.includes(m.id);

              return (
                <article
                  key={m.id}
                  className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className={`font-semibold flex items-center gap-1 ${originInfo.toneClass}`}>
                          <OriginIcon className="w-3.5 h-3.5" />
                          {originInfo.label}
                        </span>
                        <span className="text-slate-300">·</span>
                        <span
                          className={`font-bold ${
                            m.priority === 'Very High'
                              ? 'text-rose-700'
                              : m.priority === 'High'
                                ? 'text-amber-700'
                                : 'text-slate-600'
                          }`}
                        >
                          {m.priority}
                        </span>
                        <span className="text-slate-300">·</span>
                        <button
                          type="button"
                          onClick={() => onOpenLesson(m.lessonId)}
                          className="font-mono-nums font-semibold text-indigo-700 hover:underline"
                        >
                          L{m.lessonId} ({m.handoutPage})
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleBookmarkMcq(m.id)}
                        aria-label="Bookmark MCQ"
                        className="p-1 text-slate-400 hover:text-indigo-700 shrink-0"
                      >
                        {isBookmarked ? (
                          <BookmarkCheck className="w-4 h-4 text-indigo-700" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      {m.question}
                    </h3>

                    <div className="space-y-1.5">
                      {m.options.map((opt, idx) => {
                        const isPicked = picked === idx;
                        const isCorrect = idx === m.correctIndex;
                        let btnStyle =
                          'bg-slate-50 border-slate-200 text-slate-800 hover:border-indigo-300';
                        if (hasAnswered) {
                          if (isCorrect) {
                            btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                          } else if (isPicked) {
                            btnStyle = 'bg-rose-50 border-rose-400 text-rose-900';
                          } else {
                            btnStyle = 'bg-white border-slate-200 text-slate-500';
                          }
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleSelectMcqOption(m.id, idx, m.correctIndex)}
                            className={`w-full text-left px-3 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors flex items-start gap-2 min-h-[42px] ${btnStyle}`}
                          >
                            <span className="font-mono-nums font-bold shrink-0">
                              {String.fromCharCode(65 + idx)}.
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2 pt-1">
                    {hasAnswered && (
                      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                        <span
                          className={`font-bold mr-1 ${
                            picked === m.correctIndex ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {picked === m.correctIndex ? 'Correct:' : 'Incorrect:'}
                        </span>
                        {m.explanation}
                      </div>
                    )}

                    {m.discrepancyNote && (
                      <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-2 text-xs text-amber-950">
                        <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <span>
                          <strong>Past-Paper File Correction:</strong> {m.discrepancyNote}
                        </span>
                      </div>
                    )}

                    <div className="text-[11px] text-slate-500">Source: {m.sourceNote}</div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {filteredSubjective.length === 0 && filteredMcqs.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-600">
          No questions match the selected filters inside Lessons 1–18. Try clearing the keyword or selecting "All Ranks".
        </div>
      )}
    </div>
  );
};
