import { useEffect, useMemo, useState } from 'react';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { Dashboard } from './components/Dashboard';
import { HistoryView } from './components/HistoryView';
import { LearningHub } from './components/LearningHub';
import { ActiveTab, Navbar } from './components/Navbar';
import { ResultsAnalytics } from './components/ResultsAnalytics';
import { SwipeQuizPlayer } from './components/SwipeQuizPlayer';
import { TrickPlaybook } from './components/TrickPlaybook';
import { UploadStudio } from './components/UploadStudio';
import { BUILT_IN_QUIZZES, MOCK_TEST_QUIZZES, PRACTICE_SET_QUIZZES } from './data';
import { LEARN_CATEGORIES } from './data/learningSets';
import {
  fetchAttemptsFromSupabase,
  fetchCustomQuizzesFromSupabase,
  fetchProfileFromSupabase,
} from './services/quizSync';
import { Question, QuizAttempt, QuizMode, QuizPack, QuizSection, UserProfile } from './types/quiz';
import {
  cacheAttemptsLocally,
  cacheCustomQuizzesLocally,
  deleteCustomQuiz,
  loadAttempts,
  loadCustomQuizzes,
  loadProfile,
  recordAttemptToProfile,
  saveAttempt,
  saveCustomQuiz,
  saveProfile,
} from './utils/storage';

interface ActiveSession {
  quiz: QuizPack;
  questions: Question[];
  sectionFilter: QuizSection | 'all';
  mode: QuizMode;
}

