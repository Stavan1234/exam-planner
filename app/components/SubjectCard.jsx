'use client';

import ModuleCard from './ModuleCard';

export default function SubjectCard({ subject, onToggleModuleDone, onToggleTopicDone, onUpdateTopicPractice, onUpdateModulePriority, onUpdateTopicDifficulty }) {
  const totalModules = subject.modules.length;
  const completedModules = subject.modules.filter(m => 
    m.topics.length > 0 && m.topics.every(t => t.done)
  ).length;
  const totalTopics = subject.modules.reduce((sum, m) => sum + m.topics.length, 0);
  const completedTopics = subject.modules.reduce((sum, m) => 
    sum + m.topics.filter(t => t.done).length, 0
  );

  return (
    <div className="bg-gradient-to-br from-white to-zinc-50 dark:from-zinc-900 dark:to-zinc-950 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-lg p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
          {subject.name}
        </h2>
        <div className="flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
          <span>{completedModules}/{totalModules} modules</span>
          <span>•</span>
          <span>{completedTopics}/{totalTopics} topics</span>
        </div>
        <div className="mt-3 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full h-2">
          <div
            className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${totalTopics > 0 ? (completedTopics / totalTopics) * 100 : 0}%` }}
          />
        </div>
      </div>
      
      <div className="space-y-4">
        {subject.modules.map((module) => (
          <ModuleCard
            key={module.id}
            module={module}
            subjectId={subject.id}
            onToggleModuleDone={onToggleModuleDone}
            onToggleTopicDone={onToggleTopicDone}
            onUpdateTopicPractice={onUpdateTopicPractice}
            onUpdateModulePriority={onUpdateModulePriority}
            onUpdateTopicDifficulty={onUpdateTopicDifficulty}
          />
        ))}
      </div>
    </div>
  );
}

