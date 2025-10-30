import React, { useEffect, useState, useRef } from 'react';
import API from '../api/client';
import { io } from 'socket.io-client';

export default function Chat({ user }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const socketRef = useRef();

  useEffect(() => {
    const fetch = async () => {
      const res = await API.get('/messages');
      setMessages(res.data);
    };
    fetch();

    
    socketRef.current = io(import.meta.env.VITE_API_WS || 'http://localhost:5000', {
      transports: ['websocket']
    });

    socketRef.current.on('newMessage', (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    return () => socketRef.current.disconnect();
  }, []);

  const send = async (e) => {
    e.preventDefault();
    if (!text) return;
    const payload = { message: text, userName: user.name };
    
    socketRef.current.emit('sendMessage', { userId: user.id, userName: user.name, message: text });
    setText('');
  };

  return (
    <div className="bg-white p-4 rounded shadow flex flex-col h-[60vh]">
      <div className="flex-1 overflow-auto mb-2">
        {messages.map(m => (
          <div key={m._id} className="mb-2">
            <div className="text-sm text-gray-600">{m.userName} <span className="text-xs text-gray-400 ml-2">{new Date(m.timestamp).toLocaleTimeString()}</span></div>
            <div>{m.message}</div>
          </div>
        ))}
      </div>

      <form onSubmit={send} className="flex gap-2">
        <input className="flex-1 p-2 border rounded" value={text} onChange={e=>setText(e.target.value)} placeholder="Say something..." />
        <button className="bg-blue-600 text-white px-4 rounded">Send</button>
      </form>
    </div>
  );
}
