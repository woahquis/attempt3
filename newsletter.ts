
import type { NextApiRequest, NextApiResponse } from 'next';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.SUPABASE_URL as string, process.env.SUPABASE_SERVICE_ROLE_KEY as string);

async function sendEmail(to: string, subject: string, html: string){
  if (process.env.RESEND_API_KEY){
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.NEWSLETTER_FROM || 'FinWise AI <noreply@finwiseai.io>', to, subject, html })
    });
    if (!res.ok) throw new Error('Resend API error');
    return;
  }
  if (process.env.SENDGRID_API_KEY){
    const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${process.env.SENDGRID_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: to }] }],
        from: { email: (process.env.NEWSLETTER_FROM || 'noreply@finwiseai.io') },
        subject, content: [{ type: 'text/html', value: html }]
      })
    });
    if (!res.ok) throw new Error('SendGrid API error');
    return;
  }
  console.log('Email (dev fallback):', { to, subject, html });
}

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { email }:{ email?:string } = req.body || {};
  if (!email || typeof email !== 'string') return res.status(400).json({ error: 'Email required' });

  const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '') as string;
  const ua = (req.headers['user-agent'] || '') as string;
  const token = (Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)).slice(0, 40);

  // Upsert logic: if exists and confirmed, OK; if pending, regenerate token
  const { data: existing } = await supabase.from('subscribers').select('id,status').eq('email', email).maybeSingle();
  if (existing && existing.status === 'confirmed') return res.status(200).json({ ok: true });

  if (!existing){
    const { error } = await supabase.from('subscribers').insert({ email, status: 'pending', token, ip, user_agent: ua });
    if (error) return res.status(500).json({ error: error.message });
  } else {
    const { error } = await supabase.from('subscribers').update({ status: 'pending', token, ip, user_agent: ua }).eq('email', email);
    if (error) return res.status(500).json({ error: error.message });
  }

  const baseUrl = process.env.PUBLIC_BASE_URL || 'https://finwiseai.io';
  const confirmUrl = `${baseUrl}/confirm?token=${token}`;
  const html = `<p>Confirm your FinWise AI subscription:</p><p><a href="${confirmUrl}">Yes, subscribe me</a></p><p>If you didn’t request this, you can ignore this email.</p>`;

  try {
    await sendEmail(email, 'Confirm your FinWise AI subscription', html);
  } catch (e:any){
    return res.status(500).json({ error: e.message || 'Email send failed' });
  }
  return res.status(200).json({ ok: true });
}
