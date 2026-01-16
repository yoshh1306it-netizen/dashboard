/* ===============================
   time.js
   現在時刻・日付・テストカウントダウン
   =============================== */

/* ---------- 現在時刻 ---------- */
function startClock() {
  const timeEl = document.querySelector(".clock-time");
  const dateEl = document.querySelector(".clock-date");

  if (!timeEl || !dateEl) return;

  function update() {
    const now = new Date();

    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");

    timeEl.textContent = `${hh}:${mm}:${ss}`;

    const dateStr = now.toLocaleDateString("ja-JP", {
      year: "numeric",
      month: "long",
      day: "numeric",
      weekday: "short"
    });

    dateEl.textContent = dateStr;
  }

  update();
  setInterval(update, 1000);
}

/* ---------- 次のテスト取得 ---------- */
function getNextTest() {
  const admin = StorageAPI.loadAdminData();
  if (!admin.tests || admin.tests.length === 0) return null;

  const now = new Date();

  const futureTests = admin.tests
    .map(t => ({
      ...t,
      dateObj: new Date(t.date)
    }))
    .filter(t => t.dateObj > now)
    .sort((a, b) => a.dateObj - b.dateObj);

  return futureTests.length > 0 ? futureTests[0] : null;
}

/* ---------- カウントダウン ---------- */
function startTestCountdown() {
  const titleEl = document.querySelector(".test-title");
  const daysEl = document.querySelector("#cd-days");
  const hoursEl = document.querySelector("#cd-hours");
  const minutesEl = document.querySelector("#cd-minutes");
  const secondsEl = document.querySelector("#cd-seconds");

  if (!titleEl) return;

  function update() {
    const test = getNextTest();

    if (!test) {
      titleEl.textContent = "定期テストは設定されていません";
      if (daysEl) daysEl.textContent = "--";
      if (hoursEl) hoursEl.textContent = "--";
      if (minutesEl) minutesEl.textContent = "--";
      if (secondsEl) secondsEl.textContent = "--";
      return;
    }

    titleEl.textContent = test.title;

    const now = new Date();
    const diff = test.dateObj - now;

    if (diff <= 0) {
      titleEl.textContent = "本日テストです";
      daysEl.textContent = "0";
      hoursEl.textContent = "0";
      minutesEl.textContent = "0";
      secondsEl.textContent = "0";
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);

    const days = Math.floor(totalSeconds / (60 * 60 * 24));
    const hours = Math.floor((totalSeconds / (60 * 60)) % 24);
    const minutes = Math.floor((totalSeconds / 60) % 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = days;
    hoursEl.textContent = hours;
    minutesEl.textContent = minutes;
    secondsEl.textContent = seconds;
  }

  update();
  setInterval(update, 1000);
}

/* ---------- 公開 ---------- */
window.TimeAPI = {
  startClock,
  startTestCountdown
};
