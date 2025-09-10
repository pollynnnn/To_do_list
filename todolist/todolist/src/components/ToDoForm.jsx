import { useState } from 'react';

export default function ToDoForm({ addTask }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTask(text.trim());
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="todo-list__controls">
      <input
        className="todo-list__input"
        value={text}
        onChange={(e) => setText(e.target.value)}  // camelCase и обработчик
        placeholder="Новая задача..."
      />
      <button className="todo-list__add" type="submit">Добавить</button>
    </form>
  );
}
