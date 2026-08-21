"use strict";

const STORAGE_KEY = "expenseTrackerTransactions";
let transactions = loadTransactions();
let activeFilter = "all";

const form = document.getElementById("transactionForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const transactionList = document.getElementById("transactionList");
const emptyState = document.getElementById("emptyState");
const clearAllButton = document.getElementById("clearAllButton");
const modal = document.getElementById("confirmModal");

const money = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  minimumFractionDigits: 2
});

document.getElementById("currentDate").textContent = new Intl.DateTimeFormat("en-GB", {
  weekday: "short", day: "numeric", month: "short", year: "numeric"
}).format(new Date());

function loadTransactions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveTransactions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function escapeHTML(text) {
  const element = document.createElement("div");
  element.textContent = text;
  return element.innerHTML;
}

function render() {
  const income = transactions.filter(item => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);
  const expenses = transactions.filter(item => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);
  const balance = income - expenses;

  document.getElementById("totalIncome").textContent = money.format(income);
  document.getElementById("totalExpenses").textContent = money.format(expenses);
  document.getElementById("balance").textContent = money.format(balance);
  document.getElementById("balanceStatus").textContent = transactions.length
    ? (balance >= 0 ? "Your finances are on track" : "Expenses exceed your income")
    : "No transactions yet";

  const visibleTransactions = activeFilter === "all"
    ? transactions
    : transactions.filter(item => item.type === activeFilter);

  transactionList.innerHTML = visibleTransactions.map(item => {
    const sign = item.type === "income" ? "+" : "−";
    const date = new Intl.DateTimeFormat("en-GB", {
      day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
    }).format(new Date(item.createdAt));

    return `<li class="transaction-item ${item.type}">
      <span class="transaction-icon" aria-hidden="true">${sign}</span>
      <span class="transaction-details">
        <strong>${escapeHTML(item.description)}</strong>
        <small>${date} • ${item.type === "income" ? "Income" : "Expense"}</small>
      </span>
      <span class="transaction-amount">${sign}${money.format(item.amount)}</span>
      <button class="delete-button" type="button" data-delete-id="${item.id}"
              aria-label="Delete ${escapeHTML(item.description)}" title="Delete transaction">×</button>
    </li>`;
  }).join("");

  emptyState.hidden = visibleTransactions.length > 0;
  clearAllButton.disabled = transactions.length === 0;
}

function validateForm() {
  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  let valid = true;

  document.getElementById("descriptionError").textContent = "";
  document.getElementById("amountError").textContent = "";
  descriptionInput.classList.remove("invalid");
  amountInput.classList.remove("invalid");

  if (!description) {
    document.getElementById("descriptionError").textContent = "Please enter a description.";
    descriptionInput.classList.add("invalid");
    valid = false;
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    document.getElementById("amountError").textContent = "Please enter an amount greater than zero.";
    amountInput.classList.add("invalid");
    valid = false;
  }
  return valid;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!validateForm()) return;

  const type = new FormData(form).get("type");
  transactions.unshift({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type,
    description: descriptionInput.value.trim(),
    amount: Number(amountInput.value),
    createdAt: new Date().toISOString()
  });

  saveTransactions();
  render();
  form.reset();
  form.querySelector('input[value="income"]').checked = true;
  descriptionInput.focus();
  showToast("Transaction added successfully");
});

transactionList.addEventListener("click", event => {
  const button = event.target.closest("[data-delete-id]");
  if (!button) return;
  transactions = transactions.filter(item => item.id !== button.dataset.deleteId);
  saveTransactions();
  render();
  showToast("Transaction deleted");
});

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    render();
  });
});

clearAllButton.addEventListener("click", () => { modal.hidden = false; });
document.getElementById("cancelClear").addEventListener("click", () => { modal.hidden = true; });
document.getElementById("confirmClear").addEventListener("click", () => {
  transactions = [];
  saveTransactions();
  render();
  modal.hidden = true;
  showToast("All transactions cleared");
});
modal.addEventListener("click", event => { if (event.target === modal) modal.hidden = true; });
document.addEventListener("keydown", event => { if (event.key === "Escape") modal.hidden = true; });

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

render();
