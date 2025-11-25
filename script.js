let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateValues() {
    let income = transactions
        .filter(t => t.amount > 0)
        .reduce((acc, t) => acc + t.amount, 0);

    let expense = transactions
        .filter(t => t.amount < 0)
        .reduce((acc, t) => acc + t.amount, 0);

    let balance = income + expense;

    document.getElementById("balance").innerText = `₹${balance}`;
    document.getElementById("income").innerText = `₹${income}`;
    document.getElementById("expense").innerText = `₹${Math.abs(expense)}`;
}

function renderList() {
    const list = document.getElementById("list");
    list.innerHTML = "";

    transactions.forEach((t, index) => {
        const sign = t.amount > 0 ? "plus" : "minus";

        const li = document.createElement("li");
        li.classList.add(sign);

        li.innerHTML = `
            ${t.text} <span>₹${t.amount}</span>
            <button onclick="deleteTransaction(${index})">x</button>
        `;

        list.appendChild(li);
    });
}

function addTransaction() {
    const text = document.getElementById("text").value;
    const amount = document.getElementById("amount").value;

    if (text === "" || amount === "") {
        alert("Please enter text and amount");
        return;
    }

    const transaction = {
        text,
        amount: Number(amount)
    };

    transactions.push(transaction);
    localStorage.setItem("transactions", JSON.stringify(transactions));

    document.getElementById("text").value = "";
    document.getElementById("amount").value = "";

    renderList();
    updateValues();
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    localStorage.setItem("transactions", JSON.stringify(transactions));
    renderList();
    updateValues();
}

renderList();
updateValues();
