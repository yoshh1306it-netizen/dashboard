/* ===============================
   todo.js
   ToDoリスト・進捗管理
   =============================== */

function renderTodoList() {
  const listEl = document.querySelector(".todo-list");
  if (!listEl) return;

  listEl.innerHTML = "";

  const student = StorageAPI.loadStudentData();
  const todos = student.todos || [];

  if (todos.length === 0) {
    listEl.innerHTML = `<div class="empty">ToDoはありません</div>`;
    return;
  }

  todos.forEach(todo => {
    const item = document.createElement("div");
    item.className = "todo-item";

    /* ヘッダー */
    const header = document.createElement("div");
    header.className = "todo-header";

    const title = document.createElement("div");
    title.className = "todo-title";
    title.textContent = todo.title;

    const progressText = document.createElement("div");
    progressText.className = "todo-progress-text";
    progressText.textContent = `${todo.progress}%`;

    header.appendChild(title);
    header.appendChild(progressText);

    /* 進捗バー */
    const progress = document.createElement("div");
    progress.className = "progress";

    const bar = document.createElement("div");
    bar.className = "progress-bar";
    bar.style.width = `${todo.progress}%`;

    progress.appendChild(bar);

    /* 操作 */
    const actions = document.createElement("div");
    actions.className = "button-group";

    const plus = document.createElement("button");
    plus.className = "button-small";
    plus.textContent = "+10%";
    plus.onclick = () => {
      StorageAPI.updateTodoProgress(
        todo.id,
        Math.min(todo.progress + 10, 100)
      );
      renderTodoList();
    };

    const minus = document.createElement("button");
    minus.className = "button-small";
    minus.textContent = "-10%";
    minus.onclick = () => {
      StorageAPI.updateTodoProgress(
        todo.id,
        Math.max(todo.progress - 10, 0)
      );
      renderTodoList();
    };

    const remove = document.createElement("button");
    remove.className = "button-small";
    remove.textContent = "削除";
    remove.onclick = () => {
      StorageAPI.removeTodo(todo.id);
      renderTodoList();
    };

    actions.appendChild(minus);
    actions.appendChild(plus);
    actions.appendChild(remove);

    item.appendChild(header);
    item.appendChild(progress);
    item.appendChild(actions);

    listEl.appendChild(item);
  });
}

/* ---------- 追加 ---------- */
function setupTodoInput() {
  const input = document.querySelector("#todo-input");
  const btn = document.querySelector("#todo-add");

  if (!input || !btn) return;

  btn.onclick = () => {
    if (!input.value.trim()) return;
    StorageAPI.addTodo(input.value.trim());
    input.value = "";
    renderTodoList();
  };
}

/* ---------- 公開 ---------- */
window.TodoAPI = {
  renderTodoList,
  setupTodoInput
};
