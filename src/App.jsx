import {react, useState, useEffect} from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'

import StudentStatistic from './components/widgets/StudentStatistic.jsx'
import ClassProgress from './components/widgets/ClassProgress.jsx'
import Activities from './components/widgets/Activities.jsx'
import Attendance from './components/widgets/Attendance.jsx'
import StaffRoom from './components/widgets/StaffRoom.jsx'
import Documents from './components/widgets/Documents.jsx'

import Students from './pages/Students.jsx';
import Statistics from './pages/Statistics.jsx';
import Classes from './pages/Classes.jsx';
import StaffRoomPage from './pages/StaffRoomPage.jsx';
import Settings from './pages/Settings.jsx';

export default function App() {
  const [classData, setClassData] = useState([]);

  useEffect(() => {
    async function fetchClassData() {
      // Replace with actual API call
      const data = [
        { name: 'Class A', pct: 32, reg: 78 },
        { name: 'Class B', pct: 43, reg: 60 },
        { name: 'Class C', pct: 67, reg: 80 },
        { name: 'Class D', pct: 56, reg: 104 },
      ];
      setClassData(data);
    }
    fetchClassData();
  }, []);
  console.log(classData);

  return (
    <Router>
      <div className="app">
        <Sidebar />
        <main className="main">
          <Routes>
            <Route path="/" element={
              <>
              <Topbar />
                <section className="welcome">
                  <div className="welcome-text">
                    <h1>Welcome back, Ayodele Irepodun</h1>
                    <p>You have 27 new student added to your domain. Please reach out to the Head Teacher if you want them excluded from your domain.</p>
                  </div>
                  <div className="welcome-illustration" aria-hidden="true">
                    <div className="blob"></div>
                    <div className="classroom"></div>
                  </div>
                </section>
                
                <section className="grid three">
                  <div className="card"><StudentStatistic /></div>
                  <div className="card"><ClassProgress /></div>
                  <div className="card"><Activities /></div>
                </section>
                
                <section className="grid three">
                  <div className="card"><Attendance /></div>
                  <div className="card"><StaffRoom /></div>
                  <div className="card"><Documents /></div>
                </section>
              </>
            } />
            <Route path="/students" element={<Students />} />
            <Route path="/statistics" element={<Statistics />} />
            <Route path="/classes" element={<Classes />} />
            <Route path="/staff-room" element={<StaffRoomPage />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}
