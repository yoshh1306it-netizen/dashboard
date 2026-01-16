/* ===============================
   storage.js
   localStorage 管理（管理者 / 生徒 分離）
   =============================== */

/* ---------- Storage Keys ---------- */
const STORAGE_KEYS = {
  ADMIN: "school_admin_data_v1",
  STUDENT: "school_student_data_v1"
};

/* ---------- 初期データ ---------- */
const DEFAULT_ADMIN_DATA = {
  classStartTimes: [
    "09:00", "09:50", "10:40", "11:30",
    "13:00", "13:50", "14:40"
  ],
  timetables: {
    "21HR": Array(7).fill(""),
    "22HR": Array(7).fill(""),
    "23HR": Array(7).fill(""),
    "24HR": Array(7).fill(""),
    "25HR": Array(7).fill(""),
    "26HR": Array(7).fill(""),
    "27HR": Array(7).fill(""),
    "28HR": Array(7).fill("")
  },
  tests: []
};

const DEFAULT_STUDENT_DATA = {
  className: "21HR",
  icalUrl: "",
  todos: [],
  personalEvents: []
};

/* ---------- 管理者データ ---------- */
function loadAdminData() {
  const raw = localStorage.getItem(STORAGE_KEYS.ADMIN);
  if (!raw) {
    saveAdminData(DEFAULT_ADMIN_DATA);
    return structuredClone(DEFAULT_ADMIN_DATA);
  }
  return JSON.parse(raw);
}

function saveAdminData(data) {
  localStorage.setItem(
    STORAGE_KEYS.ADMIN,
    JSON.stringify(data)
  );
}

/* ---------- 生徒データ ---------- */
function loadStudentData() {
  const raw = localStorage.getItem(STORAGE_KEYS.STUDENT);
  if (!raw) {
    saveStudentData(DEFAULT_STUDENT_DATA);
    return structuredClone(DEFAULT_STUDENT_DATA);
  }
  return JSON.parse(raw);
}

function saveStudentData(data) {
  localStorage.setItem(
    STORAGE_KEYS.STUDENT,
    JSON.stringify(data)
  );
}

/* ---------- ユーティリティ ---------- */
function resetStudentData() {
  saveStudentData(DEFAULT_STUDENT_DATA);
}

function resetAdminData() {
  saveAdminData(DEFAULT_ADMIN_DATA);
}

/* ---------- ToDo 操作 ---------- */
function addTodo(title) {
  const data = loadStudentData();
  data.todos.push({
    id: Date.now(),
    title,
    progress: 0
  });
  saveStudentData(data);
}

function updateTodoProgress(id, progress) {
  const data = loadStudentData();
  const todo = data.todos.find(t => t.id === id);
  if (todo) {
    todo.progress = progress;
    saveStudentData(data);
  }
}

function removeTodo(id) {
  const data = loadStudentData();
  data.todos = data.todos.filter(t => t.id !== id);
  saveStudentData(data);
}

/* ---------- テスト日程 ---------- */
function addTest(title, date) {
  const admin = loadAdminData();
  admin.tests.push({
    id: Date.now(),
    title,
    date
  });
  saveAdminData(admin);
}

/* ---------- 公開 ---------- */
window.StorageAPI = {
  loadAdminData,
  saveAdminData,
  loadStudentData,
  saveStudentData,
  resetStudentData,
  resetAdminData,
  addTodo,
  updateTodoProgress,
  removeTodo,
  addTest
};
