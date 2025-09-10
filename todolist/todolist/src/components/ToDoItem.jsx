import React, { useState } from "react";  
import { RiCloseCircleLine, RiEditLine, RiCheckLine, RiCloseLine } from "react-icons/ri";

const ToDoItem = ({todo, toggleTask, removeTask, updateTask}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.task);

  const handleEdit = (e) => {
    e.stopPropagation();
    setIsEditing(true);
    setEditText(todo.task);
  };

  const handleSave = (e) => {
    if (e) e.stopPropagation();
    if (editText.trim() !== '') {
      updateTask(todo.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = (e) => {
    if (e) e.stopPropagation();
    setEditText(todo.task);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave(e);
    } else if (e.key === 'Escape') {
      handleCancel(e);
    }
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    removeTask(todo.id);
  };

  return(
    <div className={todo.completed ? 'todo-row complete' : 'todo-row'}>
      {isEditing ? (
        <div className="edit-container">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="edit-input"
            autoFocus
          />
          <div className="edit-buttons">
            <RiCheckLine 
              className="edit-icon save-icon" 
              onClick={handleSave}
              size={24}
              title="Сохранить"
            />
            <RiCloseLine 
              className="edit-icon cancel-icon" 
              onClick={handleCancel}
              size={24}
              title="Отменить"
            />
          </div>
        </div>
      ) : (
        <>
          <span onClick={() => toggleTask(todo.id)} className="task-text">
            {todo.task}
          </span>
          <div className="iconContainer">
            <RiEditLine 
              className="edit-icon" 
              onClick={handleEdit}
              size={24}
              title="Редактировать"
            />
            <RiCloseCircleLine 
              className="delete-icon" 
              onClick={handleRemove}
              size={24}
              title="Удалить"
            />
          </div>
        </>
      )}
    </div>
  );
};
export default ToDoItem;