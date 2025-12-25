import { useState, useRef, useEffect } from 'react';

interface TaskInputProps {
  onAddTask: (title: string) => void;
}

export function TaskInput({ onAddTask }: TaskInputProps) {
  const [value, setValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus input on mount
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onAddTask(value);
      setValue('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setValue('');
      inputRef.current?.blur();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div
        className={`
          relative flex items-center gap-3 
          bg-slate-deep/50 backdrop-blur-sm
          border-2 transition-all duration-300 ease-out
          rounded-2xl px-5 py-4
          ${isFocused 
            ? 'border-violet-glow shadow-[0_0_30px_rgba(124,58,237,0.15)]' 
            : 'border-transparent hover:border-violet-glow/30'
          }
        `}
      >
        <div className={`
          w-6 h-6 rounded-full border-2 
          transition-colors duration-200
          ${isFocused ? 'border-violet-glow' : 'border-text-muted'}
        `}>
          <div className="w-full h-full flex items-center justify-center">
            <svg
              className={`w-3 h-3 transition-colors duration-200 ${isFocused ? 'text-violet-glow' : 'text-text-muted'}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </div>
        </div>
        
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
          placeholder="Add a new task..."
          className="
            flex-1 bg-transparent outline-none
            text-text-primary placeholder:text-text-muted
            text-lg font-medium
          "
        />
        
        {value.trim() && (
          <button
            type="submit"
            className="
              px-4 py-2 rounded-xl
              bg-violet-glow hover:bg-violet-bright
              text-white font-semibold text-sm
              transition-all duration-200
              hover:scale-105 active:scale-95
              shadow-lg shadow-violet-glow/25
            "
          >
            Add
          </button>
        )}
      </div>
      
      <p className="mt-3 text-center text-text-muted text-sm">
        Press <kbd className="px-2 py-0.5 rounded bg-slate-deep text-text-secondary font-mono text-xs">Enter</kbd> to add
      </p>
    </form>
  );
}

