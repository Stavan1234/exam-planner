'use client';

import { useState, useCallback, useEffect } from 'react';
import { syllabusData } from '@/data/syllabus';
import SubjectCard from './components/SubjectCard';
import CountdownTimer from './components/CountdownTimer';
import CountdownModal from './components/CountdownModal';
import Login from './components/Login';
import { loadSyllabusFromCloud, saveSyllabusToCloud, loadCountdownDate, saveCountdownDate } from "../firebase/api";


interface Syllabus {
  subjects: Array<{
    id: string;
    name: string;
    modules: Array<{
      id: string;
      title: string;
      hours: number;
      priority: string;
      topics: Array<{
        id: string;
        title: string;
        done: boolean;
        difficulty: string;
        practice: number;
      }>;
    }>;
  }>;
}

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [syllabus, setSyllabus] = useState<Syllabus | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [firebaseError, setFirebaseError] = useState<string | null>(null);
  const [countdownDate, setCountdownDate] = useState<string | null>(null);
  const [isCountdownModalOpen, setIsCountdownModalOpen] = useState(false);

  // Check authentication on mount
  useEffect(() => {
    const checkAuth = () => {
      const authenticated = localStorage.getItem('exam_planner_authenticated') === 'true';
      setIsAuthenticated(authenticated);
      if (!authenticated) {
        setIsLoading(false);
      }
    };
    
    checkAuth();
  }, []);

  // Load data from Firebase on mount (only if authenticated)
  useEffect(() => {
    if (!isAuthenticated) return;

    async function loadData() {
      try {
        setIsLoading(true);
        console.log('Attempting to load from Firebase...');
        
        // Load both syllabus and countdown date in parallel
        const [firebaseData, countdown] = await Promise.all([
          loadSyllabusFromCloud(),
          loadCountdownDate()
        ]);
        
        console.log('📥 Firebase data received:', firebaseData);
        console.log('📥 Countdown date received:', countdown);
        
        // Set countdown date
        if (countdown) {
          setCountdownDate(countdown);
        }
        
        // Detailed check of Firebase data
        if (!firebaseData) {
          console.error('❌ Firebase returned null - document may not exist or Firebase not configured');
          console.log('⚠️ Using fallback sample data');
          setSyllabus(syllabusData);
        } else if (!firebaseData.subjects) {
          console.error('❌ Firebase data missing "subjects" field');
          console.log('📋 Firebase data structure:', JSON.stringify(firebaseData, null, 2));
          console.log('⚠️ Using fallback sample data');
          setSyllabus(syllabusData);
        } else if (!Array.isArray(firebaseData.subjects)) {
          console.error('❌ Firebase "subjects" is not an array');
          console.log('📋 Subjects type:', typeof firebaseData.subjects);
          console.log('⚠️ Using fallback sample data');
          setSyllabus(syllabusData);
        } else if (firebaseData.subjects.length === 0) {
          console.warn('⚠️ Firebase subjects array is empty');
          console.log('⚠️ Using fallback sample data');
          setSyllabus(syllabusData);
        } else {
          console.log('✅✅✅ SUCCESS: Using Firebase data with', firebaseData.subjects.length, 'subjects');
          console.log('📚 Subject names:', firebaseData.subjects.map(s => s.name || s.id));
          setSyllabus(firebaseData);
        }
      } catch (error: any) {
        console.error('Error loading from Firebase:', error);
        console.log('Falling back to local sample data due to error');
        
        // Check if it's a blocked request
        if (error.message?.includes('blocked') || error.message?.includes('timeout') || error.code === 'unavailable') {
          setFirebaseError('Firebase connection blocked. Using local data. Please disable ad blockers if you want to sync with Firebase.');
        } else {
          setFirebaseError('Could not connect to Firebase. Using local data.');
        }
        
        // Fallback to local sample data on error
        setSyllabus(syllabusData);
      } finally {
        setIsLoading(false);
      }
    }
    
    // Only load on client side
    if (typeof window !== 'undefined') {
      loadData();
    } else {
      // Server-side: use fallback
      setSyllabus(syllabusData);
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setIsLoading(true);
  };

  const handleSaveCountdownDate = useCallback(async (date: string) => {
    try {
      await saveCountdownDate(date);
      setCountdownDate(date);
      console.log('Countdown date saved successfully');
    } catch (error) {
      console.error('Error saving countdown date:', error);
      alert('Failed to save countdown date. Please try again.');
    }
  }, []);

const findTopic = useCallback((data: Syllabus | null, subjectId: string, moduleId: string, topicId: string) => {
    if (!data) return null;
    const subject = data.subjects.find(s => s.id === subjectId);
    if (!subject) return null;
    const moduleItem = subject.modules.find(m => m.id === moduleId);
    if (!moduleItem) return null;
    return moduleItem.topics.find(t => t.id === topicId);
  }, []);

  const updateSyllabus = useCallback((updater: (syllabus: Syllabus) => void) => {
    setSyllabus(prev => {
      if (!prev) return prev;
      const newSyllabus = JSON.parse(JSON.stringify(prev));
      updater(newSyllabus);
      // Save to Firebase after update
      saveSyllabusToCloud(newSyllabus).catch((error: any) => {
        console.error('Error saving to Firebase:', error);
      });
      return newSyllabus;
    });
  }, []);

  const handleToggleModuleDone = useCallback((subjectId: string, moduleId: string) => {
    updateSyllabus((syllabusData) => {
      const subject = syllabusData.subjects.find(s => s.id === subjectId);
      if (!subject) return;
      const moduleItem = subject.modules.find(m => m.id === moduleId);
      if (!moduleItem) return;
      
      const allDone = moduleItem.topics.every(t => t.done);
      moduleItem.topics.forEach(topic => {
        topic.done = !allDone;
      });
    });
  }, [updateSyllabus]);

  const handleToggleTopicDone = useCallback((subjectId: string, moduleId: string, topicId: string) => {
    updateSyllabus((syllabusData) => {
      const topic = findTopic(syllabusData, subjectId, moduleId, topicId);
      if (topic) {
        topic.done = !topic.done;
      }
    });
  }, [updateSyllabus, findTopic]);

  const handleUpdateTopicPractice = useCallback((subjectId: string, moduleId: string, topicId: string, delta: number) => {
    updateSyllabus((syllabusData) => {
      const topic = findTopic(syllabusData, subjectId, moduleId, topicId);
      if (topic) {
        topic.practice = Math.max(0, topic.practice + delta);
      }
    });
  }, [updateSyllabus, findTopic]);

  const handleUpdateModulePriority = useCallback((subjectId: string, moduleId: string) => {
    updateSyllabus((syllabusData) => {
      const subject = syllabusData.subjects.find(s => s.id === subjectId);
      if (!subject) return;
      const moduleItem = subject.modules.find(m => m.id === moduleId);
      if (!moduleItem) return;
      
      // Cycle through: Low -> Medium -> High -> Low
      const priorities = ['Low', 'Medium', 'High'];
      const currentIndex = priorities.indexOf(moduleItem.priority);
      const nextIndex = (currentIndex + 1) % priorities.length;
      moduleItem.priority = priorities[nextIndex];
    });
  }, [updateSyllabus]);

  const handleUpdateTopicDifficulty = useCallback((subjectId: string, moduleId: string, topicId: string) => {
    updateSyllabus((syllabusData) => {
      const topic = findTopic(syllabusData, subjectId, moduleId, topicId);
      if (topic) {
        // Cycle through: easy -> normal -> hard -> easy
        const difficulties = ['easy', 'normal', 'hard'];
        const currentIndex = difficulties.indexOf(topic.difficulty);
        const nextIndex = (currentIndex + 1) % difficulties.length;
        topic.difficulty = difficulties[nextIndex];
      }
    });
  }, [updateSyllabus, findTopic]);

  // Create handlers for each subject
  const createSubjectHandlers = (subjectId: string) => ({
    onToggleModuleDone: (moduleId: string) => handleToggleModuleDone(subjectId, moduleId),
    onToggleTopicDone: (moduleId: string, topicId: string) => handleToggleTopicDone(subjectId, moduleId, topicId),
    onUpdateTopicPractice: (moduleId: string, topicId: string, delta: number) => handleUpdateTopicPractice(subjectId, moduleId, topicId, delta),
    onUpdateModulePriority: (moduleId: string) => handleUpdateModulePriority(subjectId, moduleId),
    onUpdateTopicDifficulty: (moduleId: string, topicId: string) => handleUpdateTopicDifficulty(subjectId, moduleId, topicId)
  });

  // Show login if not authenticated (this will be the initial render on server)
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 dark:border-blue-400 mb-4"></div>
              <p className="text-zinc-600 dark:text-zinc-400">Loading syllabus data...</p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!syllabus || !syllabus.subjects || syllabus.subjects.length === 0) {
    return (
      <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <p className="text-zinc-600 dark:text-zinc-400">No syllabus data found.</p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto relative">
        {/* Countdown Timer - Top Right (Fixed Position) */}
        <div className="fixed top-4 right-4 z-40 sm:top-6 sm:right-6">
          <CountdownTimer 
            endDate={countdownDate} 
            onEditClick={() => setIsCountdownModalOpen(true)}
          />
        </div>

        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
                Exam Planner
              </h1>
              <p className="text-zinc-600 dark:text-zinc-400">
                Track your progress across all subjects, modules, and topics
              </p>
            </div>
            <button
              onClick={() => {
                localStorage.removeItem('exam_planner_authenticated');
                localStorage.removeItem('exam_planner_login_time');
                setIsAuthenticated(false);
              }}
              className="px-4 py-2 text-sm font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              title="Logout"
            >
              Logout
            </button>
          </div>
          {firebaseError && (
            <div className="mt-4 p-3 bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700 rounded-lg">
              <p className="text-sm text-yellow-800 dark:text-yellow-400">
                ⚠️ {firebaseError}
              </p>
            </div>
          )}
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {syllabus.subjects.map((subject) => {
            const handlers = createSubjectHandlers(subject.id);
            return (
              <SubjectCard
                key={subject.id}
                subject={subject}
                {...handlers}
              />
            );
          })}
        </div>
      </div>

      {/* Countdown Modal */}
      <CountdownModal
        isOpen={isCountdownModalOpen}
        onClose={() => setIsCountdownModalOpen(false)}
        currentDate={countdownDate}
        onSave={handleSaveCountdownDate}
      />
    </main>
  );
}

