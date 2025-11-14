'use client';

import { useState } from 'react';
import TopicRow from './TopicRow';

export default function ModuleCard({ module, subjectId, onToggleModuleDone, onToggleTopicDone, onUpdateTopicPractice, onUpdateModulePriority, onUpdateTopicDifficulty }) {
  const [isExpanded, setIsExpanded] = useState(true);
  
  const allTopicsDone = module.topics.length > 0 && module.topics.every(t => t.done);
  const doneCount = module.topics.filter(t => t.done).length;
  const totalTopics = module.topics.length;

  const priorityColors = {
    Low: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
    Medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    High: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
  };

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
      <div className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                <svg
                  className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {module.title}
              </h3>
            </div>
            <div className="flex items-center gap-3 ml-8">
              <span className="text-sm text-zinc-600 dark:text-zinc-400">
                {module.hours}h
              </span>
              <button
                onClick={() => onUpdateModulePriority(module.id)}
                className={`px-2 py-1 rounded-md text-xs font-semibold cursor-pointer hover:opacity-80 transition-opacity ${priorityColors[module.priority]}`}
                title="Click to cycle priority: Low → Medium → High"
              >
                {module.priority}
              </button>
              <span className="text-xs text-zinc-500 dark:text-zinc-500">
                {doneCount}/{totalTopics} topics
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={allTopicsDone}
              onChange={() => onToggleModuleDone(module.id)}
              className="w-5 h-5 rounded border-zinc-300 dark:border-zinc-600 text-blue-600 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 cursor-pointer"
            />
            <span className="text-sm text-zinc-600 dark:text-zinc-400">Complete</span>
          </div>
        </div>
      </div>
      
      {isExpanded && (
        <div className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50">
          <div className="p-2 space-y-1">
            {module.topics.map((topic) => (
              <TopicRow
                key={topic.id}
                topic={topic}
                moduleId={module.id}
                subjectId={subjectId}
                onToggleDone={onToggleTopicDone}
                onUpdatePractice={onUpdateTopicPractice}
                onUpdateDifficulty={onUpdateTopicDifficulty}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

