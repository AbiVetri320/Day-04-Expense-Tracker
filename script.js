
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

const form = document.getElementById("transaction-form");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const transaction = {
        id: Date.now(),
        description: description.value.trim(),
        amount: Number(amount.value),
        type: type.value
    };

    if (!transaction.description ||
        !Number.isFinite(transaction.amount) ||
        transaction.amount <= 0) {
        alert("Please enter valid details!");
        return;
    }

    transactions.push(transaction);

    saveTransactions();
    displayTransactions();

    form.reset();
});

function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

function displayTransactions() {
    const list = document.getElementById("transaction-list");

    list.innerHTML = "";

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(function(item) {

        if (item.type === "income") {
            totalIncome += item.amount;
        } else {
            totalExpense += item.amount;
        }

        const li = document.createElement("li");

        const details = document.createElement("span");
        details.textContent = item.description + " - ₹" +
            item.amount.toFixed(2);

        details.style.color =
            item.type === "income" ? "green" : "red";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            transactions = transactions.filter(
                transaction => transaction.id !== item.id
            );

            saveTransactions();
            displayTransactions();
        });

        li.appendChild(details);
        li.appendChild(deleteButton);

        list.appendChild(li);
    });

    document.getElementById("income").textContent =
        "₹" + totalIncome.toFixed(2);

    document.getElementById("expense").textContent =
        "₹" + totalExpense.toFixed(2);

    document.getElementById("balance").textContent =
        "₹" + (totalIncome - totalExpense).toFixed(2);
}

displayTransactions();
