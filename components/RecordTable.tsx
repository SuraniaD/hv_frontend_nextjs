export default function RecordTable({ records }) {
  return (
    <table className="w-full table-auto border text-sm">
      <thead>
        <tr className="bg-gray-100">
          <th className="border px-4 py-2">Date</th>
          <th className="border px-4 py-2">Name</th>
          <th className="border px-4 py-2">Specialty</th>
          <th className="border px-4 py-2">View</th>
        </tr>
      </thead>
      <tbody>
        {records.map(record => (
          <tr key={record.id} className="hover:bg-gray-50">
            <td className="border px-4 py-2">{record.date}</td>
            <td className="border px-4 py-2">{record.name}</td>
            <td className="border px-4 py-2">{record.specialty}</td>
            <td className="border px-4 py-2">
              <a href={record.view_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">View</a>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
