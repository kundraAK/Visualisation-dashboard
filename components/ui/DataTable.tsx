'use client';

import React, { memo, useState } from 'react';
import { useData } from '../providers/DataProvider';

const DataTable = memo(function DataTable() {
  const { filteredData } = useData();
  const [sortColumn, setSortColumn] = useState<keyof typeof filteredData[0] | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [visibleRows, setVisibleRows] = useState(100);

  const sortedData = React.useMemo(() => {
    if (!sortColumn) return filteredData;
    
    return [...filteredData].sort((a, b) => {
      const aVal = a[sortColumn];
      const bVal = b[sortColumn];
      
      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortColumn, sortDirection]);

  const displayData = sortedData.slice(0, visibleRows);

  const handleSort = (column: keyof typeof filteredData[0]) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  return (
    <div className="data-table">
      <div className="mb-4 flex justify-between items-center">
        <h3 className="text-lg font-semibold">
          Data Table ({filteredData.length} points)
        </h3>
        <div className="flex items-center space-x-2">
          <label className="text-sm">Show rows:</label>
          <select
            value={visibleRows}
            onChange={(e) => setVisibleRows(Number(e.target.value))}
            className="p-1 border rounded"
          >
            <option value={100}>100</option>
            <option value={500}>500</option>
            <option value={1000}>1000</option>
            <option value={filteredData.length}>All</option>
          </select>
        </div>
      </div>
      
      <div className="overflow-x-auto border rounded">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th
                className="p-2 text-left cursor-pointer hover:bg-gray-200"
                onClick={() => handleSort('timestamp')}
              >
                Timestamp {sortColumn === 'timestamp' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
              <th
                className="p-2 text-left cursor-pointer hover:bg-gray-200"
                onClick={() => handleSort('value')}
              >
                Value {sortColumn === 'value' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
              <th
                className="p-2 text-left cursor-pointer hover:bg-gray-200"
                onClick={() => handleSort('category')}
              >
                Category {sortColumn === 'category' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
            </tr>
          </thead>
          <tbody>
            {displayData.map((point, index) => (
              <tr key={index} className="border-t hover:bg-gray-50">
                <td className="p-2">
                  {new Date(point.timestamp).toLocaleString()}
                </td>
                <td className="p-2">{point.value.toFixed(2)}</td>
                <td className="p-2 capitalize">{point.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {visibleRows < sortedData.length && (
          <div className="p-2 text-center text-sm text-gray-600">
            Showing {visibleRows} of {sortedData.length} rows
          </div>
        )}
      </div>
    </div>
  );
});

export default DataTable;

