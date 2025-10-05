
import Head from 'next/head';
import Script from 'next/script';
import { useEffect } from 'react';
import Newsletter from '@/components/Newsletter';

export default function Home() {
  useEffect(()=>{
    const tryInit = () => {
      // @ts-ignore
      if (window.paypal) {
        const setup = (sel: string, name: string, price: string) => {
          const el = document.querySelector(sel);
          if (!el) return;
          // @ts-ignore
          window.paypal.Buttons({
            createOrder: (data:any, actions:any) => actions.order.create({
              purchase_units: [{ description: name, amount: { value: price } }]
            }),
            onApprove: (data:any, actions:any) => actions.order.capture().then((d:any) => {
              fetch('/api/order-log', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ orderID: d.id, itemName: name, price }) }).catch(()=>{});
              const params = new URLSearchParams({ order: d.id, item: name, amount: price }).toString();
              window.location.href = '/thank-you?'+params;
            })
          }).render(sel);
        };
        setup('#paypal-button-template', 'AI Budget Template', '9.00');
        setup('#paypal-button-tracker', 'Side Hustle Tracker', '12.00');
        setup('#paypal-button-ebooks', 'Finance Ebook Bundle', '19.00');
      }
    };
    const id = setInterval(tryInit, 500);
    setTimeout(()=>clearInterval(id), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <Head>
        <title>FinWise AI — Grow Your Money Smarter</title>
        <meta name="description" content="AI-powered finance tools, calculators, and premium templates to help you budget, save, and invest smarter." />
        <link rel="icon" href="/favicon.png" />
        <link rel="canonical" href="https://finwiseai.io/" />
      <meta property="og:title" content="FinWise AI — AI tools & templates for smarter money" />
        <meta property="og:description" content="Free calculators and premium templates to budget, save, and invest smarter." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://finwiseai.io/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="FinWise AI — AI tools & templates for smarter money" />
        <meta name="twitter:description" content="Free calculators and premium templates to budget, save, and invest smarter." />
        <script type="application/ld+json">{"@context": "https://schema.org", "@type": "WebSite", "name": "FinWise AI", "url": "https://finwiseai.io/", "potentialAction": {"@type": "SearchAction", "target": "https://finwiseai.io/?q={search_term_string}", "query-input": "required name=search_term_string"}}</script>
      </Head>

      {/* PayPal SDK */}
      <Script src="https://www.paypal.com/sdk/js?client-id=ASguqHR-0crwF8Rn-EMY8hJoNpMdkBtmA1gI-jkNFU9w82WuHL02IPvQILqffnsl5M4E4nZf5lCQaaFI&currency=USD" strategy="afterInteractive" />

      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
        <nav className="max-w-7xl mx-auto flex items-center justify-between p-4">
          <a href="/" className="text-2xl font-extrabold text-indigo-600 tracking-tight">FinWise AI</a>
          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="hover:text-indigo-600">Features</a>
            <a href="#tools" className="hover:text-indigo-600">Tools</a>
            <a href="#pricing" className="hover:text-indigo-600">Pricing</a>
            <a href="#faq" className="hover:text-indigo-600">FAQ</a>
            <a href="/admin" className="text-sm text-gray-600 hover:text-indigo-600">Admin</a>
          </div>
          <a href="#tools" className="md:hidden px-3 py-2 rounded-lg bg-indigo-600 text-white">Try Tools</a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-500 to-green-500 opacity-90"></div>
          <svg className="absolute -top-10 -right-10 opacity-20" width="400" height="400"><circle cx="200" cy="200" r="200" fill="white"/></svg>
          <div className="relative max-w-4xl mx-auto text-center text-white py-20 px-6">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">AI Tools to Budget, Save, and Invest — Smarter.</h1>
            <p className="mt-4 text-lg md:text-xl text-white/90">Free calculators + premium templates that pay for themselves on day one.</p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <a href="#tools" className="px-6 py-3 rounded-xl bg-white text-indigo-700 font-semibold hover:shadow-lg">Try Free Tools</a>
              <a href="#pricing" className="px-6 py-3 rounded-xl border border-white/70 text-white hover:bg-white/10">View Pricing</a>
            </div>
            <div className="mt-8 text-white/80 text-sm">No sign-up needed · Secure PayPal checkout</div>
          </div>
        </section>

        {/* Logos */}
        <section className="bg-white py-10">
          <div className="max-w-6xl mx-auto px-6 text-center text-gray-500 text-sm">
            Trusted by budgeters, creators, and side hustlers.
            <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-4 opacity-70">
              <div className="p-3 border rounded-lg">Budget Pro</div>
              <div className="p-3 border rounded-lg">Saver Hub</div>
              <div className="p-3 border rounded-lg">Invest Daily</div>
              <div className="p-3 border rounded-lg">HustleOps</div>
              <div className="p-3 border rounded-lg">Money Stack</div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold">Everything you need to get financially fit</h2>
              <p className="text-gray-600 mt-2">Sharp design, clean data, instant insights.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl border bg-white hover:shadow-lg">
                <h3 className="text-xl font-semibold mb-2">AI-guided Calculations</h3>
                <p className="text-gray-600">Answer “what-if”s for savings, debt, retirement, and more.</p>
              </div>
              <div className="p-6 rounded-2xl border bg-white hover:shadow-lg">
                <h3 className="text-xl font-semibold mb-2">Templates that Work</h3>
                <p className="text-gray-600">Plug-and-play sheets to budget, track side hustles, and plan.</p>
              </div>
              <div className="p-6 rounded-2xl border bg-white hover:shadow-lg">
                <h3 className="text-xl font-semibold mb-2">Own Your Data</h3>
                <p className="text-gray-600">We don’t store your personal inputs. You stay in control.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Tools */}
        <section id="tools" className="py-16">
          <div className="max-w-6xl mx-auto px-6 text-center mb-10">
            <h2 className="text-3xl font-bold">Free Tools & Calculators</h2>
            <p className="text-gray-600">Use them instantly — no account required.</p>
          </div>
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 px-6">
            {/* Loan */}
            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-semibold text-lg mb-4">Loan Repayment Calculator</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <label>Amount ($)<input id="loanAmount" type="number" className="mt-1 border rounded p-2 w-full" defaultValue={10000} /></label>
                <label>APR (%)<input id="loanAPR" type="number" className="mt-1 border rounded p-2 w-full" defaultValue={7} /></label>
                <label>Term (years)<input id="loanYears" type="number" className="mt-1 border rounded p-2 w-full" defaultValue={3} /></label>
              </div>
              <button id="calcLoan" className="mt-4 px-4 py-2 rounded bg-indigo-600 text-white" onClick={()=>{
                const P = parseFloat((document.getElementById('loanAmount') as HTMLInputElement).value || '0');
                const r = parseFloat((document.getElementById('loanAPR') as HTMLInputElement).value || '0');
                const y = parseFloat((document.getElementById('loanYears') as HTMLInputElement).value || '0');
                const rr = (r/100)/12; const n = y*12; const m = rr===0? P/n : P*rr*Math.pow(1+rr,n)/(Math.pow(1+rr,n)-1);
                const el = document.getElementById('loanResult'); if(el) el.textContent = isFinite(m) ? 'Monthly payment: $'+m.toFixed(2) : 'Check inputs.';
              }}>Calculate</button>
              <div id="loanResult" className="mt-3 text-sm text-gray-700"></div>
            </div>

            {/* Savings */}
            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-semibold text-lg mb-4">Savings Growth Estimator</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <label>Start ($)<input id="savStart" type="number" className="mt-1 border rounded p-2 w-full" defaultValue={1000} /></label>
                <label>Monthly ($)<input id="savMonthly" type="number" className="mt-1 border rounded p-2 w-full" defaultValue={200} /></label>
                <label>APR (%)<input id="savAPR" type="number" className="mt-1 border rounded p-2 w-full" defaultValue={5} /></label>
                <label>Years<input id="savYears" type="number" className="mt-1 border rounded p-2 w-full" defaultValue={5} /></label>
              </div>
              <button id="calcSav" className="mt-4 px-4 py-2 rounded bg-indigo-600 text-white" onClick={()=>{
                const start = parseFloat((document.getElementById('savStart') as HTMLInputElement).value || '0');
                const monthly = parseFloat((document.getElementById('savMonthly') as HTMLInputElement).value || '0');
                const apr = (parseFloat((document.getElementById('savAPR') as HTMLInputElement).value || '0'))/100/12;
                const months = (parseFloat((document.getElementById('savYears') as HTMLInputElement).value || '0'))*12;
                let total = start; for(let i=0;i<months;i++) total = total*(1+apr) + monthly;
                const el = document.getElementById('savResult'); if(el) el.textContent = 'Estimated balance: $'+total.toFixed(2);
              }}>Estimate</button>
              <div id="savResult" className="mt-3 text-sm text-gray-700"></div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-16 bg-white border-t">
          <div className="max-w-6xl mx-auto px-6 text-center mb-10">
            <h2 className="text-3xl font-bold">Premium Tools</h2>
            <p className="text-gray-600">One-time purchase · Instant access</p>
          </div>
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
            <div className="rounded-2xl p-6 bg-indigo-600 text-white shadow">
              <h3 className="text-xl font-semibold">AI Budget Template</h3>
              <p className="text-white/90 text-sm mt-1 mb-4">Downloadable Excel/Google Sheet</p>
              <ul className="text-sm space-y-1 mb-4">
                <li>✔ Ready-to-use categories</li>
                <li>✔ Auto charts</li>
                <li>✔ Lifetime updates</li>
              </ul>
              <div id="paypal-button-template"></div>
            </div>
            <div className="rounded-2xl p-6 bg-white border shadow">
              <h3 className="text-xl font-semibold">Side Hustle Tracker</h3>
              <p className="text-gray-600 text-sm mt-1 mb-4">Track profits, expenses, growth</p>
              <ul className="text-sm space-y-1 mb-4">
                <li>✔ Income & expense log</li>
                <li>✔ Profit analytics</li>
                <li>✔ Tax estimate helper</li>
              </ul>
              <div id="paypal-button-tracker"></div>
            </div>
            <div className="rounded-2xl p-6 bg-white border shadow">
              <h3 className="text-xl font-semibold">Finance Ebook Bundle</h3>
              <p className="text-gray-600 text-sm mt-1 mb-4">Step-by-step guides</p>
              <ul className="text-sm space-y-1 mb-4">
                <li>✔ Budgeting 101</li>
                <li>✔ Debt payoff playbook</li>
                <li>✔ Investing starter kit</li>
              </ul>
              <div id="paypal-button-ebooks"></div>
            </div>
          </div>
          <div className="max-w-3xl mx-auto px-6 mt-8">
            <Newsletter />
          </div>
          <p className="text-center text-xs text-gray-500 mt-6">Secure checkout via PayPal. You’ll be redirected to a Thank You page with your download.</p>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-white border-t">
          <div className="max-w-6xl mx-auto px-6 text-center mb-10">
            <h2 className="text-3xl font-bold">Users see results fast</h2>
          </div>
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
            <div className="p-6 rounded-2xl border bg-white shadow-sm">
              <p className="text-gray-700">“The budget template helped me find $300/month in savings.”</p>
              <div className="text-sm text-gray-500 mt-3">— Jordan M.</div>
            </div>
            <div className="p-6 rounded-2xl border bg-white shadow-sm">
              <p className="text-gray-700">“Clean, simple tools. I finally understand my payoff timeline.”</p>
              <div className="text-sm text-gray-500 mt-3">— Alex R.</div>
            </div>
            <div className="p-6 rounded-2xl border bg-white shadow-sm">
              <p className="text-gray-700">“Loved the one-time purchase, instant download.”</p>
              <div className="text-sm text-gray-500 mt-3">— Priya S.</div>
            </div>
          </div>
        </section>
      
        <div className="fixed left-1/2 -translate-x-1/2 bottom-4 z-40 shadow-lg bg-white border rounded-full px-4 py-2 hidden md:flex items-center gap-3">
          <span className="text-sm">Ready to level up your budget?</span>
          <a href="#pricing" className="px-3 py-1 rounded-full bg-indigo-600 text-white text-sm">See Pricing</a>
        </div>
      </main>
        

      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="text-white font-bold text-lg">FinWise AI</div>
            <p className="text-gray-400 text-sm mt-2">Smart tools to help you make better money decisions.</p>
          </div>
          <div>
            <div className="text-white font-semibold mb-2">Company</div>
            <ul className="space-y-1 text-sm">
              <li><a href="#features" className="hover:text-white">Features</a></li>
              <li><a href="#tools" className="hover:text-white">Tools</a></li>
              <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
              <li><a href="#faq" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>
          <div>
            <div className="text-white font-semibold mb-2">Support</div>
            <ul className="space-y-1 text-sm">
              <li><a href="/thank-you" className="hover:text-white">Order Lookup</a></li>
              <li><a href="mailto:support@finwiseai.io" className="hover:text-white">support@finwiseai.io</a></li>
            </ul>
          </div>
        </div>
        <div className="text-center text-gray-500 text-xs pb-8">© 2025 FinWise AI. All rights reserved.</div>
      </footer>
    </>
  );
}
