import { useEffect, useState } from 'react';
import RecordTable from '../components/RecordTable';

export default function Dashboard() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const fetchRecords = async () => {
      const email = localStorage.getItem('user_email');
      const res = await fetch(`https://your-backend-url/get_records?email=${email}`);
      const data = await res.json();
      setRecords(data.records);
    };
    fetchRecords();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Your Medical Records</h1>
      <RecordTable records={records} />
    </div>
  );
}
