const surahs = [
  ["الفاتحة","Al-Fatihah",7],["البقرة","Al-Baqarah",286],["آل عمران","Ali 'Imran",200],
  ["النساء","An-Nisa",176],["المائدة","Al-Ma'idah",120],["الأنعام","Al-An'am",165],
  ["الأعراف","Al-A'raf",206],["الأنفال","Al-Anfal",75],["التوبة","At-Tawbah",129],
  ["يونس","Yunus",109],["هود","Hud",123],["يوسف","Yusuf",111],["الرعد","Ar-Ra'd",43],
  ["إبراهيم","Ibrahim",52],["الحجر","Al-Hijr",99],["النحل","An-Nahl",128],
  ["الإسراء","Al-Isra",111],["الكهف","Al-Kahf",110],["مريم","Maryam",98],
  ["طه","Taha",135],["الأنبياء","Al-Anbya",112],["الحج","Al-Hajj",78],
  ["المؤمنون","Al-Mu'minun",118],["النور","An-Nur",64],["الفرقان","Al-Furqan",77]
];

const dhikrData = {
  morning: [
    {text:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ", count:1},
    {text:"اللّهُـمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ", count:1},
    {text:"اللّهُ لا إِلَـهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ لا تَأْخُذُهُ سِنَةٌ وَلا نَوْمٌ", count:1},
    {text:"سُبْحَانَ اللهِ وَبِحَمْدِهِ", count:100}
  ],
  evening: [
    {text:"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ", count:1},
    {text:"اللّهُـمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ", count:1},
    {text:"رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا", count:3},
    {text:"سُبْحَانَ اللهِ وَبِحَمْدِهِ", count:100}
  ],
  prayer: [
    {text:"أَسْتَغْفِرُ اللَّهَ", count:3},
    {text:"اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ", count:1},
    {text:"سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَاللَّهُ أَكْبَرُ", count:33}
  ]
};

const $ = (selector, scope=document) => scope.querySelector(selector);
const $$ = (selector, scope=document) => [...scope.querySelectorAll(selector)];

function setView(name) {
  $$(".view").forAll?.();
  $$(".view").forEach(v => v.classList.remove("active"));
  $$(".nav-item").forEach(v => v.classList.remove("active"));
  $(`#view-${name}`)?.classList.add("active");
  $(`.nav-item[data-view="${name}"]`)?.classList.add("active");
  $(".sidebar")?.classList.remove("open");
  window.scrollTo({top:0, behavior:"smooth"});
}

function renderSurahs(query="") {
  const grid = $("#surahGrid");
  const filtered = surahs.filter((s, i) => `${i+1} ${s[0]} ${s[1]}`.includes(query));
  grid.innerHTML = filtered.map((s,i) => {
    const originalIndex = surahs.indexOf(s);
    return `<article class="surah-card"><span class="surah-number">${originalIndex+1}</span><div><strong>${s[0]}</strong><small>${s[1]}</small></div><span>${s[2]} آيات</span></article>`;
  }).join("") || `<p style="grid-column:1/-1;color:var(--muted)">لا توجد نتائج مطابقة</p>`;
}

function renderDhikr(category) {
  const list = $("#dhikrList");
  list.innerHTML = dhikrData[category].map((item,index) => `
    <article class="dhikr-card">
      <p>${item.text}</p>
      <div class="dhikr-footer"><span>التكرار</span><button class="count-btn" data-count="${item.count}" data-current="0">${item.count}</button></div>
    </article>`).join("");
}

function updateDates() {
  const now = new Date();
  $("#gregorianDate").textContent = new Intl.DateTimeFormat("ar-EG", {day:"numeric",month:"long",year:"numeric"}).format(now);
  try {
    $("#hijriDate").textContent = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {day:"numeric",month:"long",year:"numeric"}).format(now) + " هـ";
  } catch (_) {}
}

