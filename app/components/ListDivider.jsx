// ListDivider.jsx
'use client'
import { useState } from 'react';

export default function ListDivider({ attendants }) {
  const [numLists, setNumLists] = useState(3);
  const [mode, setMode] = useState(null); // null, 'auto', 'manual'
  const [groups, setGroups] = useState([]);
  const [assignments, setAssignments] = useState({});

  // Fisher-Yates shuffle algorithm
  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const handleAutoDivide = () => {
    const names = attendants.map((a) => a.name);
    const shuffledNames = shuffleArray(names);
    const listSize = Math.ceil(shuffledNames.length / numLists);
    const newGroups = Array.from({ length: numLists }, () => []);

    shuffledNames.forEach((name, index) => {
      const listIndex = Math.floor(index / listSize);
      newGroups[listIndex].push(name);
    });

    setGroups(newGroups);
    setMode('auto');
  };

  const handleManualStart = () => {
    const initAssignments = {};
    attendants.forEach((a) => (initAssignments[a.id] = 1));
    setAssignments(initAssignments);
    setMode('manual');
    setGroups([]);
  };

  const handleAssignmentChange = (id, value) => {
    setAssignments((prev) => ({ ...prev, [id]: parseInt(value) }));
  };

  const handleManualGenerate = () => {
    const newGroups = Array.from({ length: numLists }, () => []);
    attendants.forEach((a) => {
      const groupIndex = assignments[a.id] - 1;
      if (groupIndex >= 0 && groupIndex < numLists) {
        newGroups[groupIndex].push(a.name);
      }
    });
    setGroups(newGroups);
  };

  const downloadList = (group, index) => {
    const text = group.join('\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `list_${index + 1}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadAll = () => {
    groups.forEach((group, index) => downloadList(group, index));
  };

  return (
    <div className="bg-white shadow-sm rounded-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">Divide Attendants into Lists</h2>
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">Number of Lists</label>
        <input
          type="number"
          min="1"
          value={numLists}
          onChange={(e) => {const val = e.target.value;
            if (val === '') {
              setNumLists(''); 
            } else {
              const num = parseInt(val);
              setNumLists(isNaN(num) ? '' : Math.max(1, num)); 
            }}}
          className="w-24 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      <div className="flex space-x-4 mb-8">
        <button
          onClick={handleAutoDivide}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          Divide Randomly (Auto)
        </button>
        <button
          onClick={handleManualStart}
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
        >
          Manual Division
        </button>
      </div>

      {mode === 'manual' && (
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Assign Groups to Attendants</h3>
          <ul className="space-y-3 max-h-96 overflow-y-auto">
            {attendants.map((a) => (
              <li key={a.id} className="flex items-center space-x-4">
                <span className="w-48 truncate text-sm text-gray-900">{a.name}</span>
                <select
                  value={assignments[a.id] || 1}
                  onChange={(e) => handleAssignmentChange(a.id, e.target.value)}
                  className="px-3 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {Array.from({ length: numLists }, (_, i) => i + 1).map((g) => (
                    <option key={g} value={g}>
                      Group {g}
                    </option>
                  ))}
                </select>
              </li>
            ))}
          </ul>
          <button
            onClick={handleManualGenerate}
            className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            Generate Lists
          </button>
        </div>
      )}

      {groups.length > 0 && (
        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-4">Generated Lists</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {groups.map((group, index) => (
              <div key={index} className="border border-gray-200 p-4 rounded-md bg-gray-50">
                <h4 className="font-medium text-gray-900 mb-2">List {index + 1}</h4>
                <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
                  {group.map((name, i) => (
                    <li key={i}>{name}</li>
                  ))}
                </ul>
                <button
                  onClick={() => downloadList(group, index)}
                  className="mt-3 text-blue-600 hover:text-blue-900 text-sm font-medium transition-colors"
                >
                  Download List {index + 1}
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={downloadAll}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
          >
            Download All Lists
          </button>
        </div>
      )}
    </div>
  );
}