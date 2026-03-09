let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let budget = parseInt(localStorage.getItem("budget")) || 10000;

document.getElementById("budget").innerText = budget;

let chart;

displayExpenses();

function setBudget(){

let inputBudget = document.getElementById("budgetInput").value;

if(inputBudget === ""){
return;
}

budget = parseInt(inputBudget);

localStorage.setItem("budget",budget);

document.getElementById("budget").innerText = budget;

document.getElementById("budgetInput").value="";

displayExpenses();

}

function addExpense(){

let name = document.getElementById("name").value;
let amount = document.getElementById("amount").value;
let category = document.getElementById("category").value;
let warning = document.getElementById("budgetWarning");

if(name=="" || amount==""){
warning.innerText="Please fill all fields";
return;
}

let totalSpent = expenses.reduce((sum,e)=>sum + e.amount,0);

let newTotal = totalSpent + parseInt(amount);

if(newTotal > budget){

warning.innerText="⚠ Budget limit reached. Please increase your budget.";

return;

}else{

warning.innerText="";

}

let expense = {
name:name,
amount:parseInt(amount),
category:category
};

expenses.push(expense);

localStorage.setItem("expenses",JSON.stringify(expenses));

displayExpenses();

document.getElementById("name").value="";
document.getElementById("amount").value="";

}

function displayExpenses(){

let table = document.getElementById("expenseTable");
table.innerHTML="";

let total = 0;

expenses.forEach((e,index)=>{

total += e.amount;

let row = `
<tr>
<td>${e.name}</td>
<td>${e.category}</td>
<td>₹${e.amount}</td>
<td>
<button class="delete-btn" onclick="deleteExpense(${index})">Delete</button>
</td>
</tr>
`;

table.innerHTML += row;

});

document.getElementById("spent").innerText = total;
document.getElementById("remaining").innerText = budget-total;

let percentUsed = (total/budget)*100;

document.getElementById("progress").style.width = percentUsed + "%";

document.getElementById("percentText").innerText = percentUsed.toFixed(1) + "% used";

if(percentUsed < 50){
document.getElementById("progress").style.background="green";
}
else if(percentUsed < 80){
document.getElementById("progress").style.background="orange";
}
else{
document.getElementById("progress").style.background="red";
}

updateChart();

}

function deleteExpense(index){

expenses.splice(index,1);

localStorage.setItem("expenses",JSON.stringify(expenses));

displayExpenses();

}

function updateChart(){

let categories = {
Food:0,
Travel:0,
Shopping:0,
Other:0
};

expenses.forEach(e=>{
categories[e.category]+=e.amount;
});

let data = Object.values(categories);

let ctx = document.getElementById("expenseChart");

if(chart){
chart.destroy();
}

chart = new Chart(ctx,{
type:"pie",
data:{
labels:["Food","Travel","Shopping","Other"],
datasets:[{
data:data
}]
}
});

}