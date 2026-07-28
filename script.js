const expenseName = document.querySelector("#expenseName");
const expenseAmount = document.querySelector("#expenseAmount");
const addBtn = document.querySelector("#addBtn");
const expenseList = document.querySelector("#expenseList");
const total = document.querySelector("#total");

let expenses = [];

addBtn.addEventListener("click",()=>{
    const name = expenseName.value.trim();

    const amount = Number(expenseAmount.value);

    if(!name || !amount){
        return;
    }

    const expense ={
        id:Date.now(),
        name,
        amount
    };

    expenses.push(expense);

    expenseName.value = "";
    expenseAmount.value = "";
    
    renderExpenses();
    updateTotal();

    console.log(expenses);
});

function renderExpenses(){
    expenseList.innerHTML="";

    expenses.forEach(expense =>{
        expenseList.innerHTML +=`
        <div class="expense-item">
           <h3>${expense.name}</h3>
           <p> $${expense.amount}</p>

           <button
           onclick="deleteExpense(${expense.id})" id="del-btn"
           > Delete </button>
           
        </div>
        `;
    });
}

function deleteExpense(id){
    expenses = expenses.filter(expense=>{
        return expense.id != id;
    });

    renderExpenses();
    updateTotal();
}

function updateTotal(){

    const totalAmount = expenses.reduce(
        (sum,expense)=>{
            return sum + expense.amount;
        },
        0
    );

    total.textContent = 
    `Total: $${totalAmount}`;
}

expenseAmount.addEventListener("keydown",e=>{
    if(e.key==="Enter"){

    const name = expenseName.value.trim();

    const amount = Number(expenseAmount.value);

    if(!name || !amount){
        return;
    }

    const expense ={
        id:Date.now(),
        name,
        amount
    };

    expenses.push(expense);

    expenseName.value = "";
    expenseAmount.value = "";
    
    renderExpenses();
    updateTotal();

        
    }
});