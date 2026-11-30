const app = document.querySelector('#app-content');
const tabs = [...document.querySelectorAll('.tab')];
const screens = ['home', 'lessons', 'exam', 'routes'];
let current = 'home';
let answered = false;

const header = (eyebrow, title, lead = '') => `<div class="screen-heading"><div class="backline">${eyebrow}</div><h2>${title}</h2>${lead ? `<p>${lead}</p>` : ''}</div>`;
const lessonCard = (image, category, title, duration, progress = 0) => `<article class="lesson-card" data-play="${title}"><div class="thumb ${image}"><span class="play-dot">▶</span></div><div class="lesson-copy"><div class="card-kicker">${category}</div><div class="card-title">${title}</div><div class="card-meta">▶ &nbsp;${duration} dk${progress ? ` · ${progress}% tamamlandı` : ''}</div>${progress ? `<div class="lesson-progress"><i style="width:${progress}%"></i></div>` : ''}</div></article>`;

function homeScreen() {
  return `<div class="greeting"><div class="greeting-kicker">30 Kasım Pazartesi</div><h2>Merhaba, Ece <span>✦</span></h2></div>
    <section class="progress-card"><div class="progress-head"><div><div class="overline">B sınıfı yolculuğun</div><div class="card-meta">Sınava hazırlanıyorsun</div></div><strong class="progress-percent">%68</strong></div><div class="progress-track"><i></i></div><div class="progress-foot"><span>12 / 18 konu tamamlandı</span><span>Devam et →</span></div></section>
    <div class="section-title"><h3>Kaldığın yerden</h3><button class="text-link" data-go="lessons">Tüm dersler</button></div>
    <article class="next-card" data-play="Trafik işaretleri ve anlamları"><div class="thumb video"><span class="play-dot">▶</span></div><div><div class="card-kicker">TRAFİK · 04. DERS</div><div class="card-title">Trafik işaretleri ve anlamları</div><div class="card-meta">12 dk · Kaldığın yerden</div></div><span class="round-arrow">›</span></article>
    <div class="section-title"><h3>Bugünkü hedefin</h3><span class="text-link">1 / 3</span></div>
    <div class="stat-row"><div class="stat-card"><div class="stat-top"><span>Günlük seri</span><span class="stat-mark">✦</span></div><div class="stat-value">5 <small>gün</small></div></div><div class="stat-card"><div class="stat-top"><span>Doğru cevap</span><span class="stat-mark">↗</span></div><div class="stat-value">%84 <small>başarı</small></div></div></div>
    <div class="section-title"><h3>Senin için önerildi</h3><button class="text-link" data-go="routes">Keşfet</button></div>
    <article class="next-card" data-go="routes"><div class="thumb road"><span class="play-dot">▶</span></div><div><div class="card-kicker">DİREKSİYON</div><div class="card-title">L parkuru: püf noktalar</div><div class="card-meta">8 dk · Parkur anlatımı</div></div><span class="round-arrow">›</span></article>`;
}

function lessonsScreen() {
  return `${header('ÖĞRENME ALANI', 'Video dersler', 'Kısa derslerle konuları kendi hızında tamamla.')}
    <div class="filter-row"><button class="filter-chip selected" data-filter="Tümü">Tümü</button><button class="filter-chip" data-filter="Trafik">Trafik</button><button class="filter-chip" data-filter="Motor">Motor</button><button class="filter-chip" data-filter="İlk yardım">İlk yardım</button></div>
    <div class="lesson-list">${lessonCard('video', 'TRAFİK · 04. DERS', 'Trafik işaretleri ve anlamları', '12', 52)}${lessonCard('signs', 'SINAV HAZIRLIĞI', 'Geçiş üstünlüğü ve kavşaklar', '09')}${lessonCard('road', 'DİREKSİYON', 'Araca ilk biniş ve kontroller', '07')}${lessonCard('video', 'MOTOR BİLGİSİ', 'Gösterge panelini tanıyalım', '11')}</div>
    <p class="card-meta" style="text-align:center;margin:14px 0 4px">Yeni dersler her hafta eklenir</p>`;
}

