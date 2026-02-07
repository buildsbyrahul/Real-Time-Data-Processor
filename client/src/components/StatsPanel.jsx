import React from 'react';

const StatCard = React.memo(({ title, value }) => {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
});

const StatsPanel = ({ stats }) => {
  return (
    <div className="panel-grid">
      <StatCard title="Total Records" value={stats.total} />
      <StatCard title="Latest Value" value={stats.latestValue} />
      <StatCard title="Latest Sensor" value={stats.latestSensor} />
    </div>
  );
};

export default StatsPanel;
