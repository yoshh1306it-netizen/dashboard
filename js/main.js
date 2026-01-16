/* ===============================
   main.js
   生徒ダッシュボード初期化
   =============================== */

document.addEventListener("DOMContentLoaded", () => {
  /* -------- 初期データ確認 -------- */
  StorageAPI.ensureInitialized();

  /* -------- 現在時刻 -------- */
  TimeAPI.startClock("#current-time");

  /* -------- 生徒設定読み込み -------- */
  const student = StorageAPI.loadStudentData();

  /* -------- クラス表示 -------- */
  const classLabel = document.querySelector("#student-class");
  if (classLabel) {
    classLabel.textContent = student.className;
  }

  /* -------- 今日の時間割 -------- */
  TimetableAPI.renderTodayTimetable({
    container: ".today-timetable",
    className: student.className
  });

  /* -------- 次の授業 -------- */
  TimetableAPI.renderNextClass({
    container: "#next-class",
    className: student.className
  });

  /* -------- 定期テストカウントダウン -------- */
  TimeAPI.renderTestCountdown({
    container: "#test-countdown"
  });

  /* -------- ToDo -------- */
  TodoAPI.init({
    list: ".todo-list",
    input: "#todo-input",
    addButton: "#todo-add",
    progress: "#todo-progress"
  });

  /* -------- 個人カレンダー -------- */
  CalendarAPI.renderNearestEvent({
    container: "#personal-event"
  });

  /* -------- 設定画面リンク -------- */
  const settingsBtn = document.querySelector("#open-settings");
  if (settingsBtn) {
    settingsBtn.onclick = () => {
      window.location.href = "settings.html";
    };
  }

  /* -------- 管理者画面リンク -------- */
  const adminBtn = document.querySelector("#open-admin");
  if (adminBtn) {
    adminBtn.onclick = () => {
      window.location.href = "admin.html";
    };
  }
});
