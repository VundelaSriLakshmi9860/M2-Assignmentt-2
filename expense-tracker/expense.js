
const STORAGE_KEY = "expenses";

function getExpenses() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveExpenses(expenses) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function addExpense(description, amount, category) {

    if (!description.trim()) {
        throw new Error("Description cannot be empty!");
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        throw new Error("Amount must be greater than zero!");
    }

    const expenses = getExpenses();

    const newExpense = {
        id: Date.now(),
        description: description.trim(),
        amount: amount,
        category: category
    };

    expenses.push(newExpense);

    saveExpenses(expenses);
}

function deleteExpense(id) {

    const expenses = getExpenses();

    const updatedExpenses = expenses.filter(function(expense) {
        return expense.id !== id;
    });

    saveExpenses(updatedExpenses);
}

function getTotal() {

    const expenses = getExpenses();

    return expenses.reduce(function(total, expense) {
        return total + expense.amount;
    }, 0);
}

function filterExpenses(category) {

    const expenses = getExpenses();

    if (category === "All") {
        return expenses;
    }

    return expenses.filter(function(expense) {
        return expense.category === category;
    });
}

export {
    getExpenses,
    addExpense,
    deleteExpense,
    getTotal,
    filterExpenses
};
