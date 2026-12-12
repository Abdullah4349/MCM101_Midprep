import React from 'react';
import {
  Flame,
  Play,
  BookOpen,
  Target,
  CheckCircle2,
  Circle,
  AlertCircle,
  Clock,
  Award,
  Layers,
  ChevronRight,
  MessageSquareText
} from 'lucide-react';
import { StudyProgress, MockExamMode, StudyPlanTrack } from '../types';
import { WeakTopicSummary } from '../hooks/useStudyProgress';
import { LESSONS } from '../data/lessons';
import { FLASHCARDS } from '../data/flashcards';
import { STUDY_PLANS } from '../data/studyPlans';

interface DashboardViewProps {
  progress: StudyProgress;
  analytics: {
    totalAttempts: number;
    totalCorrect: number;
    overallAccuracy: number | null;
    wrongQueueIds: string[];
    weakTopics: WeakTopicSummary[];
    masteredCards: number;
    practicedSubjCount: number;
    expectedCoveragePct: number;
  };
  onLaunchMock: (mode: MockExamMode, lessonFilter?: number[]) => void;
  onOpenExpected: () => void;
  onOpenReviews: () => void;
  onOpenLesson: (lessonId: number) => void;
  onOpenRevision: () => void;
  onSelectTrack: (track: StudyPlanTrack) => void;
  onTogglePlanDay: (dayId: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  progress,
  analytics,
  onLaunchMock,
  onOpenExpected,
  onOpenReviews,
  onOpenLesson,
  onOpenRevision,
  onSelectTrack,
  onTogglePlanDay
}) => {
  const activePlan = STUDY_PLANS[progress.studyPlanTrack];

  return (
    <div className="space-y-6">
      {/* Hero Command Card + Official VU Midterm Blueprint */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-indigo-800">
              <span className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-600" />
                Fall 2026 Midterm Scope: Lessons 1–18
              </span>
              <span className="text-slate-300">/</span>
              <span className="text-slate-600 font-mono-nums">Handout pp. 3–59</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              MCM101 Midterm Master
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Focused preparation strictly for Virtual University’s Lessons 1–18 midterm exam—combining verified handout notes, Dec 7–12 Fall 2026 reported questions, past-paper error corrections, and an authentic 38-mark exam simulator.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onLaunchMock('vu_official')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-semibold transition-colors min-h-[44px]"
              >
                <Play className="w-4 h-4" />
                Start Official 38-Mark Mock (60 Min)
              </button>
              <button
                type="button"
                onClick={onOpenExpected}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 text-sm font-semibold transition-colors min-h-[44px]"
              >
                <Target className="w-4 h-4 text-amber-700" />
                Most Expected Fall 2026 Questions
              </button>
              <button
                type="button"
                onClick={onOpenReviews}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-900 border border-slate-300 text-sm font-semibold transition-colors min-h-[44px]"
              >
                <MessageSquareText className="w-4 h-4 text-indigo-700" />
                Compiled User Reviews + Answers
              </button>
            </div>
          </div>

          {/* Exact VU Midterm Exam Blueprint */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                VU Midterm Paper Pattern
              </span>
              <span className="font-mono-nums text-xs font-bold text-indigo-700">
                38 Marks · 60 Min
              </span>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-semibold text-slate-900">Section A: Objective</div>
                  <div className="text-slate-600 text-xs">
                    27 MCQs presented — best 22 graded
                  </div>
                </div>
                <span className="font-mono-nums font-bold text-slate-900 shrink-0">
                  22 Marks
                </span>
              </div>

              <div className="border-t border-slate-200 pt-2.5 flex items-start justify-between gap-2">
                <div>
                  <div className="font-semibold text-slate-900">Section B: Short Questions</div>
                  <div className="text-slate-600 text-xs">
                    3 questions (3 marks each) — attempt max 2
                  </div>
                </div>
                <span className="font-mono-nums font-bold text-slate-900 shrink-0">
                  06 Marks
                </span>
              </div>

              <div className="border-t border-slate-200 pt-2.5 flex items-start justify-between gap-2">
                <div>
                  <div className="font-semibold text-slate-900">Section B: Long Questions</div>
                  <div className="text-slate-600 text-xs">
                    3 questions (5 marks each) — attempt max 2
                  </div>
                </div>
                <span className="font-mono-nums font-bold text-slate-900 shrink-0">
                  10 Marks
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Metric Readiness Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Syllabus Coverage</span>
            <BookOpen className="w-4 h-4 text-indigo-700" />
          </div>
          <div className="font-mono-nums text-2xl font-bold text-slate-900">
            {progress.completedLessons.length} / {LESSONS.length}
          </div>
          <div className="text-xs text-slate-600">Lessons 1–18 completed</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>MCQ Accuracy</span>
            <Award className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="font-mono-nums text-2xl font-bold text-slate-900">
            {analytics.overallAccuracy !== null ? `${analytics.overallAccuracy}%` : '—'}
          </div>
          <div className="text-xs text-slate-600">
            {analytics.totalAttempts > 0
              ? `${analytics.totalCorrect}/${analytics.totalAttempts} verified answers`
              : 'Attempt an MCQ drill'}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Wrong Queue</span>
            <AlertCircle className="w-4 h-4 text-rose-700" />
          </div>
          <div className="font-mono-nums text-2xl font-bold text-slate-900">
            {analytics.wrongQueueIds.length}
          </div>
          <button
            type="button"
            onClick={onOpenRevision}
            className="text-xs font-semibold text-indigo-700 hover:text-indigo-900 text-left"
          >
            {analytics.wrongQueueIds.length > 0 ? 'Review missed MCQs →' : 'Zero missed MCQs'}
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Flashcard Mastery</span>
            <Layers className="w-4 h-4 text-amber-700" />
          </div>
          <div className="font-mono-nums text-2xl font-bold text-slate-900">
            {analytics.masteredCards} / {FLASHCARDS.length}
          </div>
          <button
            type="button"
            onClick={onOpenRevision}
            className="text-xs font-semibold text-indigo-700 hover:text-indigo-900 text-left"
          >
            Open Flashcards →
          </button>
        </div>
      </section>

      {/* Main Workspace Grid: Weak Topics Recommender + Quick Practice Launchers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weak Topics & Smart Recommender */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Smart Weak-Topic Radar
              </h2>
              <p className="text-xs text-slate-600">
                Automatically prioritizes missed concepts and unstudied Fall 2026 hotspots inside Lessons 1–18.
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            {analytics.weakTopics.length === 0 ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-900">
                Great coverage across Lessons 1–18! Run a timed 38-mark Official VU Mock Exam to test endurance.
              </div>
            ) : (
              analytics.weakTopics.map((wt) => (
                <div
                  key={wt.lessonId}
                  className="p-3.5 rounded-lg border border-slate-200 hover:border-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <div className="text-xs font-mono-nums font-semibold text-indigo-700">
                      Lesson {wt.lessonId}
                      {wt.accuracy !== null ? ` · ${wt.accuracy}% accuracy` : ''}
                    </div>
                    <div className="text-sm font-semibold text-slate-900">
                      {wt.lessonTitle}
                    </div>
                    <div className="text-xs text-slate-600">{wt.reason}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(wt.lessonId)}
                      className="px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 min-h-[38px]"
                    >
                      Read Notes
                    </button>
                    <button
                      type="button"
                      onClick={() => onLaunchMock('custom', [wt.lessonId])}
                      className="px-3 py-2 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-xs font-semibold text-indigo-800 min-h-[38px]"
                    >
                      Drill Lesson
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Quick Practice Launchers & Recent Mock History */}
        <section className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Focused Exam Drills
            </h2>
            <div className="grid grid-cols-1 gap-2.5">
              <button
                type="button"
                onClick={() => onLaunchMock('fall_2026')}
                className="w-full text-left p-3.5 rounded-lg border border-slate-200 hover:border-amber-400 hover:bg-amber-50/40 transition-colors flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    Fall 2026 Reported Questions Simulator
                  </div>
                  <div className="text-xs text-slate-600">
                    Dec 7–12 reported topics · 27 MCQs + Short/Long mix
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onLaunchMock('past_paper')}
                className="w-full text-left p-3.5 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 transition-colors flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    Exact Past Papers & Error Trap Fixer
                  </div>
                  <div className="text-xs text-slate-600">
                    vubuddy & Rana Abubakar Khan verified against handouts
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onLaunchMock('mcq_drill')}
                className="w-full text-left p-3.5 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 transition-colors flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    Conceptual & Tricky 27-MCQ Sprint
                  </div>
                  <div className="text-xs text-slate-600">
                    Best 22 grading · Entropy, Checkerboard, Civil War, RTI
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            </div>
          </div>

          {progress.mockHistory.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">Recent Mock Attempts</h3>
                <Clock className="w-4 h-4 text-slate-400" />
              </div>
              <div className="space-y-2">
                {progress.mockHistory.slice(0, 3).map((res) => (
                  <div
                    key={res.id}
                    className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-semibold text-slate-900">{res.title}</div>
                      <div className="text-slate-500 font-mono-nums">
                        {new Date(res.dateIso).toLocaleDateString()} ·{' '}
                        {Math.round(res.durationUsedSeconds / 60)}m used
                      </div>
                    </div>
                    <div className="text-right font-mono-nums">
                      <div className="font-bold text-indigo-700 text-sm">
                        {res.totalScore}/{res.totalMax}
                      </div>
                      <div className="text-slate-500">{res.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Personalized Study Plan Tracker */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Personalized Study Plan (Lessons 1–18)
            </h2>
            <p className="text-xs text-slate-600">{activePlan.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'cram_3day', label: '3-Day Cram' },
                { id: 'standard_7day', label: '7-Day Plan' },
                { id: 'deep_14day', label: '14-Day Deep' }
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTrack(t.id)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors min-h-[38px] ${
                  progress.studyPlanTrack === t.id
                    ? 'bg-indigo-700 text-white border-indigo-700'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {activePlan.days.map((day) => {
            const done = progress.completedPlanDays.includes(day.id);
            return (
              <div
                key={day.id}
                className={`p-4 rounded-xl border transition-colors flex flex-col justify-between gap-3 ${
                  done
                    ? 'bg-emerald-50/50 border-emerald-200'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-nums text-xs font-bold text-indigo-700">
                      {day.dayLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onTogglePlanDay(day.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-indigo-700 py-1"
                    >
                      {done ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                          <span className="text-emerald-800">Done</span>
                        </>
                      ) : (
                        <>
                          <Circle className="w-4 h-4 text-slate-400" />
                          <span>Mark Done</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="text-sm font-bold text-slate-900">{day.title}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{day.focusSummary}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-500 font-medium truncate">
                    {day.practiceTarget}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenLesson(day.lessonIds[0])}
                    className="font-semibold text-indigo-700 hover:text-indigo-900 shrink-0"
                  >
                    Open L{day.lessonIds[0]}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