function setPrayerTimes(times) {
  const map = [["Fajr","fajrTime","الفجر"],["Sunrise","sunriseTime","الشروق"],["Dhuhr","dhuhrTime","الظهر"],["Asr","asrTime","العصر"],["Maghrib","maghribTime","المغرب"],["Isha","ishaTime","العشاء"]];
  map.forEach(([api, id]) => {
    const el = document.getElementById(id);
    if (el && times[api]) el.textContent = formatTime12(times[api]);
  });
  const detail = $("#prayerDetailList");
  detail.innerHTML = map.map(([api, , name]) => `<div class="detail-row"><span>${name}</span><b>${times[api] ? formatTime12(times[api]) : "--:--"}</b></div>`).join("");
}

function formatTime12(time) {
  const [h,m] = time.split(":").map(Number);
  const hour = h % 12 || 12;
  return `${String(hour).padStart(2,"0")}:${String(m).padStart(2,"0")} ${h >= 12 ? "م" : "ص"}`;
}

async function locatePrayerTimes() {
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(async pos => {
    try {
      const {latitude, longitude} = pos.coords;
      const res = await fetch(`https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=5`);
      const data = await res.json();
      if (data.code === 200) {
        setPrayerTimes(data.data.timings);
        $("#locationName").textContent = "موقعك الحالي";
      }
    } catch (_) {}
  });
}

$$(".nav-item").forEach(item => item.addEventListener("click", () => setView(item.dataset.view)));
$$("[data-view-target]").forEach(item => item.addEventListener("click", () => setView(item.dataset.viewTarget)));
$("#menuBtn").addEventListener("click", () => $(".sidebar").classList.toggle("open"));
$("#surahSearch").addEventListener("input", e => renderSurahs(e.target.value.trim()));
$("#categoryTabs").addEventListener("click", e => {
  const btn = e.target.closest("button[data-category]");
  if (!btn) return;
  $$("#categoryTabs button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderDhikr(btn.dataset.category);
});
$("#dhikrList").addEventListener("click", e => {
  const btn = e.target.closest(".count-btn");
  if (!btn) return;
  const total = Number(btn.dataset.count);
  let current = Number(btn.dataset.current);
  current = current >= total ? 0 : current + 1;
  btn.dataset.current = current;
  btn.textContent = current >= total ? "تم" : total - current;
  btn.classList.toggle("done", current >= total);
});
$("#themeToggle").addEventListener("click", () => document.body.classList.toggle("dark"));
$("#locationBtn").addEventListener("click", locatePrayerTimes);

const searchModal = $("#searchModal");
$("#searchBtn").addEventListener("click", () => { searchModal.classList.add("open"); searchModal.setAttribute("aria-hidden","false"); $("#globalSearch").focus(); });
$("#closeSearch").addEventListener("click", () => { searchModal.classList.remove("open"); searchModal.setAttribute("aria-hidden","true"); });
searchModal.addEventListener("click", e => { if (e.target === searchModal) $("#closeSearch").click(); });
$("#globalSearch").addEventListener("input", e => {
  const q = e.target.value.trim();
  const results = $("#searchResults");
  if (!q) { results.innerHTML = "<p>اكتب للبحث عن سورة أو ذكر</p>"; return; }
  const surahMatches = surahs.filter((s,i) => `${i+1} ${s[0]} ${s[1]}`.includes(q)).slice(0,6);
  results.innerHTML = surahMatches.length ? surahMatches.map(s => `<button class="search-result" data-open-surah="${s[0]}"><strong>${s[0]}</strong><span>${s[1]} · ${s[2]} آيات</span></button>`).join("") : "<p>لا توجد نتائج مطابقة</p>";
});
$("#searchResults").addEventListener("click", e => {
  const result = e.target.closest("[data-open-surah]");
  if (!result) return;
  $("#closeSearch").click();
  setView("quran");
  $("#surahSearch").value = result.dataset.openSurah;
  renderSurahs(result.dataset.openSurah);
});
$("#shareVerse").addEventListener("click", async () => {
  const text = "﴿ وَمَن يَتَوَكَّلْ عَلَى ٱللَّهِ فَهُوَ حَسْبُهُۥ ﴾ — سورة الطلاق: ٣";
  if (navigator.share) await navigator.share({text});
  else { await navigator.clipboard?.writeText(text); $("#shareVerse").lastChild.textContent = " تم النسخ"; }
});

renderSurahs();
renderDhikr("morning");
updateDates();
