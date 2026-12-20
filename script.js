const expenseName = document.querySelector("#expenseName");
const expenseAmount = document.querySelector("#expenseAmount");
const addBtn = document.querySelector("#addBtn");
const expenseList = document.querySelector("#expenseList");
const total = document.querySelector("#total");
let expenses = [];
expenseName.maxLength = 200;
function addExpense() {
    const name = expenseName.value.trim();
    const raw = expenseAmount.value.trim();
    if (!name || name.length > 200 || !/^\d{1,9}(?:\.\d{1,2})?$/.test(raw) || expenses.length >= 1000) {
        alert("Enter a valid name and positive amount with up to two decimal places. Maximum 1000 expenses."); return;
    }
    const [whole, fraction = ""] = raw.split(".");
    const cents = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
    if (cents <= 0) { alert("Amount must be positive."); return; }
    expenses.push({ name, cents });
    expenseName.value = "";
    expenseAmount.value = "";
    renderExpenses();
}
function renderExpenses() {
    expenseList.replaceChildren();
    expenses.forEach(expense => {
        const item = document.createElement("div");
        item.className = "expense-item";
        const heading = document.createElement("h3");
        heading.textContent = expense.name;
        const amount = document.createElement("p");
        amount.textContent = "$" + (expense.cents / 100).toFixed(2);
        const button = document.createElement("button");
        button.id = "del-btn";
        button.textContent = "Delete";
        button.addEventListener("click", () => {
            expenses = expenses.filter(entry => entry !== expense);
            renderExpenses();
        });
        item.append(heading, amount, button);
        expenseList.appendChild(item);
    });
    total.textContent = "Total: $" + (expenses.reduce((sum, expense) => sum + expense.cents, 0) / 100).toFixed(2);
}
addBtn.addEventListener("click", addExpense);
expenseAmount.addEventListener("keydown", event => {
    if (event.key === "Enter") { event.preventDefault(); addExpense(); }
});
renderExpenses();
