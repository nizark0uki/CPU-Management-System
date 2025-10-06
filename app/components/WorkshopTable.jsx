
'use client'
import Link from 'next/link';

export default function WorkshopTable({ workshops, onEdit, onDelete }) {
  return (
    <div className="bg-white shadow-sm rounded-lg overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Manager</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Committee</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {workshops.map((workshop) => (
            <tr key={workshop.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{workshop.name}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{workshop.manager}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{workshop.committee}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{workshop.date}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2 flex flex-col md:flex-row items-start md:items-center">
                <button
                  onClick={() => onEdit(workshop)}
                  className="text-blue-600 hover:text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(workshop.id)}
                  className="text-red-600 hover:text-red-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
                >
                  Delete
                </button>
                <Link href={`/workshops/${workshop.id}/attend`} legacyBehavior>
                  <a
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition-colors mt-2 md:mt-0 md:ml-2 text-xs"
                    target="_blank"
                  >
                    Generate Attendance Form
                  </a>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}