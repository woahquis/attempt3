
import { useState } from 'react';
export default function Newsletter(){
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string|null>(null);
  async function submit(e: React.FormEvent){
    e.preventDefault();
    setStatus('Submitting...');
    try{
      const res = await fetch('/api/newsletter', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email })
      });
      const data = await res.json();
      if(res.ok){ setStatus('Almost done! Please confirm via the email we just sent.'); setEmail(''); }
      else { setStatus(data.error || 'Error, please try again.'); }
    }catch(err){ setStatus('Network error.'); }
  }
  return (
    <div className="bg-white rounded-2xl p-6 shadow">
      <h3 className="text-xl font-semibold mb-2">Get money tips & new tools</h3>
      <p className="text-gray-600 text-sm mb-3">1–2 emails per month. No spam.</p>
      <form onSubmit={submit} className="flex gap-2">
        <input value={email} onChange={e=>setEmail(e.target.value)} type="email" required placeholder="you@example.com" className="border rounded-lg p-2 w-full" />
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Subscribe</button>
      </form>
      {status && <div className="text-sm mt-2 text-gray-700">{status}</div>}
    </div>
  );
}
