const app = document.querySelector('#app-content');
const tabs = [...document.querySelectorAll('.tab')];
const screens = ['today', 'flow', 'messages', 'calendar'];

const screenHead = (kicker, title, lead) => `<div class="screen-heading"><div class="kicker">${kicker}</div><h2>${title}</h2>${lead ? `<p>${lead}</p>` : ''}</div>`;
const todayDate = () => new Intl.DateTimeFormat('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());

function todayScreen() {
  return `<div class="date-line"><span>${todayDate()}</span><strong>Uçurtma'da güzel bir gün ☀</strong></div>
    <div class="welcome"><h2>Merhaba, Aylin <span>✦</span></h2><p>Ege'nin gününden küçük bir pencere…</p></div>
    <section class="child-card"><div class="child-row"><span class="child-avatar">E</span><span><span class="child-name">Ege Yılmaz</span><span class="child-class">Kelebekler sınıfı · 4 yaş</span></span><span class="child-switch">⌄</span></div><div class="attendance"><i></i><span>Bugün okula giriş yaptı</span><strong>08:42</strong></div></section>
    <div class="section-title"><h3>Bugün neler yaptı?</h3><button class="text-link" data-screen="flow">Günlük akış →</button></div>
    <article class="day-card" data-screen="flow"><div class="day-image"><img src="assets/etkinlik.jpg" alt="Boyama etkinliği malzemeleri" /></div><div class="day-copy"><div class="tag">SANAT ETKİNLİĞİ</div><h4>Renklerle kendi bahçemizi çizdik</h4><p>Bol renk, biraz hayal gücü…</p></div><span class="day-time">10:15</span></article>
    <div class="section-title"><h3>Öğretmeninden sana</h3><span class="text-link">Bugün</span></div>
    <article class="teacher-note"><span class="teacher-icon">♡</span><span><strong>Günün küçük notu</strong><p>Ege bugün arkadaşlarıyla çok güzel bir oyun kurdu. Hikâye saatinde kitabını kendi seçti. 🌿</p><small>Öğretmen Derya · 14:32</small></span></article>
    <div class="section-title"><h3>Günün özeti</h3><button class="text-link" data-screen="flow">Tümünü gör</button></div>
    <div class="mini-stats"><div class="mini-stat"><span>Keyifli oyun</span><strong><i>●</i> Bol kahkaha</strong></div><div class="mini-stat"><span>Bugünkü etkinlik</span><strong>🎨 Sanat zamanı</strong></div></div>`;
}

function flowScreen() {
  return `${screenHead('BUGÜN · KELEBEKLER SINIFI', 'Günlük akış', 'Ege’nin gün içinde katıldığı etkinliklere göz at.')}
    <div class="child-card"><div class="child-row"><span class="child-avatar">E</span><span><span class="child-name">Ege Yılmaz</span><span class="child-class">Gün sonu özeti · Bugün</span></span><span class="child-switch">☀</span></div><div class="attendance"><i></i><span>Okulda geçirdiği gün</span><strong>08:42 — devam ediyor</strong></div></div>
    <div class="section-title"><h3>Günün akışı</h3><span class="text-link">Bugün</span></div>
    <div class="timeline"><div class="timeline-item"><span class="timeline-dot">✓</span><div class="timeline-card"><img src="assets/sinif.jpg" alt="Sınıfta sabah karşılaması"/><div class="timeline-copy"><span class="timeline-time">08:42</span><strong>Okula merhaba</strong><p>Güne sınıf arkadaşlarıyla başladı.</p></div></div></div>
    <div class="timeline-item"><span class="timeline-dot">☼</span><div class="timeline-card"><img src="assets/bahce.jpg" alt="Bahçede oyun zamanı"/><div class="timeline-copy"><span class="timeline-time">09:30</span><strong>Bahçede oyun zamanı</strong><p>Hareket ettik, keşfettik, eğlendik.</p></div></div></div>
    <div class="timeline-item"><span class="timeline-dot">✿</span><div class="timeline-card"><img src="assets/etkinlik.jpg" alt="Sanat etkinliği"/><div class="timeline-copy"><span class="timeline-time">10:15</span><strong>Renklerle hayal kurduk</strong><p>Bugünkü sanat etkinliğimizden bir kare.</p></div></div></div>
    <div class="timeline-item"><span class="timeline-dot">♡</span><div class="timeline-card"><img src="assets/menu.jpg" alt="Öğle yemeği"/><div class="timeline-copy"><span class="timeline-time">12:00</span><strong>Öğle yemeği</strong><p>Menüden mercimek çorbası ve fırında tavuk.</p></div></div></div></div>
    <div class="section-title"><h3>Bugünkü menü</h3><button class="text-link" data-screen="calendar">Haftalık menü →</button></div>
    <section class="menu-card"><img src="assets/menu.jpg" alt="Kreş yemek masası"/><div class="menu-details"><strong>Özenle hazırlanan öğünler</strong><div class="menu-row"><span>Öğle</span><b>Mercimek çorbası · Fırında tavuk</b></div><div class="menu-row"><span>İkindi</span><b>Elmalı kek · Ayran</b></div></div></section>`;
}

function messagesScreen() {
  return `${screenHead('OKUL İLETİŞİMİ', 'Mesajlar', 'Öğretmenlerle kısa ve güvenli iletişim.')}
    <div class="message-list"><article class="message-card" data-action="Öğretmen notu açıldı"><span class="teacher-avatar">D</span><span class="message-copy"><span class="message-head"><strong>Öğretmen Derya</strong><span>14:32</span></span><p>Ege bugün sanat etkinliğinde rengârenk bir bahçe resmi yaptı. Eve götürmesi için çantasına koyduk. 🌷</p></span><i class="unread"></i></article>
    <article class="message-card" data-action="Sınıf duyurusu açıldı"><span class="teacher-avatar" style="background:#e6eeff;color:#2f5fd0">U</span><span class="message-copy"><span class="message-head"><strong>Uçurtma Kreş</strong><span>Dün</span></span><p>Yarın bahçe etkinliğimiz var. Çantanıza yedek kıyafet koymayı unutmayın. ☀</p></span></article>
    <article class="message-card" data-action="Öğretmen notu açıldı"><span class="teacher-avatar" style="background:#e0f3e8;color:#318558">D</span><span class="message-copy"><span class="message-head"><strong>Öğretmen Derya</strong><span>Pzt</span></span><p>Bu hafta “doğa ve mevsimler” konusunu keşfediyoruz. Evden bir yaprak getirebilirsiniz.</p></span></article></div>
    <div class="message-compose"><span>Bir şey mi sormak istiyorsun?</span><button type="button" data-action="Öğretmene mesaj ekranı açıldı">Mesaj yaz</button></div>
    <div class="section-title"><h3>Bilgilendirme</h3></div><article class="teacher-note"><span class="teacher-icon">ℹ</span><span><strong>Örnek uygulama</strong><p>Bu demo ekranındaki isimler ve mesajlar örnektir. Gerçek kullanımda iletişim okul yönetimi üzerinden yürür.</p></span></article>`;
}

function calendarScreen() {
  const date = new Date();
  const month = new Intl.DateTimeFormat('tr-TR', { month: 'long', year: 'numeric' }).format(date);
  const firstWeekday = (new Date(date.getFullYear(), date.getMonth(), 1).getDay() + 6) % 7;
  const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const cells = [...Array(firstWeekday).fill('<span></span>'), ...Array.from({length: daysInMonth}, (_, i) => {
    const day = i + 1;
    const today = day === date.getDate();
    const event = [5, 12, 19, 26].includes(day);
    return `<span class="${today ? 'today' : event ? 'event' : ''}">${day}</span>`;
  })].join('');
  return `${screenHead('OKUL TAKVİMİ', 'Takvim', 'Etkinlikleri ve önemli günleri bir arada gör.')}
    <section class="calendar-card"><div class="calendar-month"><button aria-label="Önceki ay" data-action="Önceki ay gösterildi">‹</button><span>${month}</span><button aria-label="Sonraki ay" data-action="Sonraki ay gösterildi">›</button></div><div class="calendar-grid"><span class="weekday">Pt</span><span class="weekday">Sa</span><span class="weekday">Ça</span><span class="weekday">Pe</span><span class="weekday">Cu</span><span class="weekday">Ct</span><span class="weekday">Pa</span>${cells}</div></section>
    <div class="section-title"><h3>Yaklaşan etkinlikler</h3><span class="text-link">Bu ay</span></div>
    <article class="event-card"><span class="event-date">CUM<br/>05</span><span><strong>Bahçede aile buluşması</strong><small>10:30 · Okul bahçesi</small></span></article>
    <article class="event-card"><span class="event-date" style="background:#e6eeff;color:#2f5fd0">PER<br/>12</span><span><strong>Kitap paylaşım günü</strong><small>Çocuğunuzun sevdiği kitabı getirebilir.</small></span></article>
    <div class="section-title"><h3>Haftalık menü</h3><button class="text-link" data-screen="flow">Bugünün menüsü →</button></div>
    <section class="menu-card"><img src="assets/menu.jpg" alt="Haftalık menü"/><div class="menu-details"><strong>Bu haftanın mutfağından</strong><p>Mevsim sebzeleriyle hazırlanan, dengeli ve çeşitli öğünler.</p><div class="menu-row"><span>Pzt – Cum</span><b>Haftalık listeyi görüntüle →</b></div></div></section>`;
}

const renderers = {today: todayScreen, flow: flowScreen, messages: messagesScreen, calendar: calendarScreen};
function navigate(screen) {
  if (!screens.includes(screen)) return;
  app.innerHTML = renderers[screen]();
  tabs.forEach((tab) => {
    const active = tab.dataset.tab === screen;
    tab.classList.toggle('active', active);
    if (active) tab.setAttribute('aria-current', 'page'); else tab.removeAttribute('aria-current');
  });
  app.scrollTop = 0;
}

let toastTimer;
function toast(message) {
  document.querySelector('.toast')?.remove();
  const item = document.createElement('div');
  item.className = 'toast'; item.textContent = message;
  document.querySelector('.phone-screen').append(item);
  requestAnimationFrame(() => item.classList.add('show'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { item.classList.remove('show'); setTimeout(() => item.remove(), 250); }, 1900);
}

document.addEventListener('click', (event) => {
  const tab = event.target.closest('[data-tab]');
  if (tab) return navigate(tab.dataset.tab);
  const screen = event.target.closest('[data-screen]');
  if (screen) { event.preventDefault(); return navigate(screen.dataset.screen); }
  const action = event.target.closest('[data-action]');
  if (action) toast(action.dataset.action);
});

function updateClock() { document.querySelector('#clock').textContent = new Date().toLocaleTimeString('tr-TR', {hour:'2-digit', minute:'2-digit'}); }
updateClock();
setInterval(updateClock, 30000);
navigate('today');
