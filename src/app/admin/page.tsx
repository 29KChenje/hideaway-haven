import React from 'react';
import AdminGuard from '../../components/AdminGuard';

export default function AdminDashboard(){
  return (
    <AdminGuard>
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl font-serif">Admin Dashboard</h1>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded shadow">Revenue summary (stub)</div>
          <div className="p-6 bg-white rounded shadow">Occupancy metrics (stub)</div>
          <div className="p-6 bg-white rounded shadow">Recent bookings (stub)</div>
        </div>
      </div>
    </AdminGuard>
  );
}
