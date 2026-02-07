import { useEffect, useState } from 'react';

export default function UploadPage() {
  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState('');
  const [description, setDescription] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [file, setFile] = useState(null);

  useEffect(() => {
    const fetchMembers = async () => {
      const email = localStorage.getItem('user_email');
      const res = await fetch(`https://your-backend-url/get_family_members?email=${email}`);
      const data = await res.json();
      setMembers(data.members);
    };
    fetchMembers();
  }, []);

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append('member_id', selectedMember);
    formData.append('description', description);
    formData.append('specialty', specialty);
    formData.append('file', file);

    await fetch('https://your-backend-url/upload_file', {
      method: 'POST',
      body: formData,
    });
    alert('Uploaded!');
  };

  return (
    <div className="p-4 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">Upload New Medical Record</h1>
      <select className="input border p-2 w-full" onChange={e => setSelectedMember(e.target.value)}>
        <option>Select Member</option>
        {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
      </select>
      <input className="input border p-2 w-full mt-2" placeholder="Description" onChange={e => setDescription(e.target.value)} />
      <input className="input border p-2 w-full mt-2" placeholder="Specialty" onChange={e => setSpecialty(e.target.value)} />
      <input className="input border p-2 w-full mt-2" type="file" onChange={e => setFile(e.target.files[0])} />
      <button className="bg-green-600 text-white px-4 py-2 rounded mt-4" onClick={handleUpload}>Upload</button>
    </div>
  );
}
