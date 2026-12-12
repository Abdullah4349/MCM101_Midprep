import React, { useState, useMemo } from 'react';
import { Search, X, BookOpen, HelpCircle, FileText, Clock } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { MCQS } from '../data/mcqs';
import { SUBJECTIVE_QUESTIONS } from '../data/subjective';
import { TIMELINE_ITEMS } from '../data/timeline';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToLesson: (lessonId: number) => void;
  onJumpToExpected: (query: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onJumpToLesson,
  onJumpToExpected
}) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;

    const lessons = LESSONS.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.easySummary.toLowerCase().includes(q) ||
        l.definitions.some(
          (d) => d.term.toLowerCase().includes(q) || d.definition.toLowerCase().includes(q)
        ) ||
        l.sections.some(
          (s) =>
            s.heading.toLowerCase().includes(q) || s.explanation.toLowerCase().includes(q)
        )
    ).slice(0, 5);

    const mcqs = MCQS.filter(
      (m) =>
        m.question.toLowerCase().includes(q) ||
        m.topic.toLowerCase().includes(q) ||
        m.explanation.toLowerCase().includes(q)
    ).slice(0, 6);

    const subjective = SUBJECTIVE_QUESTIONS.filter(
      (s) =>
        s.question.toLowerCase().includes(q) ||
        s.topic.toLowerCase().includes(q) ||
        s.modelAnswer.some((a) => a.toLowerCase().includes(q))
    ).slice(0, 6);

    const timeline = TIMELINE_ITEMS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.dateLabel.toLowerCase().includes(q) ||
        t.detail.toLowerCase().includes(q)
    ).slice(0, 4);

    return { lessons, mcqs, subjective, timeline };
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-start justify-center p-3 sm:p-6 pt-10 sm:pt-16">
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-2xl shadow-xl overflow-hidden flex flex-col max-h-[82vh]">
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-slate-200">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Lessons 1–18, Fall 2026 topics, dates, or definitions (e.g. Lithography, Entropy, 1962)..."
            className="w-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 space-y-5">
          {!results && (
            <div className="text-center py-8 space-y-2">
              <p className="text-sm font-medium text-slate-700">
                Search strictly within VU Midterm Syllabus (Lessons 1–18)
              </p>
              <p className="text-xs text-slate-500">
                Try: "L.A. Times", "Shannon-Weaver", "Physical noise", "Lithography", "Article 19", "Telex", "Diamond Sutra"
              </p>
            </div>
          )}

          {results &&
            results.lessons.length === 0 &&
            results.mcqs.length === 0 &&
            results.subjective.length === 0 &&
            results.timeline.length === 0 && (
              <div className="text-center py-8 text-sm text-slate-500">
                No midterm matches found for "{query}". Remember Lessons 19–45 are outside your Lessons 1–18 midterm scope.
              </div>
            )}

          {results && results.lessons.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Lessons (1–18)
              </div>
              {results.lessons.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => {
                    onJumpToLesson(l.id);
                    onClose();
                  }}
                  className="w-full text-left p-3 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 transition-colors flex items-start gap-3"
                >
                  <BookOpen className="w-4 h-4 text-indigo-700 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      Lesson {l.id}: {l.title}
                    </div>
                    <div className="text-xs text-slate-600 line-clamp-2 mt-0.5">
                      {l.easySummary}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {results && results.subjective.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Expected & Past Subjective Questions
              </div>
              {results.subjective.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    onJumpToExpected(s.topic);
                    onClose();
                  }}
                  className="w-full text-left p-3 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 transition-colors flex items-start gap-3"
                >
                  <FileText className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      Lesson {s.lessonId} · {s.marks}-Mark {s.type === 'short' ? 'Short' : 'Long'} · {s.priority} Priority
                    </div>
                    <div className="text-sm font-semibold text-slate-900 mt-0.5">
                      {s.question}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {results && results.mcqs.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Verified MCQs
              </div>
              {results.mcqs.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    onJumpToExpected(m.topic);
                    onClose();
                  }}
                  className="w-full text-left p-3 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 transition-colors flex items-start gap-3"
                >
                  <HelpCircle className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      Lesson {m.lessonId} ({m.handoutPage}) · {m.topic}
                    </div>
                    <div className="text-sm font-medium text-slate-900 mt-0.5">
                      {m.question}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {results && results.timeline.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Historical Dates & Milestones
              </div>
              {results.timeline.map((t) => (
                <div
                  key={t.id}
                  className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-start gap-3"
                >
                  <Clock className="w-4 h-4 text-slate-600 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-mono-nums font-semibold text-indigo-700">
                      {t.dateLabel} · Lesson {t.lessonId} ({t.handoutPage})
                    </div>
                    <div className="text-sm font-semibold text-slate-900">{t.title}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{t.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
