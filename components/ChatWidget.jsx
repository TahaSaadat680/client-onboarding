"use client";
import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';

const INITIAL_MESSAGES = [
  { id: 1, sender: 'bot', text: 'Hi! I am the SourceKode Virtual Assistant. How can I help you today?' }
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(() => Math.random().toString(36).substring(7));
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    // Clear chat and reset session when closed
    setMessages(INITIAL_MESSAGES);
    setInputValue('');
    setSessionId(Math.random().toString(36).substring(7));
  };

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
    <>
      {/* Fixed wrapper that never overlaps page content */}
      <div className="cw-wrapper">
        {/* Chat Window */}
        {isOpen && (
          <div className="cw-window glass-panel">
            {/* Header */}
            <div className="cw-header">
              <div className="cw-header-title">
                <div className="cw-avatar">
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="cw-title">Virtual Assistant</h3>
                  <span className="cw-status">● Online</span>
                </div>
              </div>
              <button onClick={handleClose} className="cw-close-btn" title="Close & clear chat">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="cw-messages">
              {messages.map(msg => (
                <div key={msg.id} className={`cw-bubble ${msg.sender === 'user' ? 'cw-user' : 'cw-bot'}`}>
                  <p>{msg.text}</p>
                </div>
              ))}
              {loading && (
                <div className="cw-bubble cw-bot cw-typing">
                  <div className="cw-dot"></div>
                  <div className="cw-dot"></div>
                  <div className="cw-dot"></div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="cw-input-area">
              <form onSubmit={handleSend} className="cw-form">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message..."
                  className="cw-input"
                  disabled={loading}
                  autoFocus
                />
                <button
                  type="submit"
                  disabled={loading || !inputValue.trim()}
                  className="cw-send-btn"
                >
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Floating Trigger Button */}
        <button
          onClick={() => setIsOpen(o => !o)}
          className="cw-fab"
          aria-label="Toggle Virtual Assistant"
        >
          {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        </button>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        /* ─── Container ─────────────────────────────── */
        .cw-wrapper {
          position: fixed;
          bottom: 28px;
          right: 28px;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 12px;
          /* Ensure it never bleeds into the page layout */
          pointer-events: none;
        }
        .cw-wrapper > * {
          pointer-events: auto;
        }

        /* ─── Chat Window ────────────────────────────── */
        .cw-window {
          width: 360px;
          height: 520px;
          max-height: calc(100vh - 120px);
          display: flex;
          flex-direction: column;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 24px 48px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255,255,255,0.06);
          background: rgba(10, 10, 20, 0.92);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          animation: cw-slide-up 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        @keyframes cw-slide-up {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to   { opacity: 1; transform: translateY(0)   scale(1); }
        }

        /* ─── Header ─────────────────────────────────── */
        .cw-header {
          padding: 14px 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.1));
          border-bottom: 1px solid rgba(255,255,255,0.08);
          flex-shrink: 0;
        }
        .cw-header-title {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .cw-avatar {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }
        .cw-title {
          font-size: 14px;
          font-weight: 700;
          margin: 0;
          color: white;
          line-height: 1;
        }
        .cw-status {
          font-size: 11px;
          color: #34d399;
          letter-spacing: 0.02em;
        }
        .cw-close-btn {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: #9ca3af;
          cursor: pointer;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .cw-close-btn:hover { background: rgba(255,255,255,0.12); color: white; }

        /* ─── Messages ───────────────────────────────── */
        .cw-messages {
          flex: 1;
          overflow-y: auto;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          scrollbar-width: thin;
          scrollbar-color: rgba(255,255,255,0.1) transparent;
        }
        .cw-messages::-webkit-scrollbar { width: 4px; }
        .cw-messages::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }

        .cw-bubble {
          max-width: 82%;
          padding: 10px 14px;
          font-size: 14px;
          line-height: 1.55;
          white-space: pre-wrap;
          word-break: break-word;
          animation: cw-bubble-in 0.2s ease;
        }
        @keyframes cw-bubble-in {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .cw-user {
          align-self: flex-end;
          background: linear-gradient(135deg, rgba(59,130,246,0.25), rgba(139,92,246,0.2));
          border: 1px solid rgba(59,130,246,0.35);
          color: #dbeafe;
          border-radius: 18px 18px 4px 18px;
        }
        .cw-bot {
          align-self: flex-start;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          color: #e5e7eb;
          border-radius: 18px 18px 18px 4px;
        }

        /* ─── Typing indicator ───────────────────────── */
        .cw-typing {
          display: flex;
          gap: 5px;
          align-items: center;
          padding: 12px 16px;
        }
        .cw-dot {
          width: 6px; height: 6px;
          background: #6b7280;
          border-radius: 50%;
          animation: cw-bounce 1.3s infinite ease-in-out both;
        }
        .cw-dot:nth-child(1) { animation-delay: -0.32s; }
        .cw-dot:nth-child(2) { animation-delay: -0.16s; }
        @keyframes cw-bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }

        /* ─── Input ──────────────────────────────────── */
        .cw-input-area {
          padding: 12px 14px;
          background: rgba(0,0,0,0.3);
          border-top: 1px solid rgba(255,255,255,0.07);
          flex-shrink: 0;
        }
        .cw-form {
          position: relative;
          display: flex;
          align-items: center;
        }
        .cw-input {
          width: 100%;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 11px 44px 11px 14px;
          border-radius: 28px;
          color: white;
          font-size: 14px;
          outline: none;
          transition: border-color 0.25s, background 0.25s;
        }
        .cw-input::placeholder { color: rgba(255,255,255,0.3); }
        .cw-input:focus {
          border-color: rgba(59,130,246,0.5);
          background: rgba(255,255,255,0.09);
        }
        .cw-send-btn {
          position: absolute;
          right: 7px;
          width: 30px; height: 30px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          border: none;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.2s;
        }
        .cw-send-btn:hover:not(:disabled) { transform: scale(1.1); }
        .cw-send-btn:disabled { opacity: 0.35; cursor: not-allowed; }

        /* ─── FAB Button ─────────────────────────────── */
        .cw-fab {
          width: 58px; height: 58px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          border: 1px solid rgba(255,255,255,0.15);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(59,130,246,0.45);
          transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s;
        }
        .cw-fab:hover {
          transform: scale(1.08);
          box-shadow: 0 12px 32px rgba(139,92,246,0.55);
        }

        /* ─── Mobile ─────────────────────────────────── */
        @media (max-width: 480px) {
          .cw-wrapper { bottom: 16px; right: 16px; }
          .cw-window {
            width: calc(100vw - 32px);
            max-height: calc(100vh - 120px);
          }
        }
      `}} />
    </>
  );
}
