import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [revenue, setRevenue] = useState({ mrr: 0, totalActiveSubscriptions: 0 });
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const [usersRes, revRes] = await Promise.all([
          axios.get('http://localhost:5000/api/admin/users', config),
          axios.get('http://localhost:5000/api/admin/revenue', config)
        ]);
        setUsers(usersRes.data);
        setRevenue(revRes.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [token]);

  // Mock revenue chart data
  const data = [
    { name: 'Jan', mrr: revenue.mrr * 0.8 },
    { name: 'Feb', mrr: revenue.mrr * 0.9 },
    { name: 'Mar', mrr: revenue.mrr },
  ];

  return (
    <div>
      <h1>Admin Overview</h1>
      
      <div className="grid-cards" style={{ marginBottom: '2rem' }}>
        <div className="glass-panel">
          <h3>Monthly Recurring Revenue</h3>
          <h2 style={{ color: 'var(--primary-color)', fontSize: '2rem' }}>${revenue.mrr.toFixed(2)}</h2>
        </div>
        <div className="glass-panel">
          <h3>Active Subscriptions</h3>
          <h2 style={{ color: 'var(--secondary-color)', fontSize: '2rem' }}>{revenue.totalActiveSubscriptions}</h2>
        </div>
        <div className="glass-panel">
          <h3>Total Users</h3>
          <h2 style={{ fontSize: '2rem' }}>{users.length}</h2>
        </div>
      </div>

      <div className="glass-panel" style={{ marginBottom: '2rem', height: '300px' }}>
        <h3 style={{ marginBottom: '1rem' }}>Revenue Growth</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis dataKey="name" stroke="var(--text-secondary)" />
            <YAxis stroke="var(--text-secondary)" />
            <Tooltip contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)' }} />
            <Bar dataKey="mrr" fill="var(--primary-color)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="glass-panel">
        <h3 style={{ marginBottom: '1rem' }}>All Users</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Plan</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td><span className={`badge ${u.role === 'Admin' ? 'badge-active' : ''}`}>{u.role}</span></td>
                  <td>{u.subscription?.plan?.name || 'None'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
