import { useTodos } from './useTodos';
import { AddTodo } from './components/AddTodo';
import { TodoItem } from './components/TodoItem';
import { FilterBar } from './components/FilterBar';
import './App.css';

export default function App() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    editTodo,
    deleteTodo,
    clearCompleted,
    activeCount,
    completedCount,
  } = useTodos();

  return (
    <div className="app">
      <div className="card">
        <header className="app__header">
          <h1 className="app__title">
            <span className="app__title-icon">✓</span>
            할 일 목록
          </h1>
        </header>

        <AddTodo onAdd={addTodo} />

        {(activeCount + completedCount) > 0 && (
          <FilterBar
            filter={filter}
            activeCount={activeCount}
            completedCount={completedCount}
            onFilterChange={setFilter}
            onClearCompleted={clearCompleted}
          />
        )}

        {todos.length > 0 ? (
          <ul className="todo-list">
            {todos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onEdit={editTodo}
                onDelete={deleteTodo}
              />
            ))}
          </ul>
        ) : (
          <div className="empty">
            {filter === 'completed'
              ? '완료된 항목이 없습니다'
              : filter === 'active'
              ? '진행 중인 항목이 없습니다'
              : '할 일을 추가해 보세요!'}
          </div>
        )}

        <footer className="app__footer">
          더블클릭으로 수정 · Enter로 추가
        </footer>
      </div>
    </div>
  );
}
