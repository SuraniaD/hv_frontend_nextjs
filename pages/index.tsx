import { useRouter } from 'next/router';
import { useState } from 'react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleLogin = async () => {
    const res = await fetch('https://your-backend-url/authorize', {
      method: 'POST',
      body: JSON.stringify({ email, name }),
      headers: { 'Content-Type': 'application/json' },
    });
    if (res.ok) {
      localStorage.setItem('user_email', email);
      router.push('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <h1 className="text-2xl font-bold mb-4">Health Vault Login</h1>
      <input type="text" placeholder="Full Name" className="border p-2 rounded w-full max-w-md" onChange={e => setName(e.target.value)} />
      <input type="email" placeholder="Email" className="border p-2 rounded w-full max-w-md mt-2" onChange={e => setEmail(e.target.value)} />
      <button className="bg-blue-600 text-white px-4 py-2 rounded mt-4" onClick={handleLogin}>Continue</button>
    </div>
  );
}
