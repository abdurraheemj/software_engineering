import {useState} from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Bananas', isCompleted: false },
    { id: 2, title: 'Milk', isCompleted: false },
    { id: 3, title: 'Bread', isCompleted: false }
  ]);
  const [newTask, setNewTask] = useState('');
  function handleSubmit(event) {
    event.preventDefault();
    const title = newTask.trim();
    if(!title)return;
    setTasks((currentTasks) => [
      ...currentTasks,
      { id: Date.now(), title, isCompleted: false },
    ]);
    setNewTask('');
  }
  const handleDelete=(id)=>{
    setTasks((currentTasks) => currentTasks.filter(task => task.id !== id));
  }
  const handleDone = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, isCompleted: true } : task
      )
    );
  };
  
  return (
    <main className="todo-app">
      <h1>My To-Do List</h1>
      <form className="task-form" onSubmit={handleSubmit}>
        <input
          className="task-input"
          value={newTask}
          onChange={(event) => setNewTask(event.target.value)}
          placeholder="Add New Items..."
          aria-label="New task"
        />
        <button className="add-button" type="submit">Add</button>
      </form>
      <ul className="task-list">
        {tasks.map(task => (
          <li className="task-item" key={task.id}>
            <span className={`task-title ${task.isCompleted ? 'completed' : ''}`}>
              {task.title}
            </span>
            <div className="task-actions">
              <button
                className="done-button"
                type="button"
                onClick={() => handleDone(task.id)}
                disabled={task.isCompleted}
              >
                Done
              </button>
              <button
                className="delete-button"
                type="button"
                onClick={() => handleDelete(task.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;