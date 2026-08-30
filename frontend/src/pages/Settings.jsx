import React, { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

export default function Settings() {
  const [backendStatus, setBackendStatus] = useState('checking');
  const [backendUrl] = useState(API_URL);

  useEffect(() => {
    checkBackend();
  }, []);

  const checkBackend = async () => {
    try {
      const res = await fetch(`${API_URL}/health`);
      if (res.ok) {
        setBackendStatus('online');
      } else {
        setBackendStatus('error');
      }
    } catch {
      setBackendStatus('offline');
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Settings</h1>
        <p style={styles.subtitle}>Configure your AI Research Assistant.</p>
      </div>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>🔌 Backend Connection</h2>
        <div style={styles.settingRow}>
          <div>
            <p style={styles.settingLabel}>Backend URL</p>
            <p style={styles.settingValue}>{backendUrl}</p>
          </div>
          <div style={styles.statusBadge}>
            <span style={{
              ...styles.statusDot,
              backgroundColor: backendStatus === 'online' ? '#22c55e' : 
                               backendStatus === 'error' ? '#f59e0b' : '#ef4444'
            }} />
            <span style={styles.statusText}>
              {backendStatus === 'online' ? 'Connected' :
               backendStatus === 'error' ? 'Error' :
               backendStatus === 'checking' ? 'Checking...' : 'Offline'}
            </span>
          </div>
        </div>
        <button style={styles.refreshBtn} onClick={checkBackend}>
          🔄 Check Connection
        </button>
      </div>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>⚙️ Research Defaults</h2>
        <div style={styles.settingsList}>
          <div style={styles.settingItem}>
            <span style={styles.settingItemLabel}>Default Research Depth</span>
            <span style={styles.settingItemValue}>Standard</span>
          </div>
          <div style={styles.settingItem}>
            <span style={styles.settingItemLabel}>Default Max Sources</span>
            <span style={styles.settingItemValue}>5</span>
          </div>
          <div style={styles.settingItem}>
            <span style={styles.settingItemLabel}>Embedding Provider</span>
            <span style={styles.settingItemValue}>Local (sentence-transformers)</span>
          </div>
        </div>
      </div>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>🤖 LLM Configuration</h2>
        <div style={styles.settingsList}>
          <div style={styles.settingItem}>
            <span style={styles.settingItemLabel}>Provider</span>
            <span style={styles.settingItemValue}>Google Gemini</span>
          </div>
          <div style={styles.settingItem}>
            <span style={styles.settingItemLabel}>Model</span>
            <span style={styles.settingItemValue}>gemini-2.5-flash</span>
          </div>
          <div style={styles.settingItem}>
            <span style={styles.settingItemLabel}>API Key</span>
            <span style={styles.settingItemValue}>••••••••</span>
          </div>
        </div>
      </div>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>ℹ️ Application Info</h2>
        <div style={styles.settingsList}>
          <div style={styles.settingItem}>
            <span style={styles.settingItemLabel}>Version</span>
            <span style={styles.settingItemValue}>3.0.0</span>
          </div>
          <div style={styles.settingItem}>
            <span style={styles.settingItemLabel}>Frontend</span>
            <span style={styles.settingItemValue}>React + Vite</span>
          </div>
          <div style={styles.settingItem}>
            <span style={styles.settingItemLabel}>Backend</span>
            <span style={styles.settingItemValue}>FastAPI + Python</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    gap: '24px',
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
  card: {
    backgroundColor: '#1e293b',
    border: '1px solid #334155',
    borderRadius: '12px',
    padding: '24px'
  },
  cardTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '20px',
    marginTop: 0,
    color: '#f1f5f9'
  },
  settingRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px'
  },
  settingLabel: {
    fontSize: '14px',
    color: '#94a3b8',
    margin: '0 0 4px 0'
  },
  settingValue: {
    fontSize: '14px',
    color: '#e2e8f0',
    fontWeight: '500',
    margin: 0,
    fontFamily: 'monospace'
  },
  statusBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    backgroundColor: '#0f172a',
    borderRadius: '20px',
    border: '1px solid #334155'
  },
  statusDot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%'
  },
  statusText: {
    fontSize: '14px',
    color: '#e2e8f0',
    fontWeight: '500'
  },
  refreshBtn: {
    padding: '10px 20px',
    backgroundColor: '#334155',
    color: '#e2e8f0',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    cursor: 'pointer',
    fontWeight: '500'
  },
  settingsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1px'
  },
  settingItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px',
    backgroundColor: '#0f172a',
    borderBottom: '1px solid #1e293b'
  },
  settingItemLabel: {
    fontSize: '14px',
    color: '#94a3b8'
  },
  settingItemValue: {
    fontSize: '14px',
    color: '#e2e8f0',
    fontWeight: '500'
  }
};
