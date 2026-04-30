import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ExamNavigation from '../Components/ExamNavigation';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const assignedClass = user?.assignedClass || null;
  const isTeacherWithClass = user?.role === 'teacher' && !!assignedClass;

  const [selectedClass, setSelectedClass] = useState(assignedClass || 'Playgroup');
  const [selectedTerm, setSelectedTerm] = useState('Term 1');
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());
  const [examMenuOpen, setExamMenuOpen] = useState(false);
  const examMenuRef = useRef(null);

  // Close the exam-type dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (examMenuRef.current && !examMenuRef.current.contains(e.target)) {
        setExamMenuOpen(false);
      }
    };
    if (examMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [examMenuOpen]);

  const goToExam = (path) => {
    setExamMenuOpen(false);
    navigate(path, { state: { selectedClass, selectedTerm, selectedYear } });
  };

  const examOptions = [
    { key: 'opener',  label: 'Opener Exam',  icon: '🚀', path: '/opener',
      gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' },
    { key: 'midterm', label: 'Midterm Exam', icon: '📚', path: '/midterm',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' },
    { key: 'endterm', label: 'Endterm Exam', icon: '🏆', path: '/endterm',
      gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' }
  ];

  const classes = [
    'Playgroup', 'PP1', 'PP2', 'Grade 1', 'Grade 2', 'Grade 3', 
    'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9'
  ];

  const terms = ['Term 1', 'Term 2', 'Term 3'];
  
  // Generate academic years (current year ± 5 years)
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let year = currentYear - 2; year <= currentYear + 5; year++) {
    years.push(year.toString());
  }

  const styles = {
    container: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      padding: '20px',
      fontFamily: '"Inter", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif'
    },
    contentWrapper: {
      maxWidth: '1200px',
      margin: '0 auto',
      background: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '24px',
      padding: '40px',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
      backdropFilter: 'blur(10px)'
    },
    header: {
      textAlign: 'center',
      marginBottom: '40px'
    },
    title: {
      fontSize: '3rem',
      fontWeight: '700',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      margin: 0,
      letterSpacing: '-1px'
    },
    subtitle: {
      fontSize: '1.2rem',
      color: '#6b7280',
      fontWeight: '500',
      marginTop: '8px'
    },
    selectionSection: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '30px',
      marginBottom: '40px',
      padding: '30px',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      borderRadius: '16px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      border: '1px solid #e5e7eb'
    },
    selectionGroup: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '15px'
    },
    label: {
      fontSize: '1.3rem',
      fontWeight: '700',
      color: '#1f2937'
    },
    dropdown: {
      padding: '15px 25px',
      fontSize: '1.1rem',
      borderRadius: '12px',
      border: '2px solid #e5e7eb',
      background: '#ffffff',
      color: '#374151',
      cursor: 'pointer',
      minWidth: '200px',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s ease'
    },
    examGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '24px',
      marginTop: '30px',
      justifyItems: 'center'
    },
    examButton: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px 24px',
      borderRadius: '20px',
      border: 'none',
      fontSize: 'clamp(1rem, 2vw, 1.2rem)',
      fontWeight: '700',
      cursor: 'pointer',
      textDecoration: 'none',
      color: '#ffffff',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
      position: 'relative',
      overflow: 'hidden',
      minHeight: '140px',
      width: '100%',
      maxWidth: '100%',
      aspectRatio: '1.5/1',
      transform: 'scale(1)',
      '@media (max-width: 768px)': {
        padding: '24px 16px',
        minHeight: '120px',
        fontSize: '1rem'
      }
    },
    openerButton: {
      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
    },
    midtermButton: {
      background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
    },
    endtermButton: {
      background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
    },
    buttonIcon: {
      fontSize: '3rem',
      marginBottom: '12px'
    },
    buttonText: {
      fontSize: '1.3rem',
      fontWeight: '700'
    },
    currentSelection: {
      textAlign: 'center',
      padding: '20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: '#ffffff',
      borderRadius: '16px',
      marginBottom: '30px',
      boxShadow: '0 8px 32px rgba(102, 126, 234, 0.3)'
    }
  };

  return (
    <div style={styles.container}>
      <ExamNavigation />
      <div style={styles.contentWrapper}>
        <div style={styles.header}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', marginBottom: '10px' }}>
            <img 
              src="/logschool.png" 
              alt="School Logo" 
              style={{ 
                width: '80px', 
                height: 'auto', 
                maxHeight: '80px', 
                objectFit: 'contain',
                filter: 'drop-shadow(0 4px 16px rgba(0,0,0,0.2))'
              }}
            />
            <h1 style={styles.title}>Spring Valley Baptist School</h1>
          </div>
          <p style={{ ...styles.subtitle, fontStyle: 'italic', color: '#6366f1', fontWeight: '600', fontSize: '1.1rem' }}>
            "God, Hardwork and Discipline"
          </p>
          <p style={styles.subtitle}>Comprehensive student performance tracking</p>
        </div>

        <div style={styles.selectionSection}>
          <div style={styles.selectionGroup}>
            <label style={styles.label} htmlFor="yearSelect">Academic Year</label>
            <select
              id="yearSelect"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              style={styles.dropdown}
            >
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
          
          <div style={styles.selectionGroup}>
            <label style={styles.label} htmlFor="termSelect">Select Term</label>
            <select
              id="termSelect"
              value={selectedTerm}
              onChange={(e) => setSelectedTerm(e.target.value)}
              style={styles.dropdown}
            >
              {terms.map(term => (
                <option key={term} value={term}>{term}</option>
              ))}
            </select>
          </div>

          <div style={styles.selectionGroup}>
            <label style={styles.label} htmlFor="classSelect">Select Class</label>
            <select
              id="classSelect"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              style={{
                ...styles.dropdown,
                ...(isTeacherWithClass ? { background: '#f1f5f9', cursor: 'not-allowed' } : {})
              }}
              disabled={isTeacherWithClass}
            >
              {(isTeacherWithClass ? [assignedClass] : classes).map(cls => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={styles.currentSelection}>
          <h3>Current Selection: {selectedYear} - {selectedTerm} - {selectedClass}</h3>
        </div>

        <div
          ref={examMenuRef}
          style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            marginTop: '30px'
          }}
        >
          <button
            type="button"
            onClick={() => setExamMenuOpen((open) => !open)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '14px',
              padding: '24px 48px',
              borderRadius: '20px',
              border: 'none',
              fontSize: '1.4rem',
              fontWeight: 700,
              color: '#fff',
              cursor: 'pointer',
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              boxShadow: '0 10px 40px rgba(99, 102, 241, 0.35)',
              minWidth: '320px',
              letterSpacing: '0.5px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.03) translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 14px 48px rgba(99, 102, 241, 0.45)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1) translateY(0)';
              e.currentTarget.style.boxShadow = '0 10px 40px rgba(99, 102, 241, 0.35)';
            }}
            aria-haspopup="menu"
            aria-expanded={examMenuOpen}
          >
            <span style={{ fontSize: '2rem' }}>📝</span>
            <span>Exam Type</span>
            <span style={{
              fontSize: '0.9rem',
              transition: 'transform 0.25s ease',
              transform: examMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)'
            }}>
              ▼
            </span>
          </button>

          {examMenuOpen && (
            <div
              role="menu"
              style={{
                position: 'absolute',
                top: 'calc(100% + 12px)',
                left: '50%',
                transform: 'translateX(-50%)',
                minWidth: '320px',
                background: '#fff',
                borderRadius: '16px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                zIndex: 100,
                border: '1px solid #e5e7eb'
              }}
            >
              {examOptions.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  role="menuitem"
                  onClick={() => goToExam(opt.path)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '16px 18px',
                    borderRadius: '12px',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#fff',
                    fontSize: '1.05rem',
                    fontWeight: 600,
                    background: opt.gradient,
                    textAlign: 'left',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateX(4px)';
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.18)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateX(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <span style={{ fontSize: '1.6rem' }}>{opt.icon}</span>
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div style={{ 
          textAlign: 'center', 
          marginTop: '40px',
          display: 'flex',
          gap: '20px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <Link 
            to="/reports" 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px 32px',
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              color: '#ffffff',
              textDecoration: 'none',
              borderRadius: '12px',
              fontSize: 'clamp(1rem, 2vw, 1.1rem)',
              fontWeight: '600',
              boxShadow: '0 8px 32px rgba(99, 102, 241, 0.3)',
              transition: 'all 0.3s ease',
              minWidth: '180px',
              transform: 'scale(1)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05) translateY(-2px)';
              e.target.style.boxShadow = '0 12px 48px rgba(99, 102, 241, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1) translateY(0px)';
              e.target.style.boxShadow = '0 8px 32px rgba(99, 102, 241, 0.3)';
            }}
          >
            📄 View Reports
          </Link>

          <Link 
            to="/students" 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px 32px',
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              color: '#ffffff',
              textDecoration: 'none',
              borderRadius: '12px',
              fontSize: 'clamp(1rem, 2vw, 1.1rem)',
              fontWeight: '600',
              boxShadow: '0 8px 32px rgba(245, 158, 11, 0.3)',
              transition: 'all 0.3s ease',
              minWidth: '180px',
              transform: 'scale(1)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05) translateY(-2px)';
              e.target.style.boxShadow = '0 12px 48px rgba(245, 158, 11, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1) translateY(0px)';
              e.target.style.boxShadow = '0 8px 32px rgba(245, 158, 11, 0.3)';
            }}
          >
            👥 Manage Students
          </Link>

          <Link 
            to="/results-manager" 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px 32px',
              background: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
              color: '#ffffff',
              textDecoration: 'none',
              borderRadius: '12px',
              fontSize: 'clamp(1rem, 2vw, 1.1rem)',
              fontWeight: '600',
              boxShadow: '0 8px 32px rgba(20, 184, 166, 0.3)',
              transition: 'all 0.3s ease',
              minWidth: '180px',
              transform: 'scale(1)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05) translateY(-2px)';
              e.target.style.boxShadow = '0 12px 48px rgba(20, 184, 166, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1) translateY(0px)';
              e.target.style.boxShadow = '0 8px 32px rgba(20, 184, 166, 0.3)';
            }}
          >
            ⚙️ Manage Results
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;