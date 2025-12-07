// reports.js — Reports & filtering

function getExpenses() {
  const raw = localStorage.getItem("smartexpense_expenses") || "[]";
  try {
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}
function saveExpenses(list) {
  localStorage.setItem("smartexpense_expenses", JSON.stringify(list));
}

function renderList(filtered) {
  const ul = document.getElementById("transactions-list");
  ul.innerHTML = "";
  if (filtered.length === 0) {
    ul.innerHTML = '<li class="empty">No transactions found</li>';
    return;
  }
  filtered.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `<div>
      <strong>${item.title}</strong>
      <div class="muted">${item.category} • ${new Date(
      item.date
    ).toLocaleDateString()}</div>
      </div>
      <div>
        ${"$" + Number(item.amountUSD).toFixed(2)}
        <button data-id="${
          item.id
        }" class="btn-del" style="margin-left:8px">Delete</button>
      </div>`;
    ul.appendChild(li);
  });
  // attach delete handlers
  document.querySelectorAll(".btn-del").forEach((btn) => {
    btn.addEventListener("click", (ev) => {
      const id = ev.target.dataset.id;
      if (!confirm("Delete this transaction?")) return;
      const arr = getExpenses().filter((x) => x.id !== id);
      saveExpenses(arr);
      renderList(arr);
    });
  });
}

function applyFilters() {
  const from = document.getElementById("from-date").value;
  const to = document.getElementById("to-date").value;
  const category = document.getElementById("filter-category").value;
  let list = getExpenses();
  if (category && category !== "all")
    list = list.filter((x) => x.category === category);
  if (from) list = list.filter((x) => new Date(x.date) >= new Date(from));
  if (to) list = list.filter((x) => new Date(x.date) <= new Date(to));
  renderList(list.sort((a, b) => new Date(b.date) - new Date(a.date)));
}

window.addEventListener("DOMContentLoaded", () => {
  renderList(getExpenses().sort((a, b) => new Date(b.date) - new Date(a.date)));
  document.getElementById("filter-btn").addEventListener("click", applyFilters);
  document.getElementById("clear-btn").addEventListener("click", () => {
    document.getElementById("from-date").value = "";
    document.getElementById("to-date").value = "";
    document.getElementById("filter-category").value = "all";
    renderList(
      getExpenses().sort((a, b) => new Date(b.date) - new Date(a.date))
    );
  });
});
