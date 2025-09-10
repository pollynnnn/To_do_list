import './App.css'
import {useState} from 'react';
import ToDoForm from './components/ToDoForm';
import TodoItem from './components/ToDoItem';

function App() {
const [todos, setTodos] = useState([])
//добавление задания
const addTask = (userInput) => {
if(userInput.trim() !== ''){
  const newTask ={
    id: Date.now(), //текущая дата и время как id
    task: userInput, //задание
    completed: false, //по умолчанию задание не выполнено
  };
  setTodos([...todos, newTask]) //добавляем новое задание в массив todos
}
}

//удаление задания
const removeTask = (id) => {
setTodos([...todos.filter((todo)=> todo.id !== id)])
}
//выполнено ли задание
const toggleTask = (id) => {
setTodos([...todos.map((todo)=> todo.id === id ? {...todo,completed: !todo.completed} : todo),])
}

//обновление задания
const updateTask = (id, newTask) => {
setTodos([...todos.map((todo)=> todo.id === id ? {...todo, task: newTask} : todo),])
}

  return (
    <>
      <div className='container'>
       <h1>Todo List</h1>
      <ToDoForm addTask={addTask}/>
      <hr className='separator'/>
      {todos.map((todo)=> (
        <TodoItem todo={todo} 
        key={todo.id} 
        removeTask={removeTask} 
        toggleTask={toggleTask}
        updateTask={updateTask}/>
      ))}
      </div>
    </>
  )
}

export default App
