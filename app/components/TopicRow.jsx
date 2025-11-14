'use client';

export default function TopicRow({ topic, subjectId, moduleId, onToggleDone, onUpdatePractice, onUpdateDifficulty }) {
  const difficultyColors = {
    easy: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    normal: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    hard: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
  };

  return (
    <div className="flex items-center gap-3 py-2 px-4 hover:bg-zinc-100 dark:hover:bg-zinc-900/50 rounded-lg transition-colors">
      <input
        type="checkbox"
        checked={topic.done}
        onChange={() => onToggleDone(moduleId, topic.id)}
        className="w-4 h-4 rounded border-zinc-300 dark:border-zinc-600 text-blue-600 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 cursor-pointer"
      />
      <span className={`flex-1 text-sm font-medium ${topic.done ? 'line-through text-zinc-500 dark:text-zinc-500' : 'text-zinc-900 dark:text-zinc-100'}`}>
        {topic.title}
      </span>
      <button
        onClick={() => onUpdateDifficulty(moduleId, topic.id)}
        className={`px-2 py-1 rounded-md text-xs font-semibold cursor-pointer hover:opacity-80 transition-opacity ${difficultyColors[topic.difficulty]}`}
        title="Click to cycle difficulty: easy → normal → hard"
      >
        {topic.difficulty}
      </button>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onUpdatePractice(moduleId, topic.id, -1)}
          disabled={topic.practice === 0}
          className="w-7 h-7 rounded-md bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-300 dark:hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold"
        >
          −
        </button>
        <span className="w-8 text-center text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {topic.practice}
        </span>
        <button
          onClick={() => onUpdatePractice(moduleId, topic.id, 1)}
          className="w-7 h-7 rounded-md bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors font-semibold"
        >
          +
        </button>
      </div>
    </div>
  );
}

