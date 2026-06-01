'use client';

import React, { useRef, useEffect } from 'react';

interface LogItem {
  id: string;
  message: string;
  timestamp: string;
}

interface ConsoleOutputProps {
  logs: LogItem[];
  onClearLogs: () => void;
  onUpdateLogs: () => void;
}

export default function ConsoleOutput({ logs, onClearLogs, onUpdateLogs }: ConsoleOutputProps) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="mt-8 p-4 bg-gray-700 rounded-lg max-h-80 overflow-y-auto">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-white font-semibold">📋 Console Output:</h3>
        <div className="flex gap-2">
          <button
            onClick={onUpdateLogs}
            className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition font-semibold"
          >
            🔄 Update
          </button>
          <button
            onClick={onClearLogs}
            className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition font-semibold"
          >
            🗑️ Clear
          </button>
        </div>
      </div>
      <div className="space-y-2">
        {logs.length === 0 ? (
          <p className="text-gray-400 text-sm">
            🚀 Calculator Utility Loaded - Try the functions above!
          </p>
        ) : (
          logs.map((log) => (
            <div
              key={log.id}
              className="p-3 bg-gray-800 rounded text-gray-300 text-sm border-l-2 border-blue-500 font-mono hover:bg-gray-750 transition"
            >
              <div className="flex justify-between items-start gap-2">
                <span className="flex-1">{log.message}</span>
                <span className="text-gray-500 text-xs whitespace-nowrap ml-2">
                  {log.timestamp}
                </span>
              </div>
            </div>
          ))
        )}
        <div ref={endRef} />
      </div>
    </div>
  );
}
