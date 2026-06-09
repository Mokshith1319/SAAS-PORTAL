import React, { useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import AdminDashboard from './role_views/AdminDashboard';
import ManagerDashboard from './role_views/ManagerDashboard';
import UserDashboard from './role_views/UserDashboard';
import PlansManage from './PlansManage';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div>
      <Routes>
        <Route path="/" element={
          <>
            {user?.role === 'Admin' && <AdminDashboard />}
            {user?.role === 'Manager' && <ManagerDashboard />}
            {user?.role === 'User' && <UserDashboard />}
          </>
        } />
        {user?.role === 'Admin' && <Route path="/plans" element={<PlansManage />} />}
      </Routes>
    </div>
  );
};

export default Dashboard;
