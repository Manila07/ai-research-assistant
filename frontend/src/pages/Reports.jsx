import React from 'react';

export default function Reports() {
  const reports = [];

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Research Reports</h1>
        <p style={styles.subtitle}>Access your generated research reports and summaries.</p>
      </div>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>📊 Your Reports</h2>
        
        {reports.length === 0 ? (
          <div style={styles.emptyState}>
            <p style={styles.emptyIcon}>📋</p>
            <p style={styles.emptyText}>No reports yet</p>
            <p style={styles.emptyHint}>
              Complete a research query to generate your first report.
            </p>
          </div>
        ) : (
          <div style={styles.list}>
            {reports.map((report, i) => (
              <div key={i} style={styles.reportItem}>
                <div style={styles.reportInfo}>
                  <h3 style={styles.reportTitle}>{report.topic}</h3>
                  <p style={styles.reportMeta}>{report.date} • {report.sources} sources</p>
                </div>
                <button style={styles.viewBtn}>View</button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>ℹ️ About Reports</h2>
        <p style={styles.infoText}>
          Research reports are automatically generated when you complete a web research query.
          Each report includes an executive summary, key findings, detailed analysis, and
          properly cited sources.
        </p>
        <div style={styles.tipsList}>
          <p style={styles.tipItem}>• Reports are generated using AI analysis</p>
          <p style={styles.tipItem}>• All sources are cited with numbered references</p>
          <p style={styles.tipItem}>• You can copy or export reports from the Research page</p>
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
  emptyState: {
    textAlign: 'center',
    padding: '48px'
  },
  emptyIcon: {
    fontSize: '48px',
    margin: '0 0 12px 0'
  },
  emptyText: {
    fontSize: '18px',
    color: '#94a3b8',
    margin: '0 0 8px 0',
    fontWeight: '500'
  },
  emptyHint: {
    fontSize: '14px',
    color: '#64748b',
    margin: 0
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  reportItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px',
    backgroundColor: '#0f172a',
    borderRadius: '8px',
    border: '1px solid #334155'
  },
  reportInfo: {
    flex: 1
  },
  reportTitle: {
    margin: '0 0 4px 0',
    fontSize: '16px',
    fontWeight: '600',
    color: '#f1f5f9'
  },
  reportMeta: {
    margin: 0,
    fontSize: '13px',
    color: '#64748b'
  },
  viewBtn: {
    padding: '8px 16px',
    backgroundColor: '#6366f1',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer'
  },
  infoText: {
    fontSize: '14px',
    color: '#94a3b8',
    lineHeight: 1.6,
    margin: '0 0 16px 0'
  },
  tipsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  tipItem: {
    fontSize: '14px',
    color: '#64748b',
    margin: 0
  }
};
