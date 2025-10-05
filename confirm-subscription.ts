
import type { NextApiRequest, NextApiResponse } from 'next';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.SUPABASE_URL as string, process.env.SUPABASE_SERVICE_ROLE_KEY as string);

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  const token = (req.query.token || '') as string;
  if (!token) return res.status(400).json({ error: 'Missing token' });
  const { data, error } = await supabase.from('subscribers').update({ status: 'confirmed', confirmed_at: new Date().toISOString() }).eq('token', token).select('email').single();
  if (error || !data) return res.status(400).json({ error: 'Invalid or expired token' });
  return res.redirect(302, '/confirmed');
}
