import { useCallback, useRef, useState } from 'react';

export const useAutoScroll = () => {
  const listRef = useRef(null);
  const [autoScroll, setAutoScroll] = useState(true);

  const toggleAutoScroll = useCallback(() => {
    setAutoScroll((prev) => !prev);
  }, []);

  const handleItemsRendered = useCallback(
    ({ visibleStartIndex }) => {
      if (!autoScroll) {
        return;
      }
      if (visibleStartIndex !== 0) {
        listRef.current?.scrollToItem(0);
      }
    },
    [autoScroll]
  );

  return {
    listRef,
    autoScroll,
    toggleAutoScroll,
    handleItemsRendered
  };
};
