import { useCallback, useMemo, useState } from 'react';
import ControlBar from '../components/ControlBar.jsx';
import SearchBar from '../components/SearchBar.jsx';
import StatsPanel from '../components/StatsPanel.jsx';
import VirtualizedList from '../components/VirtualizedList.jsx';
import { useStream } from '../hooks/useStream.js';
import { useAutoScroll } from '../hooks/useAutoScroll.js';

const Dashboard = () => {
  const { records, paused, connected, stats, togglePause } = useStream();
  const { listRef, autoScroll, toggleAutoScroll, handleItemsRendered } = useAutoScroll();
  const [filter, setFilter] = useState('');

  const handleFilterChange = useCallback((value) => {
    setFilter(value);
  }, []);

  const filtered = useMemo(() => {
    if (!filter) {
      return records;
    }
    const query = filter.toLowerCase();
    return records.filter((record) => record.sensorId.toLowerCase().includes(query));
  }, [filter, records]);

  return (
    <div className="dashboard">
      <div className="header">
        <div className="header-title">
          <h1>Real-Time Monitoring Console</h1>
          <p>Streaming 5K+ sensor events with zero UI lag.</p>
        </div>
        <ControlBar
          paused={paused}
          onTogglePause={togglePause}
          autoScroll={autoScroll}
          onToggleAutoScroll={toggleAutoScroll}
          connected={connected}
        />
      </div>

      <StatsPanel stats={stats} />

      <div className="header">
        <SearchBar value={filter} onChange={handleFilterChange} />
        <span className="badge">Rendered {filtered.length} records</span>
      </div>

      <VirtualizedList
        items={filtered}
        height={520}
        listRef={listRef}
        onItemsRendered={handleItemsRendered}
      />
    </div>
  );
};

export default Dashboard;
