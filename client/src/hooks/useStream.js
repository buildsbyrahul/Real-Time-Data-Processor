import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { generateLocalReading } from '../utils/localGenerator.js';

const MAX_RECORDS = 5000;
const DEFAULT_WS_URL = 'ws://localhost:4001';

export const useStream = () => {
  const [records, setRecords] = useState([]);
  const [paused, setPaused] = useState(false);
  const [connected, setConnected] = useState(false);
  const bufferRef = useRef([]);
  const rafRef = useRef(null);
  const wsRef = useRef(null);

  const flushBuffer = useCallback(() => {
    if (bufferRef.current.length === 0) {
      return;
    }
    setRecords((prev) => {
      const next = [...bufferRef.current, ...prev].slice(0, MAX_RECORDS);
      bufferRef.current = [];
      return next;
    });
  }, []);

  const scheduleFlush = useCallback(() => {
    if (rafRef.current) {
      return;
    }
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      flushBuffer();
    });
  }, [flushBuffer]);

  const pushRecord = useCallback(
    (record) => {
      if (paused) {
        return;
      }
      bufferRef.current.unshift(record);
      scheduleFlush();
    },
    [paused, scheduleFlush]
  );

  const connect = useCallback(() => {
    const wsUrl = import.meta.env.VITE_WS_URL || DEFAULT_WS_URL;
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.addEventListener('open', () => {
      setConnected(true);
    });

    ws.addEventListener('message', (event) => {
      const payload = JSON.parse(event.data);
      if (payload.type === 'reading') {
        pushRecord(payload.data);
      }
    });

    ws.addEventListener('close', () => {
      setConnected(false);
    });
  }, [pushRecord]);

  useEffect(() => {
    connect();
    return () => {
      wsRef.current?.close();
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [connect]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!connected) {
        pushRecord(generateLocalReading());
      }
    }, 120);
    return () => clearInterval(interval);
  }, [connected, pushRecord]);

  const togglePause = useCallback(() => {
    setPaused((prev) => !prev);
  }, []);

  const stats = useMemo(() => {
    const total = records.length;
    const latest = records[0];
    return {
      total,
      latestValue: latest ? latest.value : '--',
      latestSensor: latest ? latest.sensorId : '--'
    };
  }, [records]);

  return {
    records,
    paused,
    connected,
    stats,
    togglePause
  };
};
