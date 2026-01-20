
let transactions = [];


const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeSelect = document.getElementById("type");

const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const balanceEl = document.getElementById("balance");

const listEl = document.getElementById("transaction-list");
const errorEl = document.getElementById("error");


window.addEventListener("DOMContentLoaded", loadFromLocalStorage);


form.addEventListener("submit", function (e) {
  e.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  const type = typeSelect.value;

  
  if (description === "" || amount <= 0 || type === "") {
    errorEl.textContent = "Please enter valid details";
    return;
  }

  errorEl.textContent = "";

  const transaction = {
    id: Date.now(),
    description: description,
    amount: amount,
    type: type,
  };

  transactions.push(transaction);

  saveToLocalStorage();
  renderTransactions();
  updateBalance();

  form.reset();
});


function renderTransactions() {
  listEl.innerHTML = "";

  if (transactions.length === 0) {
    listEl.innerHTML = "<li>No transactions found</li>";
    return;
  }

  transactions.forEach(function (txn) {
    const li = document.createElement("li");
    li.classList.add("transaction", txn.type);

    li.innerHTML = `
      <span>${txn.description} - ₹${txn.amount}</span>
      <button class="delete-btn" data-id="${txn.id}">✕</button>
    `;

    listEl.appendChild(li);
  });
}


listEl.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete-btn")) {
    const id = Number(e.target.getAttribute("data-id"));

    transactions = transactions.filter(function (txn) {
      return txn.id !== id;
    });

    saveToLocalStorage();
    renderTransactions();
    updateBalance();
  }
});


function updateBalance() {
  let income = 0;
  let expense = 0;

  transactions.forEach(function (txn) {
    if (txn.type === "income") {
      income += txn.amount;
    } else {
      expense += txn.amount;
    }
  });

  incomeEl.textContent = income;
  expenseEl.textContent = expense;
  balanceEl.textContent = income - expense;
}


function saveToLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function loadFromLocalStorage() {
  const data = localStorage.getItem("transactions");

  if (data) {
    transactions = JSON.parse(data);
    renderTransactions();
    updateBalance();
  }
}
