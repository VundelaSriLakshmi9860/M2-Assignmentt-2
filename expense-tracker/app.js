
import {
    getExpenses,
    addExpense,
    deleteExpense,
    getTotal,
    filterExpenses
} from "./expense.js";

// Select HTML elements
const expenseForm = document.querySelector("#expenseForm");
const descriptionInput = document.querySelector("#description");
const amountInput = document.querySelector("#amount");
const categoryInput = document.querySelector("#category");
const expenseList = document.querySelector("#expenseList");
const totalDisplay = document.querySelector("#total");
const filterCategory = document.querySelector("#filterCategory");
const errorMessage = document.querySelector("#errorMessage");

// Display expenses
function renderExpenses() {

    expenseList.innerHTML = "";

    const category = filterCategory.value;
    const expenses = filterExpenses(category);

    expenses.forEach(function(expense) {

        const li = document.createElement("li");

        const expenseText = document.createElement("span");
        expenseText.textContent =
            `${expense.description} - ₹${expense.amount.toFixed(2)} (${expense.category})`;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {

            deleteExpense(expense.id);

            renderExpenses();
        });

        li.appendChild(expenseText);
        li.appendChild(deleteButton);

        expenseList.appendChild(li);
    });

    // Update total
    totalDisplay.textContent = getTotal().toFixed(2);
}

// Add expense when form is submitted
expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const description = descriptionInput.value;
    const amount = Number(amountInput.value);
    const category = categoryInput.value;

    try {

        addExpense(description, amount, category);

        errorMessage.textContent = "";

        expenseForm.reset();

        renderExpenses();

    } catch (error) {

        errorMessage.textContent = error.message;

    }
});

// Filter expenses
filterCategory.addEventListener("change", function() {

    renderExpenses();

});

// Display saved expenses when page loads
renderExpenses();