function examScreen() {
  return `${header('SINAVA HAZIRLIK', 'Bilgini dene', 'Kısa testlerle sınav pratiği yap, eksik konularını keşfet.')}
    <section class="exam-banner"><div class="card-kicker">GÜNLÜK DENEME</div><h3>Bugün 10 soru çöz</h3><p>Hazırlığın her gün biraz daha güçlensin.</p><div class="exam-stats"><div><strong>10</strong><small>SORU</small></div><div><strong>8 dk</strong><small>ORTALAMA</small></div><div><strong>%84</strong><small>BAŞARIN</small></div></div></section>
    <section class="question-card"><div class="question-top"><span class="question-number">SORU 1 / 10</span><span>🚘 &nbsp; Trafik adabı</span></div><p class="question-text">Kontrolsüz kavşakta iki araç aynı anda gelirse, hangi araç önce geçmelidir?</p><div class="answer-list"><button class="answer" data-answer="false"><b>A</b> Hızı yüksek olan araç</button><button class="answer" data-answer="true"><b>B</b> Sağdan gelen araç</button><button class="answer" data-answer="false"><b>C</b> Büyük araç</button><button class="answer" data-answer="false"><b>D</b> Korna çalan araç</button></div><p class="answer-message" id="answer-message">Bir cevap seçerek devam et.</p></section>
    <div class="section-title"><h3>Konu testleri</h3><button class="text-link" data-go="lessons">Konuları gör</button></div>
    <div class="stat-row"><div class="stat-card"><div class="stat-top"><span>Trafik ve çevre</span><span class="stat-mark">›</span></div><div class="stat-value">24 <small>soru</small></div></div><div class="stat-card"><div class="stat-top"><span>İlk yardım</span><span class="stat-mark">›</span></div><div class="stat-value">18 <small>soru</small></div></div></div>`;
}

function routesScreen() {
  return `${header('DİREKSİYON EĞİTİMİ', 'Parkurları keşfet', 'Sınav alanını tanı. Manevraları videolarla adım adım öğren.')}
    <article class="route-feature"><img src="assets/parkur.jpg" alt="Parkurda slalom dubaları" /><span class="route-duration">08:24</span><button class="route-play" data-play="L parkuru: adım adım sınav provası" aria-label="Parkur videosunu oynat">▶</button><div class="route-caption"><strong>L parkuru provası</strong><small>İzmir · B sınıfı direksiyon sınavı</small></div></article>
    <div class="route-info"><span>PARKUR<strong>4 temel manevra</strong></span><span>VİDEO<strong>Adım adım anlatım</strong></span><span>GÜNCELLEME<strong>Bu dönem</strong></span></div>
    <div class="section-title"><h3>Diğer anlatımlar</h3><span class="text-link">3 video</span></div>
    <div class="route-list"><article class="route-row" data-play="Geri park: referans noktaları"><div class="route-thumb"><img src="assets/parkur.jpg" alt="" /></div><div class="route-row-text"><strong>Geri park: referans noktaları</strong><small>06:12 · Manevra anlatımı</small></div><span class="round-arrow">▶</span></article><article class="route-row" data-play="Paralel park: adım adım"><div class="route-thumb"><img src="assets/yol.jpg" alt="" /></div><div class="route-row-text"><strong>Paralel park: adım adım</strong><small>07:45 · Manevra anlatımı</small></div><span class="round-arrow">▶</span></article><article class="route-row" data-play="Sınav öncesi araç kontrolleri"><div class="route-thumb"><img src="assets/ders.jpg" alt="" /></div><div class="route-row-text"><strong>Sınav öncesi araç kontrolleri</strong><small>04:30 · Sınav hazırlığı</small></div><span class="round-arrow">▶</span></article></div>`;
}

