"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'bot', text: 'Hi! I am the NextGen Virtual Assistant. How can I help you today?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(() => Math.random().toString(36).substring(7));

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || loading) return;
    
    const text = inputValue;
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text }]);
    setInputValue('');
    setLoading(true);
    
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, sessionId })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { id: Date.now(), sender: 'bot', text: data.response }]);
    } catch (e) {
      setMessages(prev => [...prev, { id: Date.now(), sender: 'bot', text: "Error connecting to server." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-col animate-fade-in" style={{ height: '100vh', display: 'flex' }}>
      <header className="glass-panel" style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '0 0 24px 24px', margin: '0 20px', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>N</div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: '600' }}>Virtual Assistant</h2>
        </div>
        <Link href="/" className="btn-secondary" style={{ padding: '8px 16px', fontSize: '12px' }}>Exit</Link>
      </header>

      <main style={{ flex: 1, overflowY: 'auto', padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
        {messages.map(msg => (
          <div key={msg.id} style={{ alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '70%', animation: 'fadeIn 0.3s ease-out' }}>
            <div className="glass-panel" style={{ 
              padding: '16px 24px', 
              borderRadius: msg.sender === 'user' ? '24px 24px 0 24px' : '24px 24px 24px 0',
              background: msg.sender === 'user' ? 'rgba(59, 130, 246, 0.2)' : 'var(--glass-bg)',
              border: `1px solid ${msg.sender === 'user' ? 'rgba(59, 130, 246, 0.3)' : 'var(--glass-border)'}`
            }}>
              <p style={{ lineHeight: '1.5', fontSize: '15px', whiteSpace: 'pre-wrap' }}>{msg.text}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ alignSelf: 'flex-start' }} className="glass-panel">
            <p style={{ padding: '16px 24px' }}>Thinking...</p>
          </div>
        )}
      </main>

      <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
        <form onSubmit={handleSend} className="glass-panel" style={{ display: 'flex', padding: '10px', borderRadius: '40px', gap: '10px' }}>
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your message..." 
            style={{ flex: 1, background: 'transparent', border: 'none', color: 'white', padding: '0 20px', fontSize: '16px', outline: 'none' }} 
            disabled={loading}
          />
          <button type="submit" disabled={loading} className="btn-primary" style={{ padding: '10px 24px' }}>Send</button>
        </form>
      </div>
    </div>
  );
}
