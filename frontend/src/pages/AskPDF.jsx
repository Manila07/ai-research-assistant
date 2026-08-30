import React, { useState } from 'react';

export default function AskPDF() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim() || loading) return;

    const userMessage = query.trim();
    setQuery('');
    setError('');
    
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const res = await fetch('http://127.0.0.1:8000/api/rag/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userMessage, top_k: 5 })
      });

      const data = await res.json();

      if (res.ok) {
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: data.answer,
          sourcesUsed: data.sources_used 
        }]);
      } else {
        setError(data.detail || 'Failed to get answer');
      }
    } catch (err) {
      setError('Failed to connect. Is the backend running?');
    }
    setLoading(false);
  };

  const exampleQuestions = [
    "What are the key findings of this paper?",
    "What methodology was used?",
    "What are the main contributions?",
    "What limitations are mentioned?"
  ];

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Ask Your Documents</h1>
        <p style={styles.subtitle}>Query your indexed research papers using AI-powered RAG.</p>
      </div>

      {messages.length === 0 && (
        <div style={styles.examplesCard}>
          <h3 style={styles.examplesTitle}>💡 Try asking</h3>
          <div style={styles.examplesGrid}>
            {exampleQuestions.map((q, i) => (
              <button
                key={i}
                style={styles.exampleBtn}
                onClick={() => setQuery(q)}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      <div style={styles.chatArea}>
        {messages.map((msg, i) => (
          <div key={i} style={{
            ...styles.messageBubble,
            alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
            backgroundColor: msg.role === 'user' ? '#6366f1' : '#1e293b',
            maxWidth: '80%'
          }}>
            <p style={styles.messageText}>{msg.content}</p>
            {msg.sourcesUsed && (
              <p style={styles.sourcesInfo}>📚 Based on {msg.sourcesUsed} sources</p>
            )}
          </div>
        ))}

        {loading && (
          <div style={{...styles.messageBubble, alignSelf: 'flex-start', backgroundColor: '#1e293b'}}>
            <p style={styles.messageText}>🤔 Thinking...</p>
          </div>
        )}

        {error && (
          <div style={styles.errorBox}>
            ⚠️ {error}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} style={styles.inputArea}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask a question about your documents..."
          style={styles.input}
          disabled={loading}
        />
        <button 
          type="submit" 
          disabled={loading || !query.trim()}
          style={{
            ...styles.sendBtn,
            opacity: (loading || !query.trim()) ? 0.5 : 1
          }}
        >
          {loading ? '⏳' : '→'}
        </button>
      </form>
    </div>
  );
}

const styles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    gap: '16px',
    color: '#f8fafc'
  },
  header: {
    flexShrink: 0
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    margin: '0 0 8px 0',
    color: '#f1f5f9'
  },
  subtitle: {
    color: '#94a3b8',
    margin: 0,
    fontSize: '15px'
  },
  examplesCard: {
    backgroundColor: '#1e293b',
    border: '1px solid #334155',
    borderRadius: '12px',
    padding: '20px',
    flexShrink: 0
  },
  examplesTitle: {
    margin: '0 0 16px 0',
    fontSize: '16px',
    fontWeight: '600',
    color: '#e2e8f0'
  },
  examplesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '12px'
  },
  exampleBtn: {
    padding: '12px 16px',
    backgroundColor: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '8px',
    color: '#e2e8f0',
    fontSize: '14px',
    textAlign: 'left',
    cursor: 'pointer',
    transition: 'border-color 0.2s'
  },
  chatArea: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    overflow: 'auto',
    padding: '16px 0',
    minHeight: '200px'
  },
  messageBubble: {
    padding: '16px',
    borderRadius: '12px',
    border: '1px solid #334155'
  },
  messageText: {
    margin: 0,
    fontSize: '15px',
    lineHeight: 1.6,
    color: '#e2e8f0'
  },
  sourcesInfo: {
    margin: '8px 0 0 0',
    fontSize: '12px',
    color: '#94a3b8'
  },
  errorBox: {
    padding: '12px 16px',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid #ef4444',
    borderRadius: '8px',
    color: '#fca5a5',
    fontSize: '14px'
  },
  inputArea: {
    display: 'flex',
    gap: '12px',
    flexShrink: 0,
    padding: '16px 0',
    borderTop: '1px solid #334155'
  },
  input: {
    flex: 1,
    padding: '14px 16px',
    backgroundColor: '#1e293b',
    border: '1px solid #334155',
    borderRadius: '8px',
    color: '#f8fafc',
    fontSize: '15px',
    outline: 'none'
  },
  sendBtn: {
    padding: '14px 24px',
    backgroundColor: '#6366f1',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '18px',
    cursor: 'pointer',
    fontWeight: '600'
  }
};
