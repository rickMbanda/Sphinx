import React, { useState, useEffect, useCallback } from 'react';
import ExamNavigation from '../Components/ExamNavigation';
import {
  createRosterStudent,
  fetchRosterByClass,
  deleteStudentRecord
} from '../api/students';

const classes = [
  'Playgroup', 'PP1', 'PP2', 'Grade 1', 'Grade 2', 'Grade 3',
  'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9'
];

const StudentManager = () => {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let y = currentYear - 2; y <= currentYear + 5; y++) years.push(y.toString());

  const [selectedClass, setSelectedClass] = useState('Playgroup');
  const [selectedYear, setSelectedYear]   = useState(currentYear.toString());
  const [name, setName]                   = useState('');
  const [roster, setRoster]               = useState([]);
  const [loading, setLoading]             = useState(false);
  const [submitting, setSubmitting]       = useState(false);
  const [feedback, setFeedback]           = useState(null);
  const [searchQuery, setSearchQuery]     = useState('');

  const showFeedback = (type, message) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback(null), 3500);
  };

  const loadRoster = useCallback(async () => {
    setLoading(true);
    try {
      const list = await fetchRosterByClass(selectedClass, selectedYear);
      setRoster(list);
    } catch (err) {
      showFeedback('error', `Failed to load roster: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, [selectedClass, selectedYear]);

  useEffect(() => { loadRoster(); }, [loadRoster]);

  // Clear the search box whenever the class or year filter changes
  useEffect(() => { setSearchQuery(''); }, [selectedClass, selectedYear]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredRoster = normalizedQuery
    ? roster.filter((s) => (s.name || '').toLowerCase().includes(normalizedQuery))
    : roster;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      showFeedback('error', 'Please enter a student name.');
      return;
    }
    setSubmitting(true);
    try {
      await createRosterStudent({
        name: trimmed,
        class: selectedClass,
        academicYear: selectedYear
      });
      setName('');
      showFeedback('success', `Added "${trimmed}" to ${selectedClass} (${selectedYear}).`);
      await loadRoster();
    } catch (err) {
      showFeedback('error', err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (student) => {
    const ok = window.confirm(
      `Remove "${student.name}" from ${selectedClass} (${selectedYear})?\n\nThis will also delete all of their recorded marks. This cannot be undone.`
    );
    if (!ok) return;
    try {
      await deleteStudentRecord(student._id);
      showFeedback('success', `Removed "${student.name}".`);
      await loadRoster();
    } catch (err) {
      showFeedback('error', `Could not delete student: ${err.message}`);
    }
  };

  const styles = {
    container: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      padding: '20px',
      fontFamily: '"Inter", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif'
    },
    contentWrapper: {
      maxWidth: '1100px',
      margin: '0 auto',
      background: 'rgba(255, 255, 255, 0.97)',
      borderRadius: '24px',
      padding: '40px',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
    },
    header: { textAlign: 'center', marginBottom: '32px' },
    title: {
      fontSize: '2.6rem',
      fontWeight: 700,
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      margin: 0,
      letterSpacing: '-1px'
    },
    subtitle: { fontSize: '1.05rem', color: '#6b7280', marginTop: '6px' },
    panel: {
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      borderRadius: '16px',
      padding: '24px',
      marginBottom: '24px',
      boxShadow: '0 4px 16px rgba(0,0,0,0.05)'
    },
    label: {
      display: 'block',
      fontSize: '0.85rem',
      fontWeight: 600,
      color: '#374151',
      letterSpacing: '0.5px',
      marginBottom: '6px',
      textTransform: 'uppercase'
    },
    select: {
      padding: '12px 16px',
      borderRadius: '12px',
      border: '2px solid #e5e7eb',
      fontSize: '1rem',
      fontWeight: 500,
      background: '#fff',
      cursor: 'pointer',
      outline: 'none',
      width: '100%'
    },
    input: {
      padding: '12px 16px',
      borderRadius: '12px',
      border: '2px solid #e5e7eb',
      fontSize: '1rem',
      fontWeight: 500,
      background: '#fff',
      outline: 'none',
      width: '100%'
    },
    addRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 2fr auto',
      gap: '16px',
      alignItems: 'end'
    },
    addButton: {
      padding: '12px 24px',
      borderRadius: '12px',
      border: 'none',
      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      color: '#fff',
      fontSize: '1rem',
      fontWeight: 700,
      cursor: 'pointer',
      letterSpacing: '0.5px',
      textTransform: 'uppercase',
      boxShadow: '0 4px 16px rgba(16, 185, 129, 0.3)'
    },
    feedback: (type) => ({
      padding: '12px 16px',
      borderRadius: '12px',
      marginBottom: '20px',
      fontWeight: 600,
      textAlign: 'center',
      color: '#fff',
      background: type === 'success'
        ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
        : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
    }),
    rosterHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '16px'
    },
    rosterTitle: { fontSize: '1.4rem', fontWeight: 700, color: '#1f2937', margin: 0 },
    countBadge: {
      padding: '6px 14px',
      borderRadius: '20px',
      background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
      color: '#fff',
      fontWeight: 700,
      fontSize: '0.9rem'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      background: '#fff',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 4px 16px rgba(0,0,0,0.05)'
    },
    th: {
      padding: '14px',
      textAlign: 'left',
      background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
      color: '#fff',
      fontSize: '0.85rem',
      letterSpacing: '0.5px',
      textTransform: 'uppercase'
    },
    td: { padding: '14px', borderBottom: '1px solid #f1f5f9', color: '#374151' },
    deleteBtn: {
      padding: '8px 14px',
      borderRadius: '8px',
      border: 'none',
      background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      color: '#fff',
      cursor: 'pointer',
      fontWeight: 600,
      fontSize: '0.85rem',
      letterSpacing: '0.5px'
    },
    emptyState: {
      textAlign: 'center',
      padding: '40px 20px',
      color: '#6b7280',
      background: '#fff',
      borderRadius: '12px',
      boxShadow: '0 4px 16px rgba(0,0,0,0.05)'
    }
  };

  return (
    <div style={styles.container}>
      <ExamNavigation />
      <div style={styles.contentWrapper}>
        <div style={styles.header}>
          <h1 style={styles.title}>Manage Students</h1>
          <p style={styles.subtitle}>
            Add and remove students from each class. Marks are entered separately in the exam modules.
          </p>
        </div>

        {feedback && <div style={styles.feedback(feedback.type)}>{feedback.message}</div>}

        <div style={styles.panel}>
          <form onSubmit={handleSubmit} style={styles.addRow}>
            <div>
              <label style={styles.label}>Academic Year</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                style={styles.select}
              >
                {years.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            <div>
              <label style={styles.label}>Class</label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                style={styles.select}
              >
                {classes.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={styles.label}>Student Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Jane Doe"
                style={styles.input}
                autoComplete="off"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              style={{
                ...styles.addButton,
                opacity: submitting ? 0.7 : 1,
                cursor: submitting ? 'not-allowed' : 'pointer'
              }}
            >
              {submitting ? 'Adding…' : '+ Add Student'}
            </button>
          </form>
        </div>

        <div style={styles.rosterHeader}>
          <h3 style={styles.rosterTitle}>
            {selectedClass} — {selectedYear} Roster
          </h3>
          <span style={styles.countBadge}>
            {loading
              ? 'Loading…'
              : normalizedQuery
                ? `${filteredRoster.length} of ${roster.length} shown`
                : `${roster.length} student${roster.length === 1 ? '' : 's'}`}
          </span>
        </div>

        {roster.length > 0 && (
          <div style={{ position: 'relative', marginBottom: '16px' }}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="🔍 Search students by name…"
              style={{
                ...styles.input,
                paddingRight: searchQuery ? '44px' : '16px'
              }}
              autoComplete="off"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                title="Clear search"
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1.1rem',
                  color: '#6b7280',
                  padding: '4px 8px'
                }}
              >
                ✕
              </button>
            )}
          </div>
        )}

        {!loading && roster.length === 0 ? (
          <div style={styles.emptyState}>
            No students in {selectedClass} for {selectedYear} yet. Add the first one above.
          </div>
        ) : !loading && filteredRoster.length === 0 ? (
          <div style={styles.emptyState}>
            No students match "<strong>{searchQuery}</strong>" in {selectedClass} ({selectedYear}).
          </div>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={{ ...styles.th, width: '60px' }}>#</th>
                <th style={styles.th}>Student Name</th>
                <th style={{ ...styles.th, width: '150px' }}>Class</th>
                <th style={{ ...styles.th, width: '120px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRoster.map((s, i) => (
                <tr key={s._id}>
                  <td style={styles.td}>{i + 1}</td>
                  <td style={{ ...styles.td, fontWeight: 600, color: '#1f2937' }}>{s.name}</td>
                  <td style={styles.td}>{s.class}</td>
                  <td style={{ ...styles.td, textAlign: 'right' }}>
                    <button
                      onClick={() => handleDelete(s)}
                      style={styles.deleteBtn}
                      title="Remove student and delete all their marks"
                    >
                      🗑️ Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default StudentManager;
