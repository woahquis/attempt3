
import Head from 'next/head';
import { useEffect, useState } from 'react';

export default function ThankYou(){
  const [order, setOrder] = useState('—');
  const [item, setItem] = useState('—');
  const [amount, setAmount] = useState('—');
  const [link, setLink] = useState<string|null>(null);

  useEffect(()=>{
    const p = new URLSearchParams(window.location.search);
    setOrder(p.get('order') || 'N/A');
    const it = p.get('item') || 'N/A';
    setItem(it);
    setAmount(p.get('amount') || 'N/A');
    fetch('/downloads.json').then(r=>r.json()).then(map => setLink(map[it] || null)).catch(()=>setLink(null));
  },[]);

  return (
    <>
      
      <Head>
        <title>Thank You — FinWise AI</title>
        <meta name="description" content="Your FinWise AI order is confirmed. Download your purchase instantly." />
        <meta property="og:title" content="Thank You — FinWise AI" />
        <meta property="og:description" content="Your order is confirmed. Download your purchase instantly." />
      </Head>
    
      <section className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
        <div className="bg-white shadow rounded-2xl p-8 max-w-lg text-center">
          <h1 className="text-3xl font-bold text-green-600 mb-3">Thank you for your purchase!</h1>
          <p className="text-gray-700 mb-6">Your payment was successful. We’ve sent a receipt to your PayPal email.</p>
          <div className="text-left bg-gray-50 rounded-lg p-4 mb-4">
            <p><span className="font-semibold">Order ID:</span> {order}</p>
            <p><span className="font-semibold">Item:</span> {item}</p>
            <p><span className="font-semibold">Amount:</span> ${amount}</p>
          </div>
          {link ? (
            <div>
              <a className="inline-block bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700" href={link} target="_blank" rel="noopener">Download your purchase</a>
              <p className="text-xs text-gray-500 mt-2">Having trouble? Email support@finwiseai.io with your Order ID.</p>
            </div>
          ) : (
            <div className="text-sm text-gray-600">We’re preparing your files. If the download doesn’t appear, email support@finwiseai.io.</div>
          )}
          <a href="/" className="inline-block mt-6 text-indigo-600 underline">Back to Home</a>
        </div>
      </section>
    </>
  );
}
