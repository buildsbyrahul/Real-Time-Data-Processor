import React from 'react';

const ControlBar = ({ paused, onTogglePause, autoScroll, onToggleAutoScroll, connected }) => {
  return (
    <div className="controls">
      <button type="button" className="button primary" onClick={onTogglePause}>
        {paused ? 'Resume Stream' : 'Pause Stream'}
      </button>
      <button type="button" className="button" onClick={onToggleAutoScroll}>
        {autoScroll ? 'Disable Auto-Scroll' : 'Enable Auto-Scroll'}
      </button>
      <span className="badge">{connected ? 'Live WS' : 'Local Simulation'}</span>
    </div>
  );
};

export default React.memo(ControlBar);
