import React, { useState } from 'react';

export default function Documents() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [result, setResult] = useState(null);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    
    setUploading(true);
    setMessage('Uploading and indexing...');
    setResult(null);
    
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('http://127.0.0.1:8000/api/documents/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      
      if (res.ok) {
        setResult(data);
        setMessage('Document indexed successfully!');
        setFile(null);
      } else {
        setMessage(data.detail || 'Upload failed');
      }
    } catch (err) {
      setMessage('Upload failed. Is the backend running?');
    }
    setUploading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Document Library</h1>
        <p style={styles.subtitle}>Upload PDFs to build your AI knowledge base for RAG queries.</p>
      </div>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>📄 Upload New Document</h2>
        <form onSubmit={handleUpload}>
          <div 
            style={styles.dropzone}
            onDragOver={(e) => { e.preventDefault(); e.currentTarget.style.borderColor = '#6366f1'; }}
            onDragLeave={(e) => { e.currentTarget.style.borderColor = '#475569'; }}
            onDrop={(e) => {
              e.preventDefault();
              e.currentTarget.style.borderColor = '#475569';
              if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]);
            }}
          >
            <input 
              type="file" 
              accept=".pdf" 
              onChange={(e) => setFile(e.target.files[0])}
              style={styles.fileInput}
            />
            <p style={styles.dropIcon}>📁</p>
            <p style={styles.dropText}>
              {file ? file.name : 'Drag & drop a PDF here, or click to browse'}
            </p>
            <p style={styles.dropHint}>PDF files only • Max 50MB</p>
          </div>
          
          <button 
            type="submit" 
            disabled={uploading || !file} 
            style={{
              ...styles.button,
              opacity: (uploading || !file) ? 0.5 : 1
            }}
          >
            {uploading ? '⏳ Processing...' : '⬆️ Upload & Index'}
          </button>
        </form>
        
        {message && (
          <p style={{
            ...styles.message,
            color: result ? '#22c55e' : '#ef4444'
          }}>
            {message}
          </p>
        )}

        {result && (
          <div style={styles.resultCard}>
            <h3 style={styles.resultTitle}>Document Indexed</h3>
            <div style={styles.resultGrid}>
              <div style={styles.resultItem}>
                <span style={styles.resultLabel}>Filename</span>
                <span style={styles.resultValue}>{result.filename}</span>
              </div>
              <div style={styles.resultItem}>
                <span style={styles.resultLabel}>Pages</span>
                <span style={styles.resultValue}>{result.page_count}</span>
              </div>
              <div style={styles.resultItem}>
                <span style={styles.resultLabel}>Chunks</span>
                <span style={styles.resultValue}>{result.chunk_count}</span>
              </div>
              <div style={styles.resultItem}>
                <span style={styles.resultLabel}>Status</span>
                <span style={{...styles.resultValue, color: '#22c55e'}}>✅ Ready</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>📚 Indexed Documents</h2>
        <div style={styles.emptyState}>
          <p style={styles.emptyIcon}>📭</p>
          <p style={styles.emptyText}>No documents indexed yet.</p>
          <p style={styles.emptyHint}>Upload a PDF above to get started with RAG queries.</p>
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
  dropzone: {
    border: '2px dashed #475569',
    borderRadius: '12px',
    padding: '40px',
    textAlign: 'center',
    position: 'relative',
    cursor: 'pointer',
    transition: 'border-color 0.2s',
    backgroundColor: '#0f172a'
  },
  fileInput: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    opacity: 0,
    cursor: 'pointer'
  },
  dropIcon: {
    fontSize: '48px',
    margin: '0 0 12px 0'
  },
  dropText: {
    fontSize: '16px',
    color: '#e2e8f0',
    margin: '0 0 8px 0',
    fontWeight: '500'
  },
  dropHint: {
    fontSize: '13px',
    color: '#64748b',
    margin: 0
  },
  button: {
    marginTop: '16px',
    padding: '12px 24px',
    backgroundColor: '#6366f1',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    width: '100%',
    transition: 'background-color 0.2s'
  },
  message: {
    marginTop: '16px',
    padding: '12px',
    borderRadius: '8px',
    backgroundColor: '#0f172a',
    textAlign: 'center',
    fontWeight: '500'
  },
  resultCard: {
    marginTop: '16px',
    padding: '16px',
    backgroundColor: '#0f172a',
    borderRadius: '8px',
    border: '1px solid #22c55e'
  },
  resultTitle: {
    margin: '0 0 12px 0',
    fontSize: '14px',
    color: '#22c55e',
    fontWeight: '600'
  },
  resultGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '16px'
  },
  resultItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  resultLabel: {
    fontSize: '12px',
    color: '#64748b',
    textTransform: 'uppercase'
  },
  resultValue: {
    fontSize: '14px',
    color: '#e2e8f0',
    fontWeight: '500'
  },
  emptyState: {
    textAlign: 'center',
    padding: '40px'
  },
  emptyIcon: {
    fontSize: '48px',
    margin: '0 0 12px 0'
  },
  emptyText: {
    fontSize: '16px',
    color: '#94a3b8',
    margin: '0 0 8px 0'
  },
  emptyHint: {
    fontSize: '13px',
    color: '#64748b',
    margin: 0
  }
};
