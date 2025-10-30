import React, { useEffect, useState } from 'react';
import API from '../api/client';
import TaskList from '../components/TaskList';
import Chat from '../components/Chat';

export default function Dashboard({ user, setUser }) {
  const [tab, setTab] = useState('tasks');

  const logout = () => {
    localStorage.removeItem('token'); localStorage.removeItem('user');
    setUser(null); window.location.href = '/login';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col">
      {/* Navbar */}
      <nav className="bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-10">
        <div className="text-2xl font-bold text-blue-600 tracking-wide">TaskBoard</div>
        <div className="flex items-center gap-4">
          <div className="text-gray-700 font-medium">{user?.name}</div>
          <button
            onClick={logout}
            className="text-sm bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-all"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex flex-1 flex-col md:flex-row p-6 gap-6">
        {/* Sidebar */}
        <div className="bg-white shadow-lg rounded-xl p-6 md:w-1/4 flex flex-col gap-3">
          <button
            onClick={() => setTab('tasks')}
            className={`py-2 px-4 rounded-lg text-left font-medium transition-all ${
              tab === 'tasks'
                ? 'bg-blue-600 text-white shadow-md'
                : 'hover:bg-blue-100 text-gray-700'
            }`}
          >
            📋 Tasks
          </button>
          <button
            onClick={() => setTab('chat')}
            className={`py-2 px-4 rounded-lg text-left font-medium transition-all ${
              tab === 'chat'
                ? 'bg-blue-600 text-white shadow-md'
                : 'hover:bg-blue-100 text-gray-700'
            }`}
          >
            💬 Chat
          </button>
          <button
            onClick={() => setTab('profile')}
            className={`py-2 px-4 rounded-lg text-left font-medium transition-all ${
              tab === 'profile'
                ? 'bg-blue-600 text-white shadow-md'
                : 'hover:bg-blue-100 text-gray-700'
            }`}
          >
            👤 Profile
          </button>
        </div>

        {/* Main Panel */}
        <div className="flex-1 bg-white rounded-xl shadow-lg p-6">
          {tab === 'tasks' && <TaskList />}
          {tab === 'chat' && <Chat user={user} />}
          {tab === 'profile' && (
            <div>
              <h3 className="text-2xl font-semibold text-blue-700 mb-4">Profile</h3>
              <div className="space-y-3">
                <p className="text-gray-700">
                  <span className="font-semibold">Name:</span> {user?.name}
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">Email:</span> {user?.email}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}






