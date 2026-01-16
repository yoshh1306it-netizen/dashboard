/* ===============================
   settings.js
   生徒設定（クラス・iCal）
   =============================== */

/* ---------- 初期表示 ---------- */
function loadSettings() {
  const student = StorageAPI.loadStudentData();

  /* クラス選択 */
  document.querySelectorAll(".class-option").forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.dataset.class === student.className
    );
  });

  /* iCal */
  const icalInput = document.querySelector("#ical-url");
  if (icalInput) {
    icalInput.value = student.icalUrl || "";
  }
}

/* ---------- クラス選択 ---------- */
function setupClassSelection() {
  document.querySelectorAll(".class-option").forEach(btn => {
    btn.onclick = () => {
      const student = StorageAPI.loadStudentData();
      student.className = btn.dataset.class;
      StorageAPI.saveStudentData(student);

      document.querySelectorAll(".class-option")
        .forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    };
  });
}

/* ---------- iCal 保存 ---------- */
function setupIcalSave() {
  const saveBtn = document.querySelector("#save-settings");
  const icalInput = document.querySelector("#ical-url");

  if (!saveBtn || !icalInput) return;

  saveBtn.onclick = () => {
    const student = StorageAPI.loadStudentData();
    student.icalUrl = icalInput.value.trim();
    StorageAPI.saveStudentData(student);

    alert("設定を保存しました");
  };
}

/* ---------- 公開 ---------- */
window.SettingsAPI = {
  loadSettings,
  setupClassSelection,
  setupIcalSave
};
