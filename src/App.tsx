import React, { useState } from 'react';
import {
  LayoutDashboard,
  Flame,
  BookOpen,
  ClipboardCheck,
  Layers,
  Search,
  Play,
  GraduationCap,
  MessageSquareText
} from 'lucide-react';
import { AppTab, MockExamMode } from './types';
import { useStudyProgress } from './hooks/useStudyProgress';
import { DashboardView } from './components/DashboardView';
import { ExpectedQuestionsView } from './components/ExpectedQuestionsView';
import { CompiledReviewsView } from './components/CompiledReviewsView';
import { LessonsView } from './components/LessonsView';
import { ExamPracticeView } from './components/ExamPracticeView';
import { RevisionHubView } from './components/RevisionHubView';
import { GlobalSearchModal } from './components/GlobalSearchModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [selectedLessonId, setSelectedLessonId] = useState<number>(1);
  const [expectedFilterText, setExpectedFilterText] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [launchRequest, setLaunchRequest] = useState<{
    mode: MockExamMode;
    lessonFilter?: number[];
    nonce: number;
  } | null>(null);

  const {
    progress,
    analytics,
    toggleLessonComplete,
    toggleBookmarkMcq,
    toggleBookmarkSubjective,
    recordMcqAttempt,
    recordMcqBatch,
    recordSubjectivePractice,
    setFlashcardConfidence,
    addMockResult,
    setStudyPlanTrack,
    togglePlanDayComplete
  } = useStudyProgress();

  const handleOpenLesson = (lessonId: number) => {
    const safeId = Math.max(1, Math.min(18, lessonId));
    setSelectedLessonId(safeId);
    setActiveTab('lessons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchMock = (mode: MockExamMode, lessonFilter?: number[]) => {
    setLaunchRequest({ mode, lessonFilter, nonce: Date.now() });
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenExpectedWithFilter = (query: string) => {
    setExpectedFilterText(query);
    setActiveTab('expected');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: {
    id: AppTab;
    label: string;
    mobileLabel: string;
    Icon: React.FC<{ className?: string }>;
  }[] = [
    { id: 'dashboard', label: 'Dashboard', mobileLabel: 'Home', Icon: LayoutDashboard },
    { id: 'expected', label: 'Expected Qs', mobileLabel: 'Expected', Icon: Flame },
    { id: 'reviews', label: 'User Reviews', mobileLabel: 'Reviews', Icon: MessageSquareText },
    { id: 'lessons', label: 'Lessons 1–18', mobileLabel: 'Lessons', Icon: BookOpen },
    { id: 'practice', label: 'Exam Practice', mobileLabel: 'Practice', Icon: ClipboardCheck },
    { id: 'revision', label: 'Revision Hub', mobileLabel: 'Revision', Icon: Layers }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 lg:pb-10">
      {/* Top Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200 pt-[env(safe-area-inset-top)]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2 text-left shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-indigo-700 text-white flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-slate-900 leading-none">
                MCM101 Midterm
              </div>
              <div className="text-[11px] font-mono-nums text-slate-500 leading-tight mt-0.5">
                VU Lessons 1–18 · 38 Marks
              </div>
            </div>
          </button>

          {/* Desktop Center Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => {
              const Icon = item.Icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === 'expected') setExpectedFilterText('');
                    setActiveTab(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-indigo-50 text-indigo-800'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      active
                        ? 'text-indigo-700'
                        : item.id === 'expected'
                          ? 'text-amber-600'
                          : 'text-slate-500'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search syllabus"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700 min-h-[38px]"
            >
              <Search className="w-3.5 h-3.5 text-slate-500" />
              <span className="hidden sm:inline">Search L1–18</span>
            </button>

            <button
              type="button"
              onClick={() => handleLaunchMock('vu_official')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-semibold min-h-[38px]"
            >
              <Play className="w-3.5 h-3.5" />
              <span>38-Mark Mock</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-6">
        {activeTab === 'dashboard' && (
          <DashboardView
            progress={progress}
            analytics={analytics}
            onLaunchMock={handleLaunchMock}
            onOpenExpected={() => {
              setExpectedFilterText('');
              setActiveTab('expected');
            }}
            onOpenReviews={() => {
              setActiveTab('reviews');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenLesson={handleOpenLesson}
            onOpenRevision={() => setActiveTab('revision')}
            onSelectTrack={setStudyPlanTrack}
            onTogglePlanDay={togglePlanDayComplete}
          />
        )}

        {activeTab === 'expected' && (
          <ExpectedQuestionsView
            key={expectedFilterText}
            progress={progress}
            initialFilterText={expectedFilterText}
            onRecordMcq={recordMcqAttempt}
            onToggleBookmarkMcq={toggleBookmarkMcq}
            onToggleBookmarkSubj={toggleBookmarkSubjective}
            onRecordSubjPractice={recordSubjectivePractice}
            onOpenLesson={handleOpenLesson}
          />
        )}

        {activeTab === 'reviews' && (
          <CompiledReviewsView onOpenLesson={handleOpenLesson} />
        )}

        {activeTab === 'lessons' && (
          <LessonsView
            selectedLessonId={selectedLessonId}
            onSelectLesson={setSelectedLessonId}
            progress={progress}
            onToggleComplete={toggleLessonComplete}
            onRecordMcq={recordMcqAttempt}
            onSetFlashcardStatus={setFlashcardConfidence}
          />
        )}

        {activeTab === 'practice' && (
          <ExamPracticeView
            initialLaunchRequest={launchRequest}
            onRecordMcqBatch={recordMcqBatch}
            onRecordSubjPractice={recordSubjectivePractice}
            onSaveMockResult={addMockResult}
            onOpenLesson={handleOpenLesson}
          />
        )}

        {activeTab === 'revision' && (
          <RevisionHubView
            progress={progress}
            wrongQueueIds={analytics.wrongQueueIds}
            onSetFlashcardStatus={setFlashcardConfidence}
            onRecordMcq={recordMcqAttempt}
            onOpenLesson={handleOpenLesson}
          />
        )}
      </main>

      {/* Mobile Sticky Bottom Navigation Bar (<= 64px) */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 min-h-16 pb-[env(safe-area-inset-bottom)] px-1 grid grid-cols-6"
      >
        {navItems.map((item) => {
          const Icon = item.Icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.id === 'expected') setExpectedFilterText('');
                setActiveTab(item.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold min-h-[44px] ${
                active ? 'text-indigo-700' : 'text-slate-500'
              }`}
            >
              <Icon
                className={`w-5 h-5 ${
                  active
                    ? 'text-indigo-700'
                    : item.id === 'expected'
                      ? 'text-amber-600'
                      : 'text-slate-400'
                }`}
              />
              <span>{item.mobileLabel}</span>
            </button>
          );
        })}
      </nav>

      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onJumpToLesson={handleOpenLesson}
        onJumpToExpected={handleOpenExpectedWithFilter}
      />
    </div>
  );
}
