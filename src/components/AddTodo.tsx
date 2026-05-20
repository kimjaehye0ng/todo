import { useState, useRef, type KeyboardEvent } from 'react';
import type { Priority } from '../types';

interface Props {
  onAdd: (text: string, priority: Priority) => void;
}

export function AddTodo({ onAdd }: Props) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const inputRef = useRef<HTMLInputElement>(null);

  function submit() {
    onAdd(text, priority);
    setText('');
    inputRef.current?.focus();
  }

  function handleKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') submit();
  }

  return (
    <div className="add-todo">
      <div className="add-todo__row">
        <input
          ref={inputRef}
          className="add-todo__input"
          type="text"
          placeholder="할 일을 입력하세요..."
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={handleKey}
          autoFocus
        />
        <button
          className="add-todo__btn"
          onClick={submit}
          disabled={!text.trim()}
        >
          추가
        </button>
      </div>
      <div className="add-todo__priorities">
        {(['low', 'medium', 'high'] as Priority[]).map(p => (
          <button
            key={p}
            className={`priority-badge priority-badge--${p} ${priority === p ? 'priority-badge--active' : ''}`}
            onClick={() => setPriority(p)}
            type="button"
          >
            {p === 'low' ? '낮음' : p === 'medium' ? '보통' : '높음'}
          </button>
        ))}
      </div>
    </div>
  );
}
