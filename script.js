const expenseName = document.querySelector("#expenseName");
const expenseAmount = document.querySelector("#expenseAmount");
const addBtn = document.querySelector("#addBtn");
const expenseList = document.querySelector("#expenseList");
const total = document.querySelector("#total");
let expenses = [];
function addExpense() {
    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const cents = Math.round(amount * 100);
    if (!name || !Number.isFinite(amount) || amount <= 0 || !Number.isSafeInteger(cents) || cents <= 0) return;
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
