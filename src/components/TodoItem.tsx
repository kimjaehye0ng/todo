import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import type { Todo } from '../types';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onEdit, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  function commitEdit() {
    if (draft.trim()) {
      onEdit(todo.id, draft);
    } else {
      setDraft(todo.text);
    }
    setEditing(false);
  }

  function handleKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') commitEdit();
    if (e.key === 'Escape') {
      setDraft(todo.text);
      setEditing(false);
    }
  }

  const priorityLabel = todo.priority === 'low' ? '낮음' : todo.priority === 'medium' ? '보통' : '높음';

  return (
    <li className={`todo-item ${todo.completed ? 'todo-item--done' : ''}`}>
      <button
        className="todo-item__check"
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? '완료 취소' : '완료'}
      >
        {todo.completed ? (
          <svg viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        ) : (
          <span className="todo-item__circle" />
        )}
      </button>

      <span className={`priority-dot priority-dot--${todo.priority}`} title={priorityLabel} />

      {editing ? (
        <input
          ref={inputRef}
          className="todo-item__edit-input"
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={handleKey}
        />
      ) : (
        <span
          className="todo-item__text"
          onDoubleClick={() => !todo.completed && setEditing(true)}
          title="더블클릭으로 수정"
        >
          {todo.text}
        </span>
      )}

      <div className="todo-item__actions">
        {!todo.completed && !editing && (
          <button
            className="todo-item__action-btn"
            onClick={() => setEditing(true)}
            aria-label="수정"
          >
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
            </svg>
          </button>
        )}
        <button
          className="todo-item__action-btn todo-item__action-btn--delete"
          onClick={() => onDelete(todo.id)}
          aria-label="삭제"
        >
          <svg viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </li>
  );
}
