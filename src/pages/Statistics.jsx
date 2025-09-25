import React, { useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const colors = {
  primary: '#62cdb2',
  secondary: '#d9f6ee',
  tertiary: '#424645',
  background: '#e1f1ee',
  secondaryContainer: '#d7f3ee',
  onBackground: '#1c221b',
};

const studentData = [
  {
    name: 'Alice Johnson',
    class: 'Math 101',
    progress: [60, 65, 75, 80, 85],
  },
  {
    name: 'Bob Smith',
    class: 'Math 101',
    progress: [55, 60, 63, 65, 70],
  },
  {
    name: 'Charlie Davis',
    class: 'Science 201',
    progress: [70, 75, 79, 80, 83],
  },
  {
    name: 'Diana King',
    class: 'Science 201',
    progress: [58, 63, 68, 72, 74],
  },
  {
    name: 'Ethan Lee',
    class: 'History 301',
    progress: [75, 78, 80, 85, 88],
  },
];

export default function Statistics() {
  const [selected, setSelected] = useState(null);

  const totalStudents = studentData.length;
  const averages = studentData.map(
    (s) => s.progress.reduce((a, b) => a + b) / s.progress.length
  );
  const overallAverage = Math.round(
    averages.reduce((a, b) => a + b) / averages.length
  );

  const selectedAverage =
    selected !== null
      ? Math.round(
          studentData[selected].progress.reduce((a, b) => a + b) /
            studentData[selected].progress.length
        )
      : null;

  const chartLabels = ['Test 1', 'Test 2', 'Test 3', 'Test 4', 'Test 5'];
  
  // Only show chart data if a student is selected
  const datasets = selected !== null
    ? [
        {
          label: studentData[selected].name,
          data: studentData[selected].progress,
          borderColor: colors.primary,
          backgroundColor: colors.secondary,
          fill: false,
          tension: 0.1,
        },
      ]
    : [];

  const chartData = {
    labels: chartLabels,
    datasets,
  };

  return (
    <div style={{ background: colors.background, minHeight: '100vh', padding: '32px' }}>
      <h1 style={{ color: colors.tertiary, fontWeight: 700 }}>Teacher Dashboard</h1>
      <div style={{ display: 'flex', gap: 20, marginBottom: 20 }}>
        <select
          style={{
            background: colors.secondaryContainer,
            border: 'none',
            borderRadius: 8,
            color: colors.tertiary,
            padding: 8,
          }}
        >
          <option>All Classes</option>
          <option>Math 101</option>
          <option>Science 201</option>
          <option>History 301</option>
        </select>
        <input
          type="text"
          placeholder="Type a name..."
          style={{
            borderRadius: 8,
            border: 'none',
            background: colors.secondaryContainer,
            padding: 8,
            flexGrow: 1,
          }}
        />
        <button
          style={{
            background: colors.primary,
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            padding: '8px 18px',
            fontWeight: 600,
          }}
        >
          Refresh
        </button>
      </div>
      <div style={{ display: 'flex', gap: 20, marginBottom: 20 }}>
        <div
          style={{
            background: colors.secondary,
            flex: 1,
            borderRadius: 14,
            padding: 20,
          }}
        >
          <div style={{ fontSize: 12, color: colors.tertiary }}>TOTAL STUDENTS</div>
          <div
            style={{
              fontSize: 36,
              fontWeight: 700,
              color: colors.tertiary,
            }}
          >
            {totalStudents}
          </div>
        </div>
        <div
          style={{
            background: colors.secondary,
            flex: 1,
            borderRadius: 14,
            padding: 20,
          }}
        >
          <div style={{ fontSize: 12, color: colors.tertiary }}>AVERAGE SCORE</div>
          <div
            style={{
              fontSize: 36,
              fontWeight: 700,
              color: colors.tertiary,
            }}
          >
            {selectedAverage !== null ? selectedAverage : overallAverage}
          </div>
        </div>
        <div
          style={{
            background: colors.secondary,
            flex: 1,
            borderRadius: 14,
            padding: 20,
          }}
        >
          <div style={{ fontSize: 12, color: colors.tertiary }}>SELECTED LATEST SCORE</div>
          <div
            style={{
              fontSize: 36,
              fontWeight: 700,
              color: colors.tertiary,
            }}
          >
            {selected !== null ? studentData[selected].progress.slice(-1)[0] : '-'}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 20 }}>
        <div
          style={{
            background: colors.secondary,
            flex: 1.2,
            borderRadius: 14,
            padding: 20,
          }}
        >
          <h2 style={{ color: colors.tertiary, marginBottom: 18 }}>Students</h2>
          <div style={{ overflowX: 'auto' }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                backgroundColor: '#fff',
                borderRadius: 8,
                overflow: 'hidden',
              }}
            >
              <thead>
                <tr style={{ backgroundColor: colors.secondaryContainer }}>
                  <th
                    style={{
                      padding: '12px',
                      textAlign: 'left',
                      fontWeight: 600,
                      color: colors.tertiary,
                      borderBottom: `2px solid ${colors.primary}`,
                    }}
                  >
                    Name
                  </th>
                  <th
                    style={{
                      padding: '12px',
                      textAlign: 'left',
                      fontWeight: 600,
                      color: colors.tertiary,
                      borderBottom: `2px solid ${colors.primary}`,
                    }}
                  >
                    Class
                  </th>
                  <th
                    style={{
                      padding: '12px',
                      textAlign: 'center',
                      fontWeight: 600,
                      color: colors.tertiary,
                      borderBottom: `2px solid ${colors.primary}`,
                    }}
                  >
                    Average
                  </th>
                  <th
                    style={{
                      padding: '12px',
                      textAlign: 'center',
                      fontWeight: 600,
                      color: colors.tertiary,
                      borderBottom: `2px solid ${colors.primary}`,
                    }}
                  >
                    Latest
                  </th>
                </tr>
              </thead>
              <tbody>
                {studentData.map((s, i) => (
                  <tr
                    style={{
                      cursor: 'pointer',
                      backgroundColor: selected === i ? colors.primary + '20' : 'transparent',
                      borderBottom: `1px solid ${colors.secondaryContainer}`,
                      transition: 'background-color 0.2s ease',
                    }}
                    key={s.name}
                    onClick={() => setSelected(i)}
                    onMouseEnter={(e) => {
                      if (selected !== i) {
                        e.target.parentElement.style.backgroundColor = colors.secondaryContainer;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selected !== i) {
                        e.target.parentElement.style.backgroundColor = 'transparent';
                      }
                    }}
                  >
                    <td
                      style={{
                        padding: '12px',
                        color: colors.onBackground,
                        fontWeight: selected === i ? 600 : 400,
                      }}
                    >
                      {s.name}
                    </td>
                    <td style={{ padding: '12px', color: colors.onBackground }}>
                      {s.class}
                    </td>
                    <td
                      style={{
                        padding: '12px',
                        textAlign: 'center',
                        color: colors.onBackground,
                        fontWeight: 500,
                      }}
                    >
                      {Math.round(s.progress.reduce((a, b) => a + b) / s.progress.length)}
                    </td>
                    <td
                      style={{
                        padding: '12px',
                        textAlign: 'center',
                        color: colors.primary,
                        fontWeight: 600,
                      }}
                    >
                      {s.progress[s.progress.length - 1]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div
          style={{
            background: colors.secondary,
            flex: 1,
            borderRadius: 14,
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
          }}
        >
          <h2 style={{ color: colors.tertiary, marginBottom: 18 }}>Progress Over Time</h2>
          <div style={{ flex: 1, minHeight: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {selected !== null ? (
              <Line
                data={chartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: { beginAtZero: true, max: 100 },
                  },
                  plugins: {
                    legend: { display: true },
                  },
                }}
              />
            ) : (
              <div style={{ textAlign: 'center', color: colors.tertiary }}>
                <p style={{ fontSize: 18, marginBottom: 8 }}>📊</p>
                <p style={{ fontSize: 14 }}>Select a student to view their progress</p>
              </div>
            )}
          </div>
          <div
            style={{
              fontSize: 14,
              color: colors.tertiary,
              textAlign: 'center',
              marginTop: 10,
            }}
          >
          </div>
        </div>
      </div>
    </div>
  );
}
