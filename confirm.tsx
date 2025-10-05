
import { useEffect } from 'react';
export default function ConfirmPage(){
  useEffect(()=>{
    const p = new URLSearchParams(window.location.search);
    const token = p.get('token');
    if (token) window.location.href = '/api/confirm-subscription?token=' + encodeURIComponent(token);
  },[]);
  return <div style={{padding:'2rem', fontFamily:'sans-serif'}}>Confirming your subscription…</div>;
}
