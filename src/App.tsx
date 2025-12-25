import { useTasks } from './hooks/useTasks';
import { TaskInput } from './components/TaskInput';
import { TaskList } from './components/TaskList';

function App() {
  const { tasks, activeTasks, completedTasks, addTask, toggleTask, deleteTask, editTask } = useTasks();

  return (
    <div className="min-h-screen py-12 px-4">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-violet-glow/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-violet-bright/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-2xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-glow to-violet-bright flex items-center justify-center shadow-lg shadow-violet-glow/30">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl font-bold font-display bg-gradient-to-r from-text-primary via-violet-bright to-text-primary bg-clip-text text-transparent">
            TaskFlow
          </h1>
          <p className="mt-2 text-text-secondary">
            Capture your thoughts. Conquer your day.
          </p>
        </header>

        {/* Task Input */}
        <TaskInput onAddTask={addTask} />

        {/* Stats bar */}
        {tasks.length > 0 && (
          <div className="flex items-center justify-between mb-6 px-2">
            <div className="flex items-center gap-4 text-sm">
              <span className="text-text-secondary">
                <span className="font-semibold text-text-primary">{activeTasks.length}</span> active
              </span>
              <span className="text-text-muted">•</span>
              <span className="text-text-secondary">
                <span className="font-semibold text-emerald-success">{completedTasks.length}</span> done
              </span>
            </div>
            {tasks.length > 0 && (
              <div className="text-sm text-text-muted">
                {Math.round((completedTasks.length / tasks.length) * 100)}% complete
              </div>
            )}
          </div>
        )}

        {/* Active Tasks */}
        <section className="mb-8">
          <TaskList
            tasks={activeTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
          />
        </section>

        {/* Completed Tasks */}
        {completedTasks.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-4 px-2">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-text-muted/30 to-transparent" />
              <h2 className="text-sm font-medium text-text-muted uppercase tracking-wider">
                Completed ({completedTasks.length})
              </h2>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-text-muted/30 to-transparent" />
            </div>
            <TaskList
              tasks={completedTasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onEdit={editTask}
            />
          </section>
        )}

        {/* Footer */}
        <footer className="mt-16 text-center text-text-muted text-sm">
          <p>Double-click a task to edit • Built with ♥</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
