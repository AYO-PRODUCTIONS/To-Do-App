import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [darkMode, setDarkMode] = useState(true);
  const firstRender = useRef(true);

  // Load tasks from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('tasks'));
    if (saved) {
      console.log('✅ Loaded from localStorage:', saved);
      setTasks(saved);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    console.log('💾 Saving to localStorage:', tasks);
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Dark Mode Toggle
  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [darkMode]);

  // Add new task
  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;

    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setInput('');
  };

  // Toggle complete status
  const toggleComplete = (id) => {
    const updated = tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updated);
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const uncompletedCount = tasks.length - completedCount;

  return (
    <div className="min-h-screen text-gray-900 bg-gray-200 dark:bg-gray-900 dark:text-white transition-colors duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center md:px-20 px-5 py-6 gap-4 bg-gray-200 dark:bg-gray-900 transition">
        <div className="text-3xl sm:text-4xl font-extrabold text-blue-600 dark:text-blue-400 tracking-wide text-center sm:text-left">
          🚀 To-Do APP
        </div>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-blue-500 text-white dark:text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition w-full md:w-auto"
        >
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>

      {/* Divider */}
      <hr className="border-blue-600 dark:border-blue-400 max-w-[90%] mx-auto my-6" />

      {/* Input Section */}
      <div className="max-w-2xl mx-auto mt-6 px-4">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new task..."
            className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 transition px-5 py-3 rounded-lg text-white font-semibold"
          >
            Add
          </button>
        </form>

        {/* Task List */}
        <div className="max-w-2xl mx-auto mt-6 px-4">
          {tasks.length === 0 ? (
            <p className="text-center text-gray-400">No tasks added yet.</p>
          ) : (
            <ul className="space-y-2">
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className={`flex justify-between items-center px-4 py-3 rounded-lg shadow-sm transition-all
                    ${task.completed ? 'bg-green-100 dark:bg-green-800/30' : 'bg-gray-100 dark:bg-gray-700'}
                  `}
                >
                  <span
                    className={`transition font-medium ${
                      task.completed ? 'line-through text-gray-400 opacity-70' : ''
                    }`}
                  >
                    {task.text}
                  </span>
                  <div className="flex gap-2 items-center">
                    <button
                      onClick={() => toggleComplete(task.id)}
                      className={`text-sm font-bold px-3 py-1 rounded-md
                        ${
                          task.completed
                            ? 'bg-yellow-400 text-black hover:bg-yellow-500'
                            : 'bg-green-500 text-white hover:bg-green-600'
                        }
                      `}
                    >
                      {task.completed ? 'Undo' : 'Complete'}
                    </button>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-red-500 hover:text-red-700 text-xl"
                    >
                      🗑️
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Task Summary */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-10 px-6 mt-12 pb-12">
        <div className="bg-gray-100 dark:bg-gray-700 p-8 rounded-xl shadow-lg w-full max-w-md text-center">
          <h2 className="text-xl font-semibold text-green-600 dark:text-green-400 mb-2">✅ Completed</h2>
          <p className="text-gray-700 dark:text-gray-300">
            You’ve completed {completedCount} {completedCount === 1 ? 'task' : 'tasks'}.
          </p>
        </div>
        <div className="bg-gray-100 dark:bg-gray-700 p-8 rounded-xl shadow-lg w-full max-w-md text-center">
          <h2 className="text-xl font-semibold text-red-600 dark:text-red-400 mb-2">⏳ Remaining</h2>
          <p className="text-gray-700 dark:text-gray-300">
            You have {uncompletedCount} more {uncompletedCount === 1 ? 'task' : 'tasks'} to go.
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
