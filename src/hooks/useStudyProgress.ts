import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  StudyProgress,
  StudyPlanTrack,
  MockExamResult
} from '../types';
import { LESSONS } from '../data/lessons';
import { MCQS } from '../data/mcqs';
import { SUBJECTIVE_QUESTIONS } from '../data/subjective';

const STORAGE_KEY = 'mcm101_midterm_master_l1_18_v1';

const DEFAULT_PROGRESS: StudyProgress = {
  completedLessons: [],
  bookmarkedMcqs: [],
  bookmarkedSubjective: [],
  mcqStats: {},
  subjectivePracticed: {},
  flashcardStatus: {},
  mockHistory: [],
  studyPlanTrack: 'standard_7day',
  completedPlanDays: []
};

function loadInitialProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedLessons: Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons.filter((id) => id >= 1 && id <= 18)
        : [],
      bookmarkedMcqs: Array.isArray(parsed.bookmarkedMcqs) ? parsed.bookmarkedMcqs : [],
      bookmarkedSubjective: Array.isArray(parsed.bookmarkedSubjective)
        ? parsed.bookmarkedSubjective
        : [],
      mcqStats: parsed.mcqStats ?? {},
      subjectivePracticed: parsed.subjectivePracticed ?? {},
      flashcardStatus: parsed.flashcardStatus ?? {},
      mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [],
      studyPlanTrack: parsed.studyPlanTrack ?? 'standard_7day',
      completedPlanDays: Array.isArray(parsed.completedPlanDays) ? parsed.completedPlanDays : []
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export interface WeakTopicSummary {
  lessonId: number;
  lessonTitle: string;
  accuracy: number | null;
  attempted: number;
  wrongCount: number;
  reason: string;
}