const renderers = {home: homeScreen, lessons: lessonsScreen, exam: examScreen, routes: routesScreen};
function desktopContent(screen) {
  if (screen === 'lessons') return `<div class="pc-title-row"><div><h2>Video dersler</h2><p>Konuları kendi hızında tamamla.</p></div><button class="pc-yellow-btn">Ders programım</button></div>
    <div class="pc-content-grid"><article class="pc-content-card" data-play="Trafik işaretleri ve anlamları"><img src="assets/ders.jpg" alt="Trafik dersi"/><div><strong>Trafik işaretleri ve anlamları</strong><small>12 dk · %52 tamamlandı</small></div></article><article class="pc-content-card" data-play="Geçiş üstünlüğü ve kavşaklar"><img src="assets/sinav.jpg" alt="Sınav hazırlığı"/><div><strong>Geçiş üstünlüğü ve kavşaklar</strong><small>09 dk · Trafik</small></div></article><article class="pc-content-card" data-play="Araca ilk biniş ve kontroller"><img src="assets/yol.jpg" alt="Sürüş dersi"/><div><strong>Araca ilk biniş ve kontroller</strong><small>07 dk · Direksiyon</small></div></article><article class="pc-content-card" data-play="Gösterge panelini tanıyalım"><img src="assets/ders.jpg" alt="Araç göstergeleri"/><div><strong>Gösterge panelini tanıyalım</strong><small>11 dk · Motor bilgisi</small></div></article></div>`;
  if (screen === 'exam') return `<div class="pc-title-row"><div><h2>Deneme sınavı</h2><p>Her gün biraz daha hazır ol.</p></div><button class="pc-yellow-btn">Sınava başla&nbsp; →</button></div>
    <div class="pc-stats"><div class="pc-stat"><span>Günlük deneme</span><strong>10 <em>soru</em></strong></div><div class="pc-stat"><span>Ortalama başarı</span><strong>%84 <em>↑ iyi gidiyor</em></strong></div><div class="pc-stat"><span>Çözülen soru</span><strong>126 <em>bu hafta</em></strong></div></div>
    <section class="pc-question"><div class="pc-panel-head"><h3>Örnek soru · Trafik adabı</h3><button>1 / 10</button></div><h3>Kontrolsüz kavşakta iki araç aynı anda gelirse, hangi araç önce geçmelidir?</h3><div class="pc-answers"><button class="pc-answer" data-play="Cevabın kaydedildi">A &nbsp; Hızı yüksek olan araç</button><button class="pc-answer" data-play="Doğru cevap: sağdan gelen araç">B &nbsp; Sağdan gelen araç</button><button class="pc-answer" data-play="Cevabın kaydedildi">C &nbsp; Büyük araç</button><button class="pc-answer" data-play="Cevabın kaydedildi">D &nbsp; Korna çalan araç</button></div></section>`;
  if (screen === 'routes') return `<div class="pc-title-row"><div><h2>Direksiyon parkurları</h2><p>Sınav alanını ve manevraları önceden tanı.</p></div><button class="pc-yellow-btn">Tüm parkurlar</button></div>
    <article class="pc-route-hero" data-play="L parkuru provası"><img src="assets/parkur.jpg" alt="Parkurda slalom dubaları"/><div><strong>L parkuru provası</strong><small>İzmir · B sınıfı · 08:24</small></div></article>
    <div class="pc-content-grid"><article class="pc-content-card" data-play="Geri park: referans noktaları"><img src="assets/parkur.jpg" alt="Geri park anlatımı"/><div><strong>Geri park: referans noktaları</strong><small>06:12 · Manevra anlatımı</small></div></article><article class="pc-content-card" data-play="Paralel park: adım adım"><img src="assets/yol.jpg" alt="Paralel park"/><div><strong>Paralel park: adım adım</strong><small>07:45 · Manevra anlatımı</small></div></article></div>`;
  return `<div class="pc-title-row"><div><h2>Merhaba Ece, hoş geldin <span style="color:#d5a600">✦</span></h2><p>Ehliyet hedefin için güzel bir gün. Kaldığın yerden devam edebilirsin.</p></div><button class="pc-yellow-btn" data-go="lessons">Derse devam et&nbsp; →</button></div>
    <div class="pc-stats"><div class="pc-stat"><span>Kurs ilerlemen</span><strong>%68 <em>↗ bu hafta +%12</em></strong></div><div class="pc-stat"><span>Günlük çalışma serisi</span><strong>5 gün <em>harika gidiyor</em></strong></div><div class="pc-stat"><span>Deneme sınavı başarısı</span><strong>%84 <em>son 7 gün</em></strong></div></div>
    <div class="pc-grid"><section class="pc-panel"><div class="pc-panel-head"><h3>Kaldığın yerden devam et</h3><button data-go="lessons">Tüm dersler →</button></div><div class="pc-course"><div class="pc-course-img"><img src="assets/ders.jpg" alt="Trafik dersi"/></div><div class="pc-course-copy"><div class="card-kicker">TRAFİK · 04. DERS</div><h4>Trafik işaretleri ve anlamları</h4><p>12 dk · Kaldığın yerden devam et</p><div class="progress-track"><i style="width:52%"></i></div></div></div></section><section class="pc-panel"><div class="pc-panel-head"><h3>Bu haftaki hedefin</h3><button>Detaylar →</button></div><div class="pc-streak"><b>✦</b><span><strong>5 günlük çalışma serisi</strong>Serini korumak için bugün bir ders izle.</span></div><div style="height:9px"></div><div class="pc-lesson"><span class="pc-lesson-icon">✓</span><span><strong>10 deneme sorusu çöz</strong><small>Bugün · 6 soru kaldı</small></span></div></section></div>
    <section class="pc-wide-panel"><div class="pc-panel-head"><h3>Sana önerilenler</h3><button data-go="routes">Tüm içerikleri gör →</button></div><div class="pc-list-row" data-go="routes"><img src="assets/parkur.jpg" alt="L parkuru"/><span><strong>L parkuru: püf noktalar</strong><small>Direksiyon · 8 dk · Parkur anlatımı</small></span><span class="pc-row-meta">▶ İzle</span></div><div class="pc-list-row" data-go="exam"><img src="assets/sinav.jpg" alt="Sınav hazırlığı"/><span><strong>Günlük trafik denemesi</strong><small>Sınav hazırlığı · 10 soru</small></span><span class="pc-row-meta">Başla&nbsp; →</span></div></section>`;
}

