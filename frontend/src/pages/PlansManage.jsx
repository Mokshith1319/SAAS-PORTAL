import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const PlansManage = () => {
  const [plans, setPlans] = useState([]);
  const [formData, setFormData] = useState({ name: '', price: '', billingCycle: 'monthly', features: '' });
  const { token } = useContext(AuthContext);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.get('http://localhost:5000/api/admin/plans', config);
      setPlans(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const payload = { ...formData, features: formData.features.split(',').map(f => f.trim()) };
      await axios.post('http://localhost:5000/api/admin/plans', payload, config);
      setFormData({ name: '', price: '', billingCycle: 'monthly', features: '' });
      fetchPlans();
    } catch (error) {
      alert('Error creating plan');
    }
  };

  const handleDelete = async (id) => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.delete(`http://localhost:5000/api/admin/plans/${id}`, config);
      fetchPlans();
    } catch (error) {
      alert('Error deleting plan');
    }
  };

  return (
    <div>
      <h1>Manage Plans</h1>
      
      <div className="glass-panel" style={{ marginBottom: '2rem' }}>
        <h3>Create New Plan</h3>
        <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
          <div className="input-group">
            <label>Plan Name</label>
            <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="input-field" required />
          </div>
          <div className="input-group">
            <label>Price</label>
            <input type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="input-field" required />
          </div>
          <div className="input-group">
            <label>Billing Cycle</label>
            <select value={formData.billingCycle} onChange={e => setFormData({...formData, billingCycle: e.target.value})} className="input-field" style={{ background: 'var(--bg-color)' }}>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>
          <div className="input-group">
            <label>Features (comma separated)</label>
            <input type="text" value={formData.features} onChange={e => setFormData({...formData, features: e.target.value})} className="input-field" placeholder="Feature 1, Feature 2" />
          </div>
          <button type="submit" className="btn btn-primary">Create Plan</button>
        </form>
      </div>

      <div className="grid-cards">
        {plans.map(p => (
          <div key={p._id} className="glass-panel">
            <h4>{p.name}</h4>
            <p style={{ margin: '0.5rem 0' }}>${p.price} / {p.billingCycle}</p>
            <button className="btn btn-secondary" style={{ color: 'var(--danger-color)', borderColor: 'var(--danger-color)', padding: '0.25rem 0.5rem', fontSize: '0.75rem', marginTop: '1rem' }} onClick={() => handleDelete(p._id)}>
              Delete Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlansManage;