export function useStudyProgress() {
  const [progress, setProgress] = useState<StudyProgress>(loadInitialProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [progress]);

  const toggleLessonComplete = useCallback((lessonId: number) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId].sort((a, b) => a - b);
      return { ...prev, completedLessons };
    });
  }, []);

  const toggleBookmarkMcq = useCallback((mcqId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedMcqs.includes(mcqId);
      return {
        ...prev,
        bookmarkedMcqs: exists
          ? prev.bookmarkedMcqs.filter((id) => id !== mcqId)
          : [...prev.bookmarkedMcqs, mcqId]
      };
    });
  }, []);

  const toggleBookmarkSubjective = useCallback((subId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedSubjective.includes(subId);
      return {
        ...prev,
        bookmarkedSubjective: exists
          ? prev.bookmarkedSubjective.filter((id) => id !== subId)
          : [...prev.bookmarkedSubjective, subId]
      };
    });
  }, []);

  const recordMcqAttempt = useCallback((mcqId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const existing = prev.mcqStats[mcqId] ?? { attempts: 0, correct: 0 };
      return {
        ...prev,
        mcqStats: {
          ...prev.mcqStats,
          [mcqId]: {
            attempts: existing.attempts + 1,
            correct: existing.correct + (isCorrect ? 1 : 0),
            lastWrong: !isCorrect,
            lastAttemptIso: new Date().toISOString()
          }
        }
      };
    });
  }, []);

  const recordMcqBatch = useCallback(
    (results: Array<{ mcqId: string; isCorrect: boolean }>) => {
      if (results.length === 0) return;
      const now = new Date().toISOString();
      setProgress((prev) => {
        const nextStats = { ...prev.mcqStats };
        for (const item of results) {
          const existing = nextStats[item.mcqId] ?? { attempts: 0, correct: 0 };
          nextStats[item.mcqId] = {
            attempts: existing.attempts + 1,
            correct: existing.correct + (item.isCorrect ? 1 : 0),
            lastWrong: !item.isCorrect,
            lastAttemptIso: now
          };
        }
        return { ...prev, mcqStats: nextStats };
      });
    },
    []
  );

  const recordSubjectivePractice = useCallback(
    (subId: string, score: number, maxMarks: number) => {
      setProgress((prev) => ({
        ...prev,
        subjectivePracticed: {
          ...prev.subjectivePracticed,
          [subId]: {
            lastScore: score,
            maxMarks,
            lastAttemptIso: new Date().toISOString()
          }
        }
      }));
    },
    []
  );

  const setFlashcardConfidence = useCallback(
    (cardId: string, status: 'mastered' | 'review') => {
      setProgress((prev) => ({
        ...prev,
        flashcardStatus: {
          ...prev.flashcardStatus,
          [cardId]: status
        }
      }));
    },
    []
  );

  const addMockResult = useCallback((result: MockExamResult) => {
    setProgress((prev) => ({
      ...prev,
      mockHistory: [result, ...prev.mockHistory].slice(0, 20)
    }));
  }, []);

  const setStudyPlanTrack = useCallback((track: StudyPlanTrack) => {
    setProgress((prev) => ({ ...prev, studyPlanTrack: track }));
  }, []);

  const togglePlanDayComplete = useCallback((dayId: string) => {
    setProgress((prev) => {
      const exists = prev.completedPlanDays.includes(dayId);
      return {
        ...prev,
        completedPlanDays: exists
          ? prev.completedPlanDays.filter((id) => id !== dayId)
          : [...prev.completedPlanDays, dayId]
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const analytics = useMemo(() => {
    const statValues = Object.values(progress.mcqStats);
    const totalAttempts = statValues.reduce((acc, s) => acc + s.attempts, 0);
    const totalCorrect = statValues.reduce((acc, s) => acc + s.correct, 0);
    const overallAccuracy =
      totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null;

    const wrongQueueIds = Object.entries(progress.mcqStats)
      .filter(([, s]) => s.lastWrong)
      .map(([id]) => id);

    const weakTopics: WeakTopicSummary[] = [];
    for (const lesson of LESSONS) {
      const lessonMcqs = MCQS.filter((m) => m.lessonId === lesson.id);
      let attempts = 0;
      let correct = 0;
      let wrongCount = 0;

      for (const q of lessonMcqs) {
        const st = progress.mcqStats[q.id];
        if (st) {
          attempts += st.attempts;
          correct += st.correct;
          if (st.lastWrong) wrongCount += 1;
        }
      }

      const acc = attempts > 0 ? Math.round((correct / attempts) * 100) : null;
      const isCompleted = progress.completedLessons.includes(lesson.id);

      if (wrongCount > 0 || (acc !== null && acc < 75)) {
        weakTopics.push({
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          accuracy: acc,
          attempted: attempts,
          wrongCount,
          reason:
            wrongCount > 0
              ? `${wrongCount} missed MCQ${wrongCount > 1 ? 's' : ''} needing review`
              : `${acc}% accuracy (target 75%+)`
        });
      } else if (!isCompleted && lesson.fall2026Hot && attempts === 0) {
        weakTopics.push({
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          accuracy: null,
          attempted: 0,
          wrongCount: 0,
          reason: 'Fall 2026 high-priority lesson not practiced yet'
        });
      }
    }

    // Sort: missed questions first, then low accuracy, then unstarted Fall 2026 hot lessons
    weakTopics.sort((a, b) => {
      if (a.wrongCount !== b.wrongCount) return b.wrongCount - a.wrongCount;
      if (a.accuracy !== null && b.accuracy !== null) return a.accuracy - b.accuracy;
      if (a.accuracy !== null) return -1;
      if (b.accuracy !== null) return 1;
      return a.lessonId - b.lessonId;
    });

    const masteredCards = Object.values(progress.flashcardStatus).filter(
      (s) => s === 'mastered'
    ).length;

    const practicedSubjCount = Object.keys(progress.subjectivePracticed).length;
    const expectedCoveragePct = Math.round(
      ((progress.completedLessons.length / LESSONS.length) * 0.4 +
        (Math.min(Object.keys(progress.mcqStats).length, MCQS.length) / MCQS.length) * 0.35 +
        (Math.min(practicedSubjCount, SUBJECTIVE_QUESTIONS.length) /
          SUBJECTIVE_QUESTIONS.length) *
          0.25) *
        100
    );

    return {
      totalAttempts,
      totalCorrect,
      overallAccuracy,
      wrongQueueIds,
      weakTopics: weakTopics.slice(0, 6),
      masteredCards,
      practicedSubjCount,
      expectedCoveragePct
    };
  }, [progress]);

  return {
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
    togglePlanDayComplete,
    resetProgress
  };
}
