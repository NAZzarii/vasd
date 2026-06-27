import React, { useState, useEffect } from 'react';

const styles = `
  .app-wrapper { max-width: 600px; margin: 40px auto; font-family: sans-serif; }
  .auth-box { border: 1px solid #ccc; padding: 20px; border-radius: 8px; text-align: center; }
  .input-field { display: block; width: 100%; padding: 10px; margin: 10px 0; box-sizing: border-box; }
  .btn { padding: 10px 15px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; }
  .btn-danger { background: #dc3545; }
  .btn-small { padding: 5px 10px; font-size: 12px; margin-left: 5px; }
  .header { display: flex; justify-content: space-between; align-items: center; }
  .task-form { background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
  .row { display: flex; gap: 10px; margin-bottom: 10px; }
  .row > * { flex: 1; }
  .filters { display: flex; gap: 10px; margin-bottom: 20px; }
  .filter-btn { padding: 5px 10px; border: 1px solid #007bff; background: white; cursor: pointer; border-radius: 4px; }
  .filter-btn.active { background: #007bff; color: white; }
  .task-item { display: flex; justify-content: space-between; align-items: center; padding: 10px; border: 1px solid #eee; margin-bottom: 10px; border-radius: 4px; }
  .task-item.completed { opacity: 0.6; text-decoration: line-through; }
  .task-info span { display: inline-block; padding: 3px 8px; border-radius: 12px; font-size: 12px; margin-left: 10px; background: #e9ecef; }
  .priority-high { background: #ffeeba !important; color: #856404; }
  .priority-medium { background: #b8daff !important; color: #004085; }
  .priority-low { background: #c3e6cb !important; color: #155724; }
`;

export default function App() {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState('');

  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const [category, setCategory] = useState('Робота');
  const [priority, setPriority] = useState('Середній');
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState('Всі');

  useEffect(() => {
    const savedUser = localStorage.getItem('taskUser');
    if (savedUser) setUser(savedUser);
    
    const savedTasks = JSON.parse(localStorage.getItem('taskData')) || [];
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('taskData', JSON.stringify(tasks));
  }, [tasks, user]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim()) {
      setUser(username);
      localStorage.setItem('taskUser', username);
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('taskUser');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    if (editId) {
      setTasks(tasks.map(t => t.id === editId ? { ...t, text, category, priority } : t));
      setEditId(null);
    } else {
      const newTask = {
        id: Date.now(),
        text,
        category,
        priority,
        completed: false
      };
      setTasks([...tasks, newTask]);
    }
    setText('');
  };

  const handleEdit = (task) => {
    setEditId(task.id);
    setText(task.text);
    setCategory(task.category);
    setPriority(task.priority);
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const getPriorityClass = (level) => {
    if (level === 'Високий') return 'priority-high';
    if (level === 'Середній') return 'priority-medium';
    return 'priority-low';
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'Активні') return !task.completed;
    if (filter === 'Виконані') return task.completed;
    return true;
  });

  if (!user) {
    return (
      <div className="app-wrapper">
        <style>{styles}</style>
        <div className="auth-box">
          <h2>Вхід у Task Manager</h2>
          <form onSubmit={handleLogin}>
            <input 
              className="input-field" 
              type="text" 
              placeholder="Введіть ваше ім'я" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
            />
            <button className="btn" type="submit">Увійти</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <style>{styles}</style>
      
      <div className="header">
        <h2>Привіт, {user}!</h2>
        <button className="btn btn-danger" onClick={handleLogout}>Вийти</button>
      </div>

      <form className="task-form" onSubmit={handleSubmit}>
        <input 
          className="input-field" 
          type="text" 
          placeholder="Що потрібно зробити?" 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
        />
        <div className="row">
          <select className="input-field" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Робота">Робота</option>
            <option value="Навчання">Навчання</option>
            <option value="Особисте">Особисте</option>
            <option value="Дім">Дім</option>
          </select>
          <select className="input-field" value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="Високий">Високий пріоритет</option>
            <option value="Середній">Середній пріоритет</option>
            <option value="Низький">Низький пріоритет</option>
          </select>
        </div>
        <button className="btn" type="submit">
          {editId ? 'Зберегти зміни' : 'Додати задачу'}
        </button>
      </form>

      <div className="filters">
        {['Всі', 'Активні', 'Виконані'].map(f => (
          <button 
            key={f} 
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="task-list">
        {filteredTasks.length === 0 ? <p>Задач немає</p> : filteredTasks.map(task => (
          <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
            <div className="task-info">
              <input 
                type="checkbox" 
                checked={task.completed} 
                onChange={() => toggleComplete(task.id)} 
                style={{ marginRight: '10px' }}
              />
              <strong>{task.text}</strong>
              <span>{task.category}</span>
              <span className={getPriorityClass(task.priority)}>{task.priority}</span>
            </div>
            <div>
              <button className="btn btn-small" onClick={() => handleEdit(task)}>Редаг</button>
              <button className="btn btn-danger btn-small" onClick={() => handleDelete(task.id)}>Вид</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
