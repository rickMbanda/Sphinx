import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import DataEntryGrid from '../Components/DataEntryGrid';
import { calculateMean, calculateRubric } from '../Utils/calculations';
import { upsertStudentMarks, fetchStudentsByClassAndExamType } from '../api/students';
import ExamNavigation from '../Components/ExamNavigation';
import { getSubjectsByClass } from '../Utils/subjectsByClass';
import { useAuth } from '../contexts/AuthContext';

const OpenerExam = () => {
  const location = useLocation();
  const { user } = useAuth();
  const selectedClass = location.state?.selectedClass ||
    new URLSearchParams(location.search).get('class') ||
    user?.assignedClass || 'Playgroup';
  const selectedTerm  = location.state?.selectedTerm  || 'Term 1';
  const selectedYear  = location.state?.selectedYear  || new Date().getFullYear().toString();

  const subjects = getSubjectsByClass(selectedClass);

  const makeEmptyStudent = () => {
    const s = {
      id: Date.now() + Math.random(),
      name: '', mean: '', rubric: '',
      examType: 'opener', class: selectedClass,
      term: selectedTerm, academicYear: selectedYear
    };
    subjects.forEach(sub => { s[sub] = ''; });
    return s;
  };

  const [students, setStudents] = useState([makeEmptyStudent()]);
  const [loadingExisting, setLoadingExisting] = useState(true);

  // Pre-populate grid with any already-saved marks for this term / exam type
  useEffect(() => {
    const load = async () => {
      setLoadingExisting(true);
      try {
        const existing = await fetchStudentsByClassAndExamType(
          selectedClass, 'opener', selectedYear, selectedTerm
        );
        if (existing && existing.length > 0) {
          const rows = existing.map((rec, i) => {
            const row = {
              id:           Date.now() + i,
              _id:          rec._id,
              studentRecordId: rec.studentRecordId,
              name:         rec.name,
              mean:         rec.mean ?? '',
              rubric:       rec.rubric ?? '',
              examStatus:   rec.examStatus || 'sat',
              examType:     'opener',
              class:        selectedClass,
              term:         selectedTerm,
              academicYear: selectedYear
            };
            subjects.forEach(sub => { row[sub] = rec[sub] ?? ''; });
            return row;
          });
          setStudents([...rows, makeEmptyStudent()]);
        }
      } catch (err) {
        console.error('Could not load existing opener marks:', err);
      } finally {
        setLoadingExisting(false);
      }
    };
    load();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedClass, selectedTerm, selectedYear]);

  const saveStudent = async (student) => {
    const payload = {
      ...student,
      class:        selectedClass,
      term:         selectedTerm,
      academicYear: selectedYear,
      examType:     'opener'
    };
    await upsertStudentMarks(payload);
  };

  const updateStudent = (id, field, value) => {
    setStudents(prev =>
      prev.map(student => {
        if (student.id !== id) return student;
        const updated = {
          ...student,
          [field]: value,
          examType: 'opener', class: selectedClass,
          term: selectedTerm, academicYear: selectedYear
        };
        const status = updated.examStatus || 'sat';
        if (status === 'absent') {
          subjects.forEach(s => { updated[s] = ''; });
          updated.mean = 0; updated.rubric = '';
        } else if (status === 'incomplete') {
          const scores = subjects.map(s => parseFloat(updated[s])).filter(n => !isNaN(n));
          updated.mean   = scores.length > 0 ? calculateMean(scores) : 0;
          updated.rubric = '';
        } else {
          const scores = subjects.map(s => parseFloat(updated[s])).filter(n => !isNaN(n));
          if (scores.length === subjects.length) {
            updated.mean   = calculateMean(scores);
            updated.rubric = calculateRubric(updated.mean);
          } else {
            updated.mean = ''; updated.rubric = '';
          }
        }
        updated._modified = Date.now();
        return updated;
      })
    );
  };

  const addStudentRow = (preConfigured = null) => {
    const hasEmpty = students.some(s =>
      (!s.name || !s.name.trim()) &&
      subjects.every(sub => !s[sub] || s[sub] === '')
    );
    if (!preConfigured && hasEmpty) return;
    const newRow = preConfigured || makeEmptyStudent();
    setStudents(prev => [...prev, newRow]);
  };

  const styles = {
    container: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh', padding: '20px',
      fontFamily: '"Inter", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif'
    },
    contentWrapper: {
      maxWidth: '1600px', margin: '0 auto',
      background: 'rgba(255,255,255,0.95)', borderRadius: '24px',
      padding: '40px', boxShadow: '0 20px 60px rgba(0,0,0,0.1)'
    },
    header: {
      display: 'flex', alignItems: 'center', gap: '20px',
      marginBottom: '40px', padding: '20px',
      background: 'linear-gradient(135deg,#f8fafc 0%,#e2e8f0 100%)',
      borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
    },
    logo:  { height: '60px', width: 'auto', borderRadius: '12px' },
    title: {
      fontSize: '2.5rem', fontWeight: '700',
      background: 'linear-gradient(135deg,#667eea 0%,#764ba2 100%)',
      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
      margin: 0, letterSpacing: '-1px'
    },
    subtitle: { fontSize: '1.1rem', color: '#6b7280', fontWeight: '500', marginTop: '8px' }
  };

  return (
    <div style={styles.container}>
      <ExamNavigation />
      <div style={styles.contentWrapper}>
        <div style={styles.header}>
          <img src="/logschool.png" alt="School Logo" style={styles.logo} />
          <div>
            <h1 style={styles.title}>Opener Exam Results</h1>
            <p style={styles.subtitle}>
              {selectedYear} – {selectedTerm} – Class: {selectedClass}
              {loadingExisting && <span style={{ color: '#667eea', marginLeft: 10 }}>Loading…</span>}
            </p>
          </div>
        </div>
        <DataEntryGrid
          students={students}
          updateStudent={updateStudent}
          addStudentRow={addStudentRow}
          saveStudent={saveStudent}
          selectedClass={selectedClass}
          selectedYear={selectedYear}
        />
      </div>
    </div>
  );
};

export default OpenerExam;
