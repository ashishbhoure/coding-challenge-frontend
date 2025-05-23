import React from 'react';
import LeadDetails from '../components/LeadDetails';
import NurturingTimeline from '../components/NurturingTimeline';

const Dashboard = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <LeadDetails />
      <NurturingTimeline />
    </div>
  );
};

export default Dashboard;
