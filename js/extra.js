const DIC={"Hunar o‘rganish": ["Ремёсла", "Learning crafts"], "Bayramlar": ["Праздники", "Celebrations"], "Darslar": ["Уроки", "Lessons"], "Kitob yarmarkasi": ["Книжная ярмарка", "Book fair"], "Sport": ["Спорт", "Sport"], "Ekskursiya": ["Экскурсии", "Trips"], "Maktabimiz": ["Наша школа", "Our school"], "Maktabdagi tadbirlar: bayram saflanishi": ["Школьные мероприятия: праздничная линейка", "School events: festive assembly"], "Dars jarayoni": ["На уроке", "In class"], "Maktabdagi tadbirlar: kitob yarmarkasi": ["Школьные мероприятия: книжная ярмарка", "School events: book fair"], "Maktabdagi tadbirlar: futbol musobaqasi": ["Школьные мероприятия: футбольный матч", "School events: football match"], "Tanishuv safari": ["Познавательная поездка", "Study visit"], "5-maktab binosi": ["Здание школы №5", "School No. 5 building"], "O‘quvchilar mebel yasash hunari bilan tanishmoqda": ["Ученики знакомятся с мебельным делом", "Students learning furniture making"], "O‘quvchilar qassoblik kasbi bilan tanishmoqda": ["Ученики знакомятся с профессией мясника", "Students learning about the butcher's trade"], "O‘quvchilar doira chalishni o‘rganmoqda": ["Ученики учатся играть на дойре", "Students learning to play the doira"], "Kelajak lideri": ["Лидер будущего", "Future leader"], "Ijtimoiy tashabbus koordinatori": ["Координатор социальных инициатив", "Social initiatives coordinator"], "Media koordinatori": ["Медиакоординатор", "Media coordinator"], "Ekologiya koordinatori": ["Координатор экологии", "Ecology coordinator"], "Sport koordinatori": ["Координатор спорта", "Sports coordinator"], "IT va sun’iy intellekt koordinatori": ["Координатор IT и ИИ", "IT and AI coordinator"], "Madaniyat koordinatori": ["Координатор культуры", "Culture coordinator"], "Ta’lim koordinatori": ["Координатор образования", "Education coordinator"], "O‘quvchilar kengashi": ["Совет учеников", "Student council"], "Tadbirlar": ["Мероприятия", "Events"], "Ishga kirish": ["Вакансии", "Jobs"], "5-maktab o‘quvchilar kengashi": ["Совет учеников школы №5", "School No. 5 student council"], "2026-yil oktabr oyida saylangan o‘quvchilar": ["Ученики, избранные в октябре 2026 года", "Students elected in October 2026"], "Vazifalari": ["Обязанности", "Duties"], "sinf": ["класс", "class"], "ovoz": ["голосов", "votes"], "Sinf vakillari": ["Представители классов", "Class representatives"], "Sinf": ["Класс", "Class"], "F.I.Sh.": ["Ф.И.О.", "Full name"], "Ovoz": ["Голоса", "Votes"], "Maktabdagi tadbirlar": ["Школьные мероприятия", "School events"], "Rasmni kattalashtirish uchun ustiga bosing": ["Нажмите на фото, чтобы увеличить", "Tap a photo to enlarge"], "Barchasi": ["Все", "All"], "Bizning jamoaga qo‘shiling": ["Присоединяйтесь к нашей команде", "Join our team"], "O‘qituvchilikka ariza topshiring. Ma’muriyat siz bilan bog‘lanadi.": ["Подайте заявку на должность учителя. Администрация свяжется с вами.", "Apply for a teaching position. The administration will contact you."], "Ariza topshirish": ["Подать заявку", "Apply now"], "Ism va familiya": ["Имя и фамилия", "Full name"], "Telefon raqami": ["Номер телефона", "Phone number"], "Qaysi fandan": ["Предмет", "Subject"], "Tajribasi (yil)": ["Стаж (лет)", "Experience (years)"], "Ma’lumoti": ["Образование", "Education"], "Oliy": ["Высшее", "Higher"], "O‘rta maxsus": ["Среднее специальное", "Vocational"], "Talaba": ["Студент", "Student"], "O‘zingiz haqingizda": ["О себе", "About you"], "Yuborish": ["Отправить", "Send"], "Yopish": ["Закрыть", "Close"], "Yuborilmoqda...": ["Отправка...", "Sending..."], "Arizangiz yuborildi!": ["Заявка отправлена!", "Application sent!"], "Yuborilmadi. Birozdan so‘ng qayta urinib ko‘ring.": ["Не отправлено. Попробуйте позже.", "Not sent. Please try again later."], "Bosh sahifa": ["Главная", "Home"], "Maktab haqida": ["О школе", "About"], "Sinfxonalar": ["Классы", "Classrooms"], "Maktab hovlisi": ["Двор", "Schoolyard"], "Sport zali": ["Спортзал", "Gym"], "Galereya": ["Галерея", "Gallery"], "Aloqa": ["Контакты", "Contact"], "Bizning maktabimiz — kelajak sari birinchi qadam!": ["Наша школа — первый шаг в будущее!", "Our school: the first step to the future!"], "Maktab bilan tanishish": ["Познакомиться со школой", "Explore the school"], "Rasmlarni ko‘rish": ["Смотреть фото", "View photos"], "Xabar qoldirish": ["Оставить сообщение", "Leave a message"], "Xabarni yuborish": ["Отправить сообщение", "Send message"]};
let lang = 'uz';
try { lang = localStorage.getItem('lang') || 'uz'; } catch (e) {}
const MAP = {a:'а',b:'б',d:'д',e:'е',f:'ф',g:'г',h:'ҳ',i:'и',j:'ж',k:'к',l:'л',m:'м',n:'н',o:'о',p:'п',q:'қ',r:'р',s:'с',t:'т',u:'у',v:'в',x:'х',y:'й',z:'з',c:'ц'};
const DI = {'o‘':'ў','g‘':'ғ',sh:'ш',ch:'ч',yo:'ё',yu:'ю',ya:'я',ye:'е'};
function cyr(s) {
  return s.replace(/[A-Za-z‘’'`ʻ]+/g, w => {
    if (/^(IT|PISA|Telegram|I|II)$/.test(w)) return w;
    const n = w.replace(/([ogOG])['`ʻ’‘]/g, '$1‘').replace(/['’`ʻ]/g, 'ъ');
    return n.replace(/o‘|g‘|sh|ch|yo(?!‘)|yu|ya|ye|[a-z]/gi, (m, i) => {
      const k = m.toLowerCase();
      const r = k === 'e' && i === 0 ? 'э' : DI[k] || MAP[k] || m;
      return m[0] !== m[0].toLowerCase() ? r.toUpperCase() : r;
    });
  });
}
function tr(s) {
  const k = s.trim().replace(/\s+/g, ' ');
  if (!k || lang === 'uz') return s;
  if (lang === 'cy') return cyr(s);
  const v = DIC[k];
  return v ? s.replace(s.trim(), () => v[lang === 'ru' ? 0 : 1]) : s;
}
function translate() {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    if (n.parentElement.closest('script,style,[translate="no"]')) continue;
    if (n.nodeValue !== n._t) n._o = n.nodeValue;
    const x = tr(n._o);
    n._t = x;
    if (n.nodeValue !== x) n.nodeValue = x;
  }
}
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
$('#lang').value = lang;
$('#lang').onchange = e => {
  lang = e.target.value;
  document.documentElement.lang = lang === 'cy' ? 'uz-Cyrl' : lang;
  try { localStorage.setItem('lang', lang); } catch (x) {}
  translate();
};
translate();
new MutationObserver(translate).observe(document.body, {subtree: true, childList: true, characterData: true});

$$('.chip[data-f]').forEach(b => b.onclick = () => {
  $$('.chip[data-f]').forEach(c => c.classList.toggle('on', c === b));
  $$('.ph').forEach(p => p.hidden = b.dataset.f !== 'all' && p.dataset.c !== b.dataset.f);
});
const dlg = $('#phDlg');
let list = [], at = 0;
function show(i) {
  at = (i + list.length) % list.length;
  dlg.querySelector('img').src = list[at].querySelector('img').src;
  dlg.querySelector('p').textContent = list[at].querySelector('figcaption').textContent;
}
$$('.ph').forEach(p => {
  p.onclick = () => { list = $$('.ph:not([hidden])'); show(list.indexOf(p)); dlg.showModal(); };
  p.onkeydown = e => { if (e.key === 'Enter') p.click(); };
});
dlg.querySelectorAll('[data-d]').forEach(b => b.onclick = () => show(at + +b.dataset.d));
dlg.onkeydown = e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); };
$$('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());
$('#jobOpen').onclick = () => $('#jobDlg').showModal();
$('#jobForm').onsubmit = async e => {
  e.preventDefault();
  const f = e.target, msg = $('#jobMsg'), btn = f.querySelector('[type=submit]');
  btn.disabled = true;
  msg.textContent = 'Yuborilmoqda...';
  try {
    const r = await fetch('/api/apply', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(Object.fromEntries(new FormData(f)))});
    if (!r.ok) throw 0;
    f.reset();
    msg.textContent = 'Arizangiz yuborildi!';
  } catch (x) {
    msg.textContent = 'Yuborilmadi. Birozdan so‘ng qayta urinib ko‘ring.';
  }
  btn.disabled = false;
};
