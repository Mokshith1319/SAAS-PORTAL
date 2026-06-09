import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const ManagerDashboard = () => {
  const [team, setTeam] = useState([]);
  const [usage, setUsage] = useState([]);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const [teamRes, usageRes] = await Promise.all([
          axios.get('http://localhost:5000/api/manager/team', config),
          axios.get('http://localhost:5000/api/manager/usage', config)
        ]);
        setTeam(teamRes.data);
        setUsage(usageRes.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [token]);

  return (
    <div>
      <h1>Team Overview</h1>
      
      <div className="glass-panel" style={{ marginBottom: '2rem', height: '300px' }}>
        <h3 style={{ marginBottom: '1rem' }}>Team API Usage</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={usage}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis dataKey="name" stroke="var(--text-secondary)" />
            <YAxis stroke="var(--text-secondary)" />
            <Tooltip contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)' }} />
            <Bar dataKey="apiCalls" fill="var(--secondary-color)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="glass-panel">
        <h3 style={{ marginBottom: '1rem' }}>Team Members</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Plan</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {team.length === 0 ? <tr><td colSpan="4" style={{textAlign: 'center'}}>No team members found</td></tr> : team.map(m => (
                <tr key={m._id}>
                  <td>{m.name}</td>
                  <td>{m.email}</td>
                  <td>{m.subscription?.plan?.name || 'None'}</td>
                  <td><span className="badge badge-active">{m.subscription?.status || 'inactive'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
