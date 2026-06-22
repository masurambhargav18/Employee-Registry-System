import React from 'react';

const StatCard = ({ label, value, icon, color }) => (
  <div className={`stat-card stat-card--${color}`}>
    <div className="stat-card__icon">{icon}</div>
    <div className="stat-card__body">
      <span className="stat-card__value">{value}</span>
      <span className="stat-card__label">{label}</span>
    </div>
  </div>
);

const StatsBar = ({ stats }) => {
  if (!stats) return null;
  return (
    <div className="stats-bar">
      <StatCard label="Total Employees" value={stats.total} icon="👥" color="blue" />
      <StatCard label="Active" value={stats.active} icon="✅" color="green" />
      <StatCard label="On Leave" value={stats.onLeave} icon="🌴" color="amber" />
      <StatCard label="Inactive" value={stats.inactive} icon="⏸" color="red" />
    </div>
  );
};

export default StatsBar;
