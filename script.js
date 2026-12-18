let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const form = document.getElementById("transactionForm");

const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");

const transactionList = document.getElementById("transactionList");
const errorMessage = document.getElementById("errorMessage");

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateSummary() {

    const totalIncome = transactions
        .filter(t => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
        .filter(t => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);

    const balance = totalIncome - totalExpense;

    document.getElementById("totalIncome").textContent =
        "₹" + totalIncome.toFixed(2);

    document.getElementById("totalExpense").textContent =
        "₹" + totalExpense.toFixed(2);

    document.getElementById("balance").textContent =
        "₹" + balance.toFixed(2);
}

function displayTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            '<p class="empty">No transactions yet. Add your first transaction!</p>';
        return;
    }

    transactions.forEach(transaction => {

        const div = document.createElement("div");

        div.className = `transaction ${transaction.type}`;

        const details = document.createElement("div");
        const title = document.createElement("h3");
        const info = document.createElement("p");

        title.textContent = transaction.description;

        info.textContent =
            `${transaction.category} | ${transaction.date}`;

        details.append(title, info);

        const price = document.createElement("strong");

        price.textContent =
            `${transaction.type === "income" ? "+" : "-"}₹${transaction.amount.toFixed(2)}`;
const editButton = document.createElement("button");

editButton.textContent = "Edit";

editButton.style.background = "#3498db";

editButton.addEventListener("click", () => {
    editTransaction(transaction.id);
});
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteTransaction(transaction.id);
        });

        div.append(details, price, deleteButton);

        transactionList.appendChild(div);
    });
}

function addTransaction(event) {

    event.preventDefault();

    const enteredDescription = description.value.trim();
    const enteredAmount = Number(amount.value);
    const enteredType = type.value;
    const enteredCategory = category.value;
    const enteredDate = date.value;

    if (
        !enteredDescription ||
        !enteredType ||
        !enteredCategory ||
        !enteredDate ||
        !Number.isFinite(enteredAmount) ||
        enteredAmount <= 0
    ) {
        errorMessage.textContent =
            "Please enter valid details. Amount must be greater than zero.";
        return;
    }

    const transaction = {
        id: Date.now(),
        description: enteredDescription,
        amount: enteredAmount,
        type: enteredType,
        category: enteredCategory,
        date: enteredDate
    };

    transactions.push(transaction);

    saveTransactions();

    displayTransactions();

    updateSummary();

    form.reset();

    errorMessage.textContent = "";
}

function deleteTransaction(id) {

    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    saveTransactions();

    displayTransactions();

    updateSummary();
}
function editTransaction(id) {

    const transaction = transactions.find(t => t.id === id);

    if (!transaction) return;

    const newDescription = prompt("Enter new description:", transaction.description);
    if (newDescription === null) return;

    const newAmount = prompt("Enter new amount:", transaction.amount);
    if (newAmount === null) return;

    const newType = prompt("Enter type (income/expense):", transaction.type);
    if (newType === null) return;

    const newCategory = prompt("Enter category:", transaction.category);
    if (newCategory === null) return;

    const newDate = prompt("Enter date:", transaction.date);
    if (newDate === null) return;

    if (
        !newDescription.trim() ||
        !newCategory.trim() ||
        !newDate.trim() ||
        !Number.isFinite(Number(newAmount)) ||
        Number(newAmount) <= 0 ||
        !["income", "expense"].includes(newType.trim().toLowerCase())
    ) {
        alert("Please enter valid details!");
        return;
    }

    transaction.description = newDescription.trim();
    transaction.amount = Number(newAmount);
    transaction.type = newType.trim().toLowerCase();
    transaction.category = newCategory.trim();
    transaction.date = newDate.trim();

    saveTransactions();
    displayTransactions();
    updateSummary();

    alert("Transaction updated successfully!");
}-
form.addEventListener("submit", addTransaction);

// Dark Mode
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
    }
});

// Initial Display
displayTransactions();
updateSummary();