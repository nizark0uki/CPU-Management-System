export default function AttendanceTable({ attendance }) {
  return (
    <div className="bg-white shadow-sm rounded-lg overflow-hidden mb-12">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Full Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Number</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Field of Study</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Level of Study</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Message</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {attendance.map((a) => (
            <tr key={a.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{a.full_name}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{a.email}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{a.number}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{a.field_of_study}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{a.level_of_study}</td>
              <td className="px-6 py-4 text-sm text-gray-500">{a.message}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}