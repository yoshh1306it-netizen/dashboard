/* ===============================
   calendar.js
   個人予定（生徒用）
   =============================== */

/* ---------- 予定表示 ---------- */
function renderPersonalEvent() {
  const container = document.querySelector(".personal-event");
  if (!container) return;

  container.innerHTML = "";

  const student = StorageAPI.loadStudentData();
  const events = student.personalEvents || [];

  if (events.length === 0) {
    container.innerHTML =
      `<div class="empty">予定はありません</div>`;
    return;
  }

  const now = new Date();

  const futureEvents = events
    .map(e => ({
      ...e,
      dateObj: new Date(e.date)
    }))
    .filter(e => e.dateObj >= now)
    .sort((a, b) => a.dateObj - b.dateObj);

  if (futureEvents.length === 0) {
    container.innerHTML =
      `<div class="empty">今後の予定はありません</div>`;
    return;
  }

  const next = futureEvents[0];

  const item = document.createElement("div");
  item.className = "schedule-item";

  const title = document.createElement("div");
  title.className = "schedule-title";
  title.textContent = next.title;

  const time = document.createElement("div");
  time.className = "schedule-time";
  time.textContent = next.dateObj.toLocaleString("ja-JP", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

  item.appendChild(title);
  item.appendChild(time);
  container.appendChild(item);
}

/* ---------- 予定追加 ---------- */
function setupPersonalEventInput() {
  const titleInput = document.querySelector("#event-title");
  const dateInput = document.querySelector("#event-date");
  const addBtn = document.querySelector("#event-add");

  if (!titleInput || !dateInput || !addBtn) return;

  addBtn.onclick = () => {
    const title = titleInput.value.trim();
    const date = dateInput.value;

    if (!title || !date) return;

    const student = StorageAPI.loadStudentData();

    student.personalEvents.push({
      id: Date.now(),
      title,
      date
    });

    StorageAPI.saveStudentData(student);

    titleInput.value = "";
    dateInput.value = "";

    renderPersonalEvent();
  };
}

/* ---------- 公開 ---------- */
window.CalendarAPI = {
  renderPersonalEvent,
  setupPersonalEventInput
};
