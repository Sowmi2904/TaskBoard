import React, { useEffect, useState } from 'react';
import API from '../api/client';

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  const fetchTasks = async () => {
    const res = await API.get('/tasks');
    setTasks(res.data);
  };

  useEffect(()=>{ fetchTasks(); }, []);

  const createTask = async (e) => {
    e.preventDefault();
    if (!title) return;
    const res = await API.post('/tasks', { title });
    setTitle('');
    setTasks(prev=>[res.data, ...prev]);
  };

  const toggle = async (t) => {
    const res = await API.put(`/tasks/${t._id}`, { isCompleted: !t.isCompleted });
    setTasks(prev => prev.map(x => x._id===res.data._id ? res.data : x));
  };

  const remove = async (id) => {
    await API.delete(`/tasks/${id}`);
    setTasks(prev => prev.filter(t=>t._id !== id));
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="text-xl mb-2">Your Tasks</h3>
      <form onSubmit={createTask} className="flex gap-2 mb-4">
        <input className="flex-1 p-2 border rounded" value={title} onChange={e=>setTitle(e.target.value)} placeholder="New task..." />
        <button className="bg-blue-600 text-white px-4 rounded">Add</button>
      </form>

      <ul>
        {tasks.map(t => (
          <li key={t._id} className="flex justify-between items-center py-2 border-b">
            <div>
              <input type="checkbox" checked={t.isCompleted} onChange={()=>toggle(t)} />
              <span className={`ml-2 ${t.isCompleted ? 'line-through text-gray-500':''}`}>{t.title}</span>
            </div>
            <div className="flex gap-2">
              <button onClick={()=>remove(t._id)} className="text-red-500 text-sm">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
