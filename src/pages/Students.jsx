import React, { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';

const colors = {
  primary: '#62cdb2',
  secondary: '#d9f6ee',
  tertiary: '#424645',
  background: '#e1f1ee',
  secondaryContainer: '#d7f3ee',
  onBackground: '#1c221b',
};

const getRatingComment = (score) => {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Average';
  if (score >= 20) return 'Poor';
  return 'Needs Improvement';
};

export default function Students() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const collectionRef = collection(db, 'users');
        const snapshot = await getDocs(collectionRef);
        const users = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
       console.log(users);
        // setStudents(users);
      } catch (err) {
        console.error('Error fetching Firestore data:', err.message);
      }
    };

    fetchData();
  }, []);

  return (
    <div style={{ backgroundColor: colors.background, minHeight: '100vh', padding: 24 }}>
      <h2 style={{ color: colors.tertiary, marginBottom: 24 }}>Student Details</h2>
      <div
        style={{
          display: 'grid',
          gap: 24,
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        }}
      >
        {students.map(({ id, name, email, progress = 0 }) => {
          const validProgress = Math.min(Math.max(progress, 0), 100);
          return (
            <div
              key={id}
              style={{
                backgroundColor: colors.secondary,
                padding: 20,
                borderRadius: 14,
                boxShadow: `0 2px 8px ${colors.primary}33`,
                border: `1px solid ${colors.primary}`,
                color: colors.onBackground,
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
              }}
            >
              <h3 style={{ color: colors.primary, marginBottom: 8 }}>{name || 'Unnamed Student'}</h3>
              <p><strong>ID:</strong> {id}</p>
              <p><strong>Email:</strong> {email || 'No email provided'}</p>
              <div style={{ margin: '10px 0 6px 0' }}>
                <label htmlFor={`progress-${id}`}>Progress:</label>
                <progress
                  id={`progress-${id}`}
                  value={validProgress}
                  max={100}
                  style={{ width: '100%', height: 13, borderRadius: 8 }}
                />
                <small> {validProgress}%</small>
              </div>
              <p style={{ fontWeight: '600', marginTop: 8 }}>
                Rating: <span style={{ color: colors.primary }}>{getRatingComment(validProgress)}</span>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

