import React, { useState } from 'react';
import './App.css';
import { Calendar, Thermometer, UserCircle, ClipboardCheck, AlertTriangle, CheckCircle, Users, Activity } from 'lucide-react';

const initialPatients = [
  { id: 1, name: "John Doe", room: 101, admissionDate: "2024-12-09", lastTemp: 38.5, lastTempTime: "08:00", daysSinceFever: 1, doctorVisit: false, status: "active" },
  { id: 2, name: "Jane Smith", room: 102, admissionDate: "2024-12-07", lastTemp: 37.2, lastTempTime: "09:15", daysSinceFever: 2, doctorVisit: true, status: "active" },
  { id: 3, name: "Bob Johnson", room: 103, admissionDate: "2024-12-08", lastTemp: 36.8, lastTempTime: "07:30", daysSinceFever: 3, doctorVisit: false, status: "ready_discharge" },
];

export default function App() {
  const [userRole, setUserRole] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard');
  const [patients, setPatients] = useState(initialPatients);

  const activePatients = patients.filter(p => p.status === 'active').length;
  const readyForDischarge = patients.filter(p => p.status === 'ready_discharge').length;
  const needingDoctorVisit = patients.filter(p => p.status === 'active' && !p.doctorVisit).length;
  const occupancyRate = (patients.length / 74 * 100).toFixed(1);

  const recordTemperature = (id, temp) => {
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    setPatients(patients.map(p => {
      if (p.id === id) {
        const newDays = temp > 37.5 ? 0 : p.daysSinceFever + 1;
        return { ...p, lastTemp: temp, lastTempTime: time, daysSinceFever: newDays, status: newDays >= 3 ? 'ready_discharge' : 'active' };
      }
      return p;
    }));
  };

  const markVisit = id => {
    setPatients(patients.map(p => p.id === id ? { ...p, doctorVisit: true } : p));
  };

  const dischargePatient = id => {
    setPatients(patients.filter(p => p.id !== id));
  };

  if (!userRole) {
    return (
      <div className="login-container">
        <h1>Virus Care Management System</h1>
        <button onClick={() => setUserRole('nurse')}>Login as Nurse</button>
        <button onClick={() => setUserRole('doctor')}>Login as Doctor</button>
        <button onClick={() => setUserRole('admin')}>Login as Admin</button>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="header">
        <h2>Virus Care Dashboard</h2>
        <p>Logged in as: {userRole}</p>
        <button onClick={() => setUserRole(null)}>Logout</button>
      </header>

      <nav className="nav">
        <button onClick={() => setCurrentView('dashboard')}>Dashboard</button>
        {(userRole === 'nurse' || userRole === 'admin') && <button onClick={() => setCurrentView('temperature')}>Record Temp</button>}
        {(userRole === 'doctor' || userRole === 'admin') && <button onClick={() => setCurrentView('doctor')}>Doctor Review</button>}
      </nav>

      <main>
        {currentView === 'dashboard' && (
          <div>
            <h3>Dashboard Overview</h3>
            <p>Total Patients: {patients.length} (Capacity {occupancyRate}%)</p>
            <p>Ready for Discharge: {readyForDischarge}</p>
            <p>Awaiting Doctor: {needingDoctorVisit}</p>
            <p>Active Cases: {activePatients}</p>
          </div>
        )}

        {currentView === 'temperature' && (
          <div>
            <h3>Record Patient Temperature</h3>
            {patients.map(p => (
              <div key={p.id} className="patient-card">
                <p>{p.name} (Room {p.room})</p>
                <input type="number" step="0.1" placeholder="Temperature °C" onChange={e => recordTemperature(p.id, parseFloat(e.target.value))} />
              </div>
            ))}
          </div>
        )}

        {currentView === 'doctor' && (
          <div>
            <h3>Doctor Review</h3>
            {patients.map(p => (
              <div key={p.id} className="patient-card">
                <p>{p.name} - {p.lastTemp}°C ({p.daysSinceFever} fever-free days)</p>
                {!p.doctorVisit && <button onClick={() => markVisit(p.id)}>Mark Visit</button>}
                {p.daysSinceFever >= 3 && <button onClick={() => dischargePatient(p.id)}>Discharge</button>}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
