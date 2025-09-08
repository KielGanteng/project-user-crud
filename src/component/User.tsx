import React from 'react';
import type { Events } from '../Types';

interface UserStatsProps {
  users: Events[];
}

const UserStats: React.FC<UserStatsProps> = ({ users }) => {
  const totalEvents = users.length;
  const eventsWithCompany = users.filter(event => event.company).length;
  const eventsWithTask = users.filter(event => event.task).length;
  const upcomingEvents = users.filter(event => new Date(event.date) > new Date()).length;

  if (totalEvents === 0) {
    return null;
  }

  return (
    <div className="mt-6 bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Event Statistics</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatItem 
          label="Total Events" 
          value={totalEvents} 
          textColor="text-gray-800"
          bgColor="bg-blue-50"
          borderColor="border-blue-200"
        />
        <StatItem 
          label="Events with Company" 
          value={eventsWithCompany} 
          textColor="text-green-600"
          bgColor="bg-green-50"
          borderColor="border-green-200"
        />
        <StatItem 
          label="Events with Task" 
          value={eventsWithTask} 
          textColor="text-purple-600"
          bgColor="bg-purple-50"
          borderColor="border-purple-200"
        />
        <StatItem 
          label="Upcoming Events" 
          value={upcomingEvents} 
          textColor="text-orange-600"
          bgColor="bg-orange-50"
          borderColor="border-orange-200"
        />
      </div>
    </div>
  );
};

interface StatItemProps {
  label: string;
  value: number;
  textColor: string;
  bgColor: string;
  borderColor: string;
}

const StatItem: React.FC<StatItemProps> = ({ label, value, textColor, bgColor, borderColor }) => (
  <div className={`p-4 rounded-lg border ${bgColor} ${borderColor}`}>
    <p className="text-sm text-gray-600 mb-1">{label}</p>
    <p className={`text-2xl font-bold ${textColor}`}>{value}</p>
  </div>
);

export default UserStats;