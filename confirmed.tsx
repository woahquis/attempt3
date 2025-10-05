
import Head from 'next/head';
export default function Confirmed(){
  return (
    <>
      <Head><title>Subscription Confirmed — FinWise AI</title></Head>
      <section className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
        <div className="bg-white shadow rounded-2xl p-8 max-w-lg text-center">
          <h1 className="text-3xl font-bold text-green-600 mb-3">You're in! 🎉</h1>
          <p className="text-gray-700">Thanks for confirming. You'll receive tips, tools, and updates 1–2× per month.</p>
          <a href="/" className="inline-block mt-6 text-indigo-600 underline">Back to Home</a>
        </div>
      </section>
    </>
  );
}
