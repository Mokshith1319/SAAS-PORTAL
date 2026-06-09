import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const UserDashboard = () => {
  const [subscription, setSubscription] = useState(null);
  const [history, setHistory] = useState([]);
  const [plans, setPlans] = useState([]);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const [subRes, histRes, plansRes] = await Promise.all([
          axios.get('http://localhost:5000/api/user/plan', config),
          axios.get('http://localhost:5000/api/user/history', config),
          axios.get('http://localhost:5000/api/plans')
        ]);
        setSubscription(subRes.data);
        setHistory(histRes.data);
        setPlans(plansRes.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [token]);

  const handleUpgrade = async (planId) => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.post('http://localhost:5000/api/user/upgrade', { planId }, config);
      setSubscription(res.data);
      // Refresh history
      const histRes = await axios.get('http://localhost:5000/api/user/history', config);
      setHistory(histRes.data);
      alert('Plan upgraded successfully!');
    } catch (error) {
      alert('Error upgrading plan');
    }
  };

  const handleDownloadInvoice = async (invoiceId) => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` }, responseType: 'blob' };
      const res = await axios.get(`http://localhost:5000/api/user/invoice/${invoiceId}/download`, config);
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `invoice_${invoiceId}.pdf`);
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      alert('Error downloading invoice');
    }
  };

  return (
    <div>
      <h1>My Subscription</h1>
      
      <div className="glass-panel" style={{ marginBottom: '2rem' }}>
        <h3>Current Plan</h3>
        {subscription && subscription.plan ? (
          <div style={{ marginTop: '1rem' }}>
            <h2 style={{ color: 'var(--primary-color)' }}>{subscription.plan.name}</h2>
            <p>Status: <span className="badge badge-active">{subscription.status}</span></p>
            <p style={{ marginTop: '0.5rem' }}>Billing Cycle: {subscription.plan.billingCycle}</p>
          </div>
        ) : (
          <p style={{ marginTop: '1rem' }}>You do not have an active subscription.</p>
        )}
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h3>Available Plans</h3>
        <div className="grid-cards" style={{ marginTop: '1rem' }}>
          {plans.map(p => (
            <div key={p._id} className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
              <h4>{p.name}</h4>
              <h2 style={{ margin: '1rem 0' }}>${p.price} <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>/{p.billingCycle}</span></h2>
              <ul style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem', flex: 1, color: 'var(--text-secondary)' }}>
                {p.features.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
              <button 
                className="btn btn-primary" 
                onClick={() => handleUpgrade(p._id)}
                disabled={subscription?.plan?._id === p._id}
              >
                {subscription?.plan?._id === p._id ? 'Current Plan' : 'Select Plan'}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-panel">
        <h3 style={{ marginBottom: '1rem' }}>Billing History</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {history.length === 0 ? <tr><td colSpan="4" style={{textAlign: 'center'}}>No billing history found</td></tr> : history.map(h => (
                <tr key={h._id}>
                  <td>{new Date(h.date).toLocaleDateString()}</td>
                  <td>${h.amount}</td>
                  <td><span className="badge badge-active">{h.status}</span></td>
                  <td>
                    <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => handleDownloadInvoice(h._id)}>
                      Download PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
