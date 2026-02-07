import React, { memo } from 'react';
import { FixedSizeList as List } from 'react-window';

const Row = memo(({ index, style, data }) => {
  const item = data[index];
  if (!item) {
    return null;
  }
  return (
    <div className="list-row" style={style}>
      <span>{item.sensorId}</span>
      <span>{item.value}</span>
      <span>{new Date(item.timestamp).toLocaleTimeString()}</span>
    </div>
  );
});

const VirtualizedList = ({ items, height, listRef, onItemsRendered }) => {
  return (
    <div className="list-container">
      <List
        height={height}
        itemCount={items.length}
        itemSize={40}
        width="100%"
        itemData={items}
        ref={listRef}
        onItemsRendered={onItemsRendered}
      >
        {Row}
      </List>
    </div>
  );
};

export default memo(VirtualizedList);
