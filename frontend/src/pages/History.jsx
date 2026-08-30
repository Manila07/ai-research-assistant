import React from 'react';

export default function History() {
  const history = [];

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Research History</h1>
        <p style={styles.subtitle}>View your previous research sessions and queries.</p>
      </div>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>🕐 Recent Activity</h2>
        
        {history.length === 0 ? (
          <div style={styles.emptyState}>
            <p style={styles.emptyIcon}>📭</p>
            <p style={styles.emptyText}>No research history yet</p>
            <p style={styles.emptyHint}>
              Start a research query to see your history here.
            </p>
          </div>
        ) : (
          <div style={styles.list}>
            {history.map((item, i) => (
              <div key={i} style={styles.historyItem}>
                <div style={styles.itemInfo}>
                  <h3 style={styles.itemTitle}>{item.topic}</h3>
                  <p style={styles.itemMeta}>{item.date} • {item.depth}</p>
                </div>
                <div style={styles.itemStats}>
                  <span style={styles.statBadge}>{item.sources} sources</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>📈 Research Statistics</h2>
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <span style={styles.statValue}>0</span>
            <span style={styles.statLabel}>Total Sessions</span>
          </div>
          <div style={styles.statCard}>
            <span style={styles.statValue}>0</span>
            <span style={styles.statLabel}>Sources Found</span>
          </div>
          <div style={styles.statCard}>
            <span style={styles.statValue}>0</span>
            <span style={styles.statLabel}>Reports Generated</span>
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
  historyItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px',
    backgroundColor: '#0f172a',
    borderRadius: '8px',
    border: '1px solid #334155'
  },
  itemInfo: {
    flex: 1
  },
  itemTitle: {
    margin: '0 0 4px 0',
    fontSize: '16px',
    fontWeight: '600',
    color: '#f1f5f9'
  },
  itemMeta: {
    margin: 0,
    fontSize: '13px',
    color: '#64748b'
  },
  itemStats: {
    display: 'flex',
    gap: '8px'
  },
  statBadge: {
    padding: '4px 12px',
    backgroundColor: '#334155',
    borderRadius: '20px',
    fontSize: '12px',
    color: '#94a3b8'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '16px'
  },
  statCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px',
    backgroundColor: '#0f172a',
    borderRadius: '8px',
    border: '1px solid #334155'
  },
  statValue: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#f1f5f9'
  },
  statLabel: {
    fontSize: '13px',
    color: '#64748b',
    marginTop: '4px'
  }
};
