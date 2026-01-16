/* ===============================
   admin.js
   管理者画面ロジック
   =============================== */

const ADMIN_PIN = "1234";

/* ---------- 認証 ---------- */
function checkAdminPin() {
  const input = document.querySelector("#admin-pin");
  const area = document.querySelector("#admin-area");

  if (!input || !area) return;

  document.querySelector("#admin-login").onclick = () => {
    if (input.value === ADMIN_PIN) {
      area.classList.remove("hidden");
      input.value = "";
      renderAdminSettings();
    } else {
      alert("暗証番号が違います");
    }
  };
}

/* ---------- 管理者設定表示 ---------- */
function renderAdminSettings() {
  const admin = StorageAPI.loadAdminData();

  /* 授業開始時刻 */
  admin.classStartTimes.forEach((time, i) => {
    const el = document.querySelector(`#start-${i}`);
    if (el) el.value = time;
  });

  /* クラス切替 */
  setupClassTabs();
  renderTimetableAdmin();
  renderTests();
}

/* ---------- クラスタブ ---------- */
let currentClass = "21HR";

function setupClassTabs() {
  document.querySelectorAll(".class-tab").forEach(tab => {
    tab.onclick = () => {
      document.querySelectorAll(".class-tab")
        .forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentClass = tab.dataset.class;
      renderTimetableAdmin();
    };
  });

  document.querySelector(`.class-tab[data-class="${currentClass}"]`)
    ?.classList.add("active");
}

/* ---------- 時間割 ---------- */
function renderTimetableAdmin() {
  const container = document.querySelector(".timetable-admin");
  if (!container) return;

  container.innerHTML = "";

  const admin = StorageAPI.loadAdminData();
  const subjects = admin.timetables[currentClass];

  subjects.forEach((subj, i) => {
    const box = document.createElement("div");
    box.className = "timetable-admin-item";

    const label = document.createElement("span");
    label.textContent = `${i + 1}限`;

    const input = document.createElement("input");
    input.value = subj;
    input.onchange = () => {
      admin.timetables[currentClass][i] = input.value;
      StorageAPI.saveAdminData(admin);
    };

    box.appendChild(label);
    box.appendChild(input);
    container.appendChild(box);
  });
}

/* ---------- 授業開始時刻 ---------- */
function setupStartTimesSave() {
  const btn = document.querySelector("#save-start-times");
  if (!btn) return;

  btn.onclick = () => {
    const admin = StorageAPI.loadAdminData();
    admin.classStartTimes = admin.classStartTimes.map((_, i) => {
      const el = document.querySelector(`#start-${i}`);
      return el ? el.value : "";
    });
    StorageAPI.saveAdminData(admin);
    alert("授業開始時刻を保存しました");
  };
}

/* ---------- 定期テスト ---------- */
function renderTests() {
  const list = document.querySelector(".test-list");
  if (!list) return;

  list.innerHTML = "";
  const admin = StorageAPI.loadAdminData();

  if (admin.tests.length === 0) {
    list.innerHTML = `<div class="empty">テストはありません</div>`;
    return;
  }

  admin.tests.forEach(test => {
    const item = document.createElement("div");
    item.className = "test-item";

    const span = document.createElement("span");
    span.textContent = `${test.title}（${test.date}）`;

    const del = document.createElement("button");
    del.textContent = "削除";
    del.onclick = () => {
      admin.tests = admin.tests.filter(t => t.id !== test.id);
      StorageAPI.saveAdminData(admin);
      renderTests();
    };

    item.appendChild(span);
    item.appendChild(del);
    list.appendChild(item);
  });
}

/* ---------- テスト追加 ---------- */
function setupTestAdd() {
  const title = document.querySelector("#test-title");
  const date = document.querySelector("#test-date");
  const btn = document.querySelector("#test-add");

  if (!title || !date || !btn) return;

  btn.onclick = () => {
    if (!title.value || !date.value) return;
    StorageAPI.addTest(title.value, date.value);
    title.value = "";
    date.value = "";
    renderTests();
  };
}

/* ---------- 公開 ---------- */
window.AdminAPI = {
  checkAdminPin,
  setupStartTimesSave,
  setupTestAdd
};
