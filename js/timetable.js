/* ===============================
   timetable.js
   今日の時間割・次の授業
   =============================== */

/* ---------- 曜日対応 ---------- */
const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

/* ---------- 今日の時間割 ---------- */
function renderTodayTimetable() {
  const timetableEl = document.querySelector(".timetable");
  const nextClassNameEl = document.querySelector(".next-class-name");
  const nextClassTimeEl = document.querySelector(".next-class-time");

  if (!timetableEl) return;

  timetableEl.innerHTML = "";

  const student = StorageAPI.loadStudentData();
  const admin = StorageAPI.loadAdminData();

  const className = student.className;
  const today = new Date();
  const dayIndex = today.getDay();

  /* 土日 */
  if (dayIndex === 0 || dayIndex === 6) {
    timetableEl.innerHTML =
      `<div class="empty">本日は授業がありません</div>`;

    if (nextClassNameEl) {
      nextClassNameEl.textContent = "授業なし";
      nextClassTimeEl.textContent = "";
    }
    return;
  }

  const subjects = admin.timetables[className];
  const startTimes = admin.classStartTimes;

  if (!subjects || !startTimes) return;

  let nextClass = null;

  subjects.forEach((subject, i) => {
    const item = document.createElement("div");
    item.className = "timetable-item";

    const period = document.createElement("div");
    period.className = "timetable-period";
    period.textContent = `${i + 1}限`;

    const name = document.createElement("div");
    name.className = "timetable-subject";
    name.textContent = subject || "—";

    item.appendChild(period);
    item.appendChild(name);
    timetableEl.appendChild(item);

    /* 次の授業判定 */
    const [h, m] = startTimes[i].split(":").map(Number);
    const classTime = new Date();
    classTime.setHours(h, m, 0, 0);

    if (!nextClass && classTime > today && subject) {
      nextClass = {
        subject,
        time: startTimes[i]
      };
    }
  });

  /* 次の授業表示 */
  if (nextClassNameEl) {
    if (nextClass) {
      nextClassNameEl.textContent = nextClass.subject;
      nextClassTimeEl.textContent = `${nextClass.time} 開始`;
    } else {
      nextClassNameEl.textContent = "本日の授業は終了しました";
      nextClassTimeEl.textContent = "";
    }
  }
}

/* ---------- 公開 ---------- */
window.TimetableAPI = {
  renderTodayTimetable
};
