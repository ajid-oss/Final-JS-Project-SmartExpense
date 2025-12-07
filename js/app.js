// app.js — Dashboard logic

// Utilities
function getExpenses() {
  const raw = localStorage.getItem("smartexpense_expenses") || "[]";
  try {
    return JSON.parse(raw);
  } catch (e) {
    console.error("invalid storage");
    return [];
  }
}
function saveExpenses(list) {
  localStorage.setItem("smartexpense_expenses", JSON.stringify(list));
}

function getBudget() {
  const v = localStorage.getItem("smartexpense_budget") || "0";
  return parseFloat(v) || 0;
}

function formatMoney(n) {
  return "$" + Number(n).toFixed(2);
}

function calculateTotals() {
  const arr = getExpenses();
  const total = arr.reduce((s, e) => s + (Number(e.amountUSD) || 0), 0);
  return { total };
}

// Render dashboard
function renderDashboard() {
  const totals = calculateTotals();
  document.getElementById("total-expenses").textContent = formatMoney(
    totals.total
  );
  const budget = getBudget();
  document.getElementById("budget-amount").textContent = formatMoney(budget);
  document.getElementById("remaining-amount").textContent = formatMoney(
    budget - totals.total
  );

  renderRecent();
  renderChart();
}

function renderRecent() {
  const ul = document.getElementById("recent-list");
  ul.innerHTML = "";
  const list = getExpenses()
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);
  if (list.length === 0) {
    ul.innerHTML = '<li class="empty">No transactions yet</li>';
    return;
  }
  list.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `<div>
      <strong>${item.title}</strong>
      <div class="muted">${item.category} • ${new Date(
      item.date
    ).toLocaleDateString()}</div>
      </div>
      <div>${formatMoney(item.amountUSD)}</div>`;
    ul.appendChild(li);
  });
}

// Simple chart rendering using canvas (bar per month)
function renderChart() {
  const canvas = document.getElementById("summaryChart");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const list = getExpenses();
  // group by month (current year)
  const months = Array.from({ length: 12 }, () => 0);
  const now = new Date();
  const year = now.getFullYear();
  list.forEach((e) => {
    const d = new Date(e.date);
    if (d.getFullYear() === year) {
      months[d.getMonth()] += Number(e.amountUSD) || 0;
    }
  });
  // clear
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const w = canvas.width;
  const h = canvas.height;
  const padding = 20;
  const chartW = w - padding * 2;
  const chartH = h - padding * 2;
  const max = Math.max(...months, 1);
  const barW = (chartW / months.length) * 0.7;
  months.forEach((m, i) => {
    const x =
      padding +
      i * (chartW / months.length) +
      (chartW / months.length - barW) / 2;
    const barH = (m / max) * chartH;
    const y = padding + (chartH - barH);
    ctx.fillStyle = "#00A859";
    ctx.fillRect(x, y, barW, barH);
  });
  // labels
  ctx.fillStyle = "#333";
  ctx.font = "10px Arial";
  const monthNames = [
    "J",
    "F",
    "M",
    "A",
    "M",
    "J",
    "J",
    "A",
    "S",
    "O",
    "N",
    "D",
  ];
  months.forEach((m, i) => {
    const x =
      padding + i * (chartW / months.length) + chartW / months.length / 2;
    ctx.fillText(monthNames[i], x - 4, h - 4);
  });
}

// initialize
window.addEventListener("DOMContentLoaded", () => {
  renderDashboard();
});
