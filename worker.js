// Cloudflare Worker: nhận đăng ký từ website -> gửi tin nhắn Telegram ngay lập tức cho chủ trung tâm.
// Đặt 2 biến bí mật (Settings > Variables > Secrets): TG_TOKEN, TG_CHAT_ID
const CORS={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'POST,OPTIONS'};
const esc=s=>String(s||'').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
export default{async fetch(req,env){
  if(req.method==='OPTIONS')return new Response(null,{headers:CORS});
  if(req.method!=='POST')return new Response('ok',{headers:CORS});
  const d=await req.json().catch(()=>null);
  if(!d||!d.name||!d.phone)return new Response('bad',{status:400,headers:CORS});
  const text=`🔔 <b>ĐĂNG KÝ MỚI</b>\n👤 ${esc(d.name)}\n📞 ${esc(d.phone)}\n🎂 Tuổi: ${esc(d.age)||'-'}\n📚 Khóa: ${esc(d.course)}\n🏫 Hình thức: ${esc(d.mode)}\n📝 ${esc(d.note)||'-'}\n🕒 ${esc(d.time)}`;
  const r=await fetch(`https://api.telegram.org/bot${env.TG_TOKEN}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:env.TG_CHAT_ID,text,parse_mode:'HTML'})});
  return new Response(r.ok?'ok':'fail',{status:r.ok?200:502,headers:CORS});
}}