export function App() {
  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());
  const [attempts, setAttempts] = useState<QuizAttempt[]>(() => loadAttempts());
  const [customQuizzes, setCustomQuizzes] = useState<QuizPack[]>(() => loadCustomQuizzes());

  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [pendingPlaybook, setPendingPlaybook] = useState<ActiveSession | null>(null);
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);
  const [viewedResult, setViewedResult] = useState<{
    attempt: QuizAttempt;
    questions: Question[];
    quiz: QuizPack;
  } | null>(null);

  // Sync light/dark theme to <html> element & mobile meta theme-color
  useEffect(() => {
    const root = document.documentElement;
    if (profile.theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', profile.theme === 'light' ? '#f8fafc' : '#020617');
    }
  }, [profile.theme]);

  // Always reset scroll position to top on every navigation / quiz open / result transition
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [activeTab, activeSession, pendingPlaybook, viewedResult]);

  // Sync from Supabase on mount if configured (falls back gracefully to localStorage)
  useEffect(() => {
    let active = true;
    Promise.all([
      fetchProfileFromSupabase(),
      fetchAttemptsFromSupabase(),
      fetchCustomQuizzesFromSupabase(),
    ])
      .then(([remoteProfile, remoteAttempts, remoteCustom]) => {
        if (!active) return;
        if (remoteProfile && remoteProfile.xp >= profile.xp) {
          setProfile(remoteProfile);
          saveProfile(remoteProfile);
        }
        if (remoteAttempts && remoteAttempts.length > attempts.length) {
          setAttempts(remoteAttempts);
          cacheAttemptsLocally(remoteAttempts);
        }
        if (remoteCustom && remoteCustom.length > customQuizzes.length) {
          setCustomQuizzes(remoteCustom);
          cacheCustomQuizzesLocally(remoteCustom);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const learningQuizPacks = useMemo<QuizPack[]>(() => {
    return LEARN_CATEGORIES.flatMap((cat) =>
      cat.subcategories.flatMap((sub) =>
        sub.sets.map((s) => ({
          id: s.id,
          title: s.title,
          subtitle: `${cat.title} • ${sub.title}`,
          category: 'learning-set' as const,
          badge: `LEARN • ${s.questions.length} Qs`,
          description: s.directions,
          durationMinutes: s.durationMinutes,
          sections: [cat.section],
          questions: s.questions,
        }))
      )
    );
  }, []);

  const allQuizzes = useMemo(
    () => [...BUILT_IN_QUIZZES, ...learningQuizPacks, ...customQuizzes],
    [customQuizzes, learningQuizPacks]
  );

  const startQuiz = (
    quiz: QuizPack,
    section: QuizSection | 'all',
    mode: QuizMode,
    skipPlaybook = false
  ) => {
    const filtered =
      section === 'all' ? quiz.questions : quiz.questions.filter((q) => q.section === section);
    const numbered = filtered.map((q, idx) => ({ ...q, question_number: idx + 1 }));
    const session: ActiveSession = {
      quiz,
      questions: numbered,
      sectionFilter: section,
      mode,
    };

    setViewedResult(null);
    if (!skipPlaybook && quiz.tricks) {
      setPendingPlaybook(session);
      setActiveSession(null);
    } else {
      setPendingPlaybook(null);
      setActiveSession(session);
    }
  };

  const handleToggleSound = () => {
    setProfile((prev) => {
      const next = { ...prev, soundEnabled: !prev.soundEnabled };
      saveProfile(next);
      return next;
    });
  };

  const handleToggleTheme = () => {
    setProfile((prev) => {
      const next: UserProfile = {
        ...prev,
        theme: prev.theme === 'dark' ? 'light' : 'dark',
      };
      saveProfile(next);
      return next;
    });
  };

  const handleCompleteQuiz = (attempt: QuizAttempt) => {
    if (!activeSession) return;
    const nextProfile = recordAttemptToProfile(profile, attempt);
    const nextAttempts = saveAttempt(attempt);
    setProfile(nextProfile);
    setAttempts(nextAttempts);
    setViewedResult({
      attempt,
      questions: activeSession.questions,
      quiz: activeSession.quiz,
    });
    setActiveSession(null);
  };

  const handleSaveCustomQuiz = (quiz: QuizPack) => {
    const next = saveCustomQuiz(quiz);
    setCustomQuizzes(next);
  };

  const handleDeleteCustomQuiz = (quizId: string) => {
    setCustomQuizzes(deleteCustomQuiz(quizId));
  };

  const handleInspectPastAttempt = (attempt: QuizAttempt) => {
    const matchedQuiz =
      allQuizzes.find((q) => q.id === attempt.quizId) ??
      ({
        id: attempt.quizId,
        title: attempt.quizTitle,
        subtitle: 'Archived Assessment',
        category: attempt.category,
        badge: 'HISTORY',
        description: '',
        durationMinutes: 30,
        sections: ['custom'],
        questions: [],
      } as QuizPack);

    const responseIds = new Set(attempt.responses.map((r) => r.questionId));
    const matchedQuestions = matchedQuiz.questions.filter((q) => responseIds.has(q.id));
    setViewedResult({
      attempt,
      questions: matchedQuestions.length > 0 ? matchedQuestions : matchedQuiz.questions,
      quiz: matchedQuiz,
    });
  };

  return (
    <div className="min-h-screen pb-24 text-slate-100 md:pb-12">
      <Navbar
        profile={profile}
        activeTab={activeTab}
        onTabChange={(tab) => {
          setViewedResult(null);
          setPendingPlaybook(null);
          setActiveTab(tab);
        }}
        onToggleSound={handleToggleSound}
        onToggleTheme={handleToggleTheme}
        isQuizActive={Boolean(activeSession)}
      />

      <main>
        {activeSession ? (
          <SwipeQuizPlayer
            quiz={activeSession.quiz}
            questions={activeSession.questions}
            sectionFilter={activeSession.sectionFilter}
            mode={activeSession.mode}
            soundEnabled={profile.soundEnabled}
            onComplete={handleCompleteQuiz}
            onExit={() => setActiveSession(null)}
          />
        ) : pendingPlaybook ? (
          <TrickPlaybook
            quiz={pendingPlaybook.quiz}
            mode={pendingPlaybook.mode}
            onStartNow={() => {
              setActiveSession(pendingPlaybook);
              setPendingPlaybook(null);
            }}
            onBack={() => setPendingPlaybook(null)}
          />
        ) : viewedResult ? (
          <ResultsAnalytics
            attempt={viewedResult.attempt}
            questions={viewedResult.questions}
            onBackToArena={() => {
              setViewedResult(null);
              setActiveTab('home');
            }}
            onRetryWeakQuestions={(weakQs) => {
              const drillQuiz: QuizPack = {
                ...viewedResult.quiz,
                title: `${viewedResult.quiz.title} (Weak Topics Drill)`,
                questions: weakQs,
              };
              startQuiz(drillQuiz, 'all', 'practice', true);
            }}
            onRetakeAll={() => {
              startQuiz(
                viewedResult.quiz,
                viewedResult.attempt.sectionFilter,
                viewedResult.attempt.mode,
                true
              );
            }}
          />
        ) : activeTab === 'home' ? (
          <AnalyticsDashboard
            profile={profile}
            attempts={attempts}
            onInspectAttempt={handleInspectPastAttempt}
            onGoToArena={() => setActiveTab('mock')}
            onNavigate={(tab) => setActiveTab(tab)}
          />
        ) : activeTab === 'learn' ? (
          <LearningHub
            soundEnabled={profile.soundEnabled}
            onStartAsQuiz={(quiz, section, mode) => startQuiz(quiz, section, mode, true)}
            onGoToPracticeSets={() => setActiveTab('practice')}
          />
        ) : activeTab === 'upload' ? (
          <UploadStudio
            onSaveAndStart={(quiz, mode) => {
              handleSaveCustomQuiz(quiz);
              startQuiz(quiz, 'all', mode);
            }}
            onSaveOnly={(quiz) => {
              handleSaveCustomQuiz(quiz);
              setActiveTab('mock');
            }}
          />
        ) : activeTab === 'history' ? (
          <HistoryView
            attempts={attempts}
            onInspectAttempt={handleInspectPastAttempt}
            onGoToArena={() => setActiveTab('mock')}
          />
        ) : (
          <Dashboard
            view={activeTab === 'practice' ? 'practice' : 'mock'}
            mockQuizzes={MOCK_TEST_QUIZZES}
            practiceQuizzes={PRACTICE_SET_QUIZZES}
            customQuizzes={customQuizzes}
            profile={profile}
            onStartQuiz={startQuiz}
            onOpenUpload={() => setActiveTab('upload')}
            onOpenLearn={() => setActiveTab('learn')}
            onOpenAnalytics={() => setActiveTab('home')}
            onDeleteCustomQuiz={handleDeleteCustomQuiz}
          />
        )}
      </main>
    </div>
  );
}

export default App;
