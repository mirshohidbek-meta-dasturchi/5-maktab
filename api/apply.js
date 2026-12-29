// Token brauzerga chiqmaydi: u faqat Vercel Environment Variables ichida turadi.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const b = req.body || {};
  if (b.website) return res.status(200).json({ ok: true }); // spam-bot tuzog'i
  const v = k => String(b[k] ?? '').trim().slice(0, 600);
  if (!v('name') || !v('phone') || !v('subject') || !v('exp')) return res.status(400).json({ ok: false });
  const { BOT_TOKEN, CHAT_ID } = process.env;
  if (!BOT_TOKEN || !CHAT_ID) return res.status(500).json({ ok: false });
  const text = `Yangi o'qituvchi arizasi\n\nIsm familiya: ${v('name')}\nTelefon: ${v('phone')}\nFan: ${v('subject')}\nTajriba: ${v('exp')} yil\nMa'lumoti: ${v('edu')}\nO'zi haqida: ${v('about') || '-'}`;
  const r = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: CHAT_ID, text })
  });
  res.status(r.ok ? 200 : 502).json({ ok: r.ok });
}