function renderDesktop(screen) {
  const desktop = document.querySelector('#desktop-preview');
  if (!desktop) return;
  desktop.innerHTML = `<div class="pc-browser"><i></i><i></i><i></i><div class="pc-address">🔒 &nbsp; ogrenci.seritsurucu.com</div></div><div class="pc-app"><aside class="pc-sidebar"><div class="pc-brand"><span class="mini-mark"><i></i><i></i><i></i></span> ŞERİT</div><div class="pc-nav-label">ÖĞRENCİ PANELİ</div><button class="pc-nav ${screen === 'home' ? 'active' : ''}" data-go="home"><span>⌂</span> Genel Bakış</button><button class="pc-nav ${screen === 'lessons' ? 'active' : ''}" data-go="lessons"><span>▤</span> Video Dersler</button><button class="pc-nav ${screen === 'exam' ? 'active' : ''}" data-go="exam"><span>✓</span> Deneme Sınavı</button><button class="pc-nav ${screen === 'routes' ? 'active' : ''}" data-go="routes"><span>⌖</span> Direksiyon Parkurları</button><div class="pc-help"><strong>Yardım mı lazım?</strong>Eğitmenine uygulamadan ulaşabilirsin.<br/><button data-play="Eğitmenine mesaj gönder">Eğitmene yaz&nbsp; ↗</button></div></aside><div class="pc-main"><header class="pc-topbar"><span class="pc-crumb">Öğrenci paneli&nbsp; / &nbsp;${{home:'Genel bakış',lessons:'Video dersler',exam:'Deneme sınavı',routes:'Parkurlar'}[screen]}</span><span class="pc-user"><b>E</b> Ece Yılmaz&nbsp;⌄</span></header><div class="pc-body">${desktopContent(screen)}</div></div></div>`;
}

function navigate(screen) {
  if (!screens.includes(screen)) return;
  current = screen;
  answered = false;
  app.innerHTML = renderers[screen]();
  tabs.forEach((tab) => {
    const active = tab.dataset.tab === screen;
    tab.classList.toggle('active', active);
    if (active) tab.setAttribute('aria-current', 'page'); else tab.removeAttribute('aria-current');
  });
  app.scrollTop = 0;
  renderDesktop(screen);
}

let toastTimer;
function toast(message) {
  document.querySelector('.toast')?.remove();
  const el = document.createElement('div');
  el.className = 'toast'; el.textContent = message;
  document.querySelector('.phone-screen').append(el);
  requestAnimationFrame(() => el.classList.add('show'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 250); }, 1900);
}

document.addEventListener('click', (event) => {
  const tab = event.target.closest('[data-tab]');
  if (tab) return navigate(tab.dataset.tab);
  const go = event.target.closest('[data-go]');
  if (go) { event.preventDefault(); return navigate(go.dataset.go); }
  const answer = event.target.closest('[data-answer]');
  if (answer && !answered) {
    answered = true;
    const correct = answer.dataset.answer === 'true';
    document.querySelectorAll('[data-answer]').forEach((button) => {
      if (button.dataset.answer === 'true') button.classList.add('correct');
      else if (button === answer) button.classList.add('wrong');
      button.disabled = true;
    });
    const message = document.querySelector('#answer-message');
    message.textContent = correct ? 'Doğru! Kontrolsüz kavşakta sağdan gelen araca yol verilir.' : 'Tekrar gözden geçir: kontrolsüz kavşakta sağdan gelen araç önce geçer.';
    message.classList.add(correct ? 'good' : 'bad');
    return;
  }
  const filter = event.target.closest('[data-filter]');
  if (filter) {
    document.querySelectorAll('[data-filter]').forEach((chip) => chip.classList.toggle('selected', chip === filter));
    toast(filter.dataset.filter === 'Tümü' ? 'Tüm video dersler gösteriliyor' : `${filter.dataset.filter} dersleri seçildi`);
    return;
  }
  const playable = event.target.closest('[data-play]');
  if (playable) toast(`▶  ${playable.dataset.play}`);
});

document.querySelector('[data-go="home"]')?.addEventListener('click', (event) => { event.preventDefault(); navigate('home'); });
function updateClock(){const now=new Date();document.querySelector('#clock').textContent=now.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});}
updateClock();setInterval(updateClock,30000);
navigate('home');
