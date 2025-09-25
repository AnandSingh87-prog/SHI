import React, { useState } from 'react';

const colors = {
  primary: '#62cdb2',
  secondary: '#d9f6ee',
  tertiary: '#424645',
  background: '#e1f1ee',
  secondaryContainer: '#d7f3ee',
  onBackground: '#1c221b',
  danger: '#e55353',
  warning: '#f9c74f',
};

const initialStudents = [
  { id: 1, name: 'Alice Johnson', class: 'Math 101', status: 'Active' },
  { id: 2, name: 'Bob Smith', class: 'Math 101', status: 'Blocked' },
  { id: 3, name: 'Charlie Davis', class: 'Science 201', status: 'Active' },
  { id: 4, name: 'Diana King', class: 'Science 201', status: 'Removed' },
  { id: 5, name: 'Ethan Lee', class: 'History 301', status: 'Active' },
];

export default function Settings() {
  const [students, setStudents] = useState(initialStudents);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalData, setModalData] = useState(null); // { student, action }

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.class.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAction = (student, action) => {
    setModalData({ student, action, reason: '', duration: '1 Day' });
  };

  const confirmAction = () => {
    const { student, action, reason, duration } = modalData;
    if (!reason.trim()) {
      alert('Please provide a reason');
      return;
    }
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id === student.id) {
          return {
            ...s,
            status: action === 'block' ? 'Blocked' : 'Removed',
            blockReason: reason,
            blockDuration: duration,
          };
        }
        return s;
      })
    );
    setModalData(null);
  };

  const undoAction = (studentId) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id === studentId) {
          return { ...s, status: 'Active', blockReason: '', blockDuration: '' };
        }
        return s;
      })
    );
  };

  return (
    <div style={{ backgroundColor: colors.background, minHeight: '100vh', padding: 32 }}>
      <h1 style={{ color: colors.tertiary, marginBottom: 24 }}>Settings - Student Management</h1>

      <input
        type="text"
        placeholder="Search students by name or class..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: 12,
          fontSize: 16,
          width: '100%',
          maxWidth: 500,
          marginBottom: 24,
          borderRadius: 8,
          border: `1.5px solid ${colors.primary}`,
          outline: 'none',
        }}
      />

      <table style={{ width: '100%', maxWidth: 800, borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: colors.secondaryContainer }}>
            <th style={{ padding: 12, color: colors.tertiary, textAlign: 'left' }}>Name</th>
            <th style={{ padding: 12, color: colors.tertiary, textAlign: 'left' }}>Class</th>
            <th style={{ padding: 12, color: colors.tertiary, textAlign: 'center' }}>Status</th>
            <th style={{ padding: 12, color: colors.tertiary, textAlign: 'center' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((s) => (
            <tr key={s.id} style={{ borderBottom: `1px solid ${colors.secondaryContainer}` }}>
              <td style={{ padding: 12, color: colors.onBackground }}>{s.name}</td>
              <td style={{ padding: 12, color: colors.onBackground }}>{s.class}</td>
              <td style={{ padding: 12, color: s.status === 'Blocked' ? colors.danger : s.status === 'Removed' ? colors.warning : colors.onBackground, textAlign: 'center', fontWeight: 'bold' }}>
                {s.status}
              </td>
              <td style={{ padding: 12, textAlign: 'center' }}>
                {s.status === 'Active' && (
                  <>
                    <button
                      style={{ marginRight: 8, backgroundColor: colors.danger, color: '#fff', border: 'none', padding: '6px 12px', borderRadius: 6, cursor: 'pointer' }}
                      onClick={() => handleAction(s, 'block')}
                    >
                      Block
                    </button>
                    <button
                      style={{ backgroundColor: colors.warning, color: '#000', border: 'none', padding: '6px 12px', borderRadius: 6, cursor: 'pointer' }}
                      onClick={() => handleAction(s, 'remove')}
                    >
                      Remove
                    </button>
                  </>
                )}

                {(s.status === 'Blocked' || s.status === 'Removed') && (
                  <button
                    style={{ backgroundColor: colors.primary, color: '#fff', border: 'none', padding: '6px 12px', borderRadius: 6, cursor: 'pointer' }}
                    onClick={() => undoAction(s.id)}
                    title={`Undo ${s.status.toLowerCase()}`}
                  >
                    Undo
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal for block/remove reason */}
      {modalData && (
        <div
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.3)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
          }}
          onClick={() => setModalData(null)}
        >
          <div
            style={{ backgroundColor: '#fff', padding: 24, borderRadius: 12, maxWidth: 420 }}
            onClick={e => e.stopPropagation()}
          >
            <h3 style={{ marginTop: 0, color: colors.tertiary }}>
              {modalData.action === 'block' ? 'Block' : 'Remove'} Student - {modalData.student.name}
            </h3>
            <label>
              Reason:<br/>
              <textarea
                rows={4}
                value={modalData.reason}
                onChange={e => setModalData({...modalData, reason: e.target.value})}
                style={{ width: '100%', padding: 8, fontSize: 14, borderRadius: 8, border: `1px solid ${colors.primary}` }}
              />
            </label>
            {modalData.action === 'block' && (
              <>
                <br />
                <label>
                  Block Duration:<br />
                  <select
                    value={modalData.duration}
                    onChange={e => setModalData({...modalData, duration: e.target.value})}
                    style={{ width: '100%', padding: 8, fontSize: 14, borderRadius: 8, border: `1px solid ${colors.primary}` }}
                  >
                    <option>1 Day</option>
                    <option>1 Week</option>
                    <option>1 Month</option>
                    <option>Indefinite</option>
                  </select>
                </label>
              </>
            )}
            <div style={{ marginTop: 24, textAlign: 'right' }}>
              <button
                onClick={() => setModalData(null)}
                style={{ marginRight: 12, padding: '8px 16px', borderRadius: 6, backgroundColor: colors.secondary, border: `1.5px solid ${colors.primary}`, cursor: "pointer" }}
              >
                Cancel
              </button>
              <button
                onClick={confirmAction}
                style={{ padding: '8px 24px', borderRadius: 6, backgroundColor: colors.primary, color: '#fff', cursor: "pointer" }}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
