
const expenseForm = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");
const dateFilter = document.getElementById("date-filter");
const clearFilter = document.getElementById("clear-filter");
const budgetForm = document.getElementById("budget-form");
const budgetAmountInput = document.getElementById("budget-amount");
const budgetStatus = document.getElementById("budget-status");
const expenseSearch = document.getElementById("expense-search");

let expenses = JSON.parse(localStorage.getItem("pesaBloomExpenses")) || [];
let monthlyBudget = JSON.parse(localStorage.getItem("pesaBloomBudget")) || 0;


function updateSummary() {
    const today = new Date().toLocaleDateString();

    // Calculate today's spending
    const todayExpenses = expenses.filter(function(expense) {
        return expense.date === today;
    });

    const todayTotal = todayExpenses.reduce(function(total, expense) {
        return total + expense.amount;
    }, 0);

    document.getElementById("today-total").textContent =
        "KSh " + todayTotal.toFixed(2);

    // Count all transactions
    document.getElementById("transaction-count").textContent =
        expenses.length;

    // Calculate spending per category
    const categoryTotals = {};

    expenses.forEach(function(expense) {
        categoryTotals[expense.category] =
            (categoryTotals[expense.category] || 0) + expense.amount;
    });

    // Find the category with the highest spending
    let topCategory = "None";
    let highestAmount = 0;

    for (const category in categoryTotals) {
        if (categoryTotals[category] > highestAmount) {
            highestAmount = categoryTotals[category];
            topCategory = category;
        }
    }

    document.getElementById("top-category").textContent = topCategory;
}


function updateBudget() {
    const today = new Date();

    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    const monthlyExpenses = expenses.filter(function(expense) {
        const parts = expense.date.split("/");

        const expenseDate = new Date(
            Number(parts[2]),
            Number(parts[0]) - 1,
            Number(parts[1])
        );

        return (
            expenseDate.getMonth() === currentMonth &&
            expenseDate.getFullYear() === currentYear
        );
    });

    const totalSpent = monthlyExpenses.reduce(function(total, expense) {
        return total + expense.amount;
    }, 0);

    if (monthlyBudget <= 0) {
        budgetStatus.innerHTML = `
            <p>Please set your monthly budget.</p>
            <div class="budget-progress-track">
                <div id="budget-progress-fill"></div>
            </div>
        `;
        return;
    }

    const remaining = monthlyBudget - totalSpent;
    const percentage = (totalSpent / monthlyBudget) * 100;

    budgetStatus.innerHTML = `
        <p>Monthly Budget: KSh ${monthlyBudget.toFixed(2)}</p>
        <p>Total Spent: KSh ${totalSpent.toFixed(2)}</p>
        <p>Remaining: KSh ${remaining.toFixed(2)}</p>

        ${remaining < 0 ? "<p>You have exceeded your budget!</p>" : ""}
        
        <div class="budget-progress-track">
            <div id="budget-progress-fill"></div>
        </div>
    `;

    const progressFill = document.getElementById("budget-progress-fill");

    progressFill.style.width = Math.min(percentage, 100) + "%";
}


function updateInsights() {
    const breakdown = document.getElementById("category-breakdown");

    breakdown.innerHTML = "";

    if (expenses.length === 0) {
        breakdown.textContent = "Your spending breakdown will appear here.";
        return;
    }

    const categoryTotals = {};

    expenses.forEach(function(expense) {
        categoryTotals[expense.category] =
            (categoryTotals[expense.category] || 0) + expense.amount;
    });

    const totalSpending = expenses.reduce(function(total, expense) {
        return total + expense.amount;
    }, 0);

    Object.entries(categoryTotals).forEach(function([category, amount]) {
        const percentage = (amount / totalSpending) * 100;

        const item = document.createElement("div");
        item.className = "insight-item";

        const heading = document.createElement("div");
        heading.className = "insight-heading";

        const categoryName = document.createElement("span");
        categoryName.textContent = category;

        const categoryAmount = document.createElement("strong");
        categoryAmount.textContent =
            "KSh " + amount.toFixed(2);

        heading.append(categoryName, categoryAmount);

        const progress = document.createElement("div");
        progress.className = "progress-track";

        const bar = document.createElement("div");
        bar.className = "progress-fill";
        bar.style.width = percentage + "%";

        progress.appendChild(bar);

        const percentageText = document.createElement("small");
        percentageText.textContent = percentage.toFixed(1) + "% of spending";

        item.append(heading, progress, percentageText);

        breakdown.appendChild(item);
    });
}



function saveExpenses() {
    localStorage.setItem("pesaBloomExpenses", JSON.stringify(expenses));
}
// Filter expenses when a date is selected
dateFilter.addEventListener("change", function() {
    displayExpenses();
});
// Search expenses as the user types
expenseSearch.addEventListener("input", function() {
    displayExpenses();
});

// Clear the date filter
clearFilter.addEventListener("click", function() {
    dateFilter.value = "";
    expenseSearch.value = "";
    displayExpenses();
});


function displayExpenses() {
    expenseList.innerHTML = "";

    
const selectedDate = dateFilter.value;
const searchTerm = expenseSearch.value.toLowerCase().trim();

const visibleExpenses = expenses.filter(function(expense) {
    // Check the selected date
    let matchesDate = true;

    if (selectedDate) {
        const parts = expense.date.split("/");
        const expenseDate = new Date(
            Number(parts[2]),
            Number(parts[0]) - 1,
            Number(parts[1])
        );

        const year = expenseDate.getFullYear();
        const month = String(expenseDate.getMonth() + 1).padStart(2, "0");
        const day = String(expenseDate.getDate()).padStart(2, "0");

        matchesDate = `${year}-${month}-${day}` === selectedDate;
    }

    // Check the description and category
    const matchesSearch =
        expense.description.toLowerCase().includes(searchTerm) ||
        expense.category.toLowerCase().includes(searchTerm);

    return matchesDate && matchesSearch;
});


    if (visibleExpenses.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 5;
    cell.textContent = selectedDate
    ? "No expenses found for this date."
    : "No expenses recorded yet.";

    row.appendChild(cell);
    expenseList.appendChild(row);

    updateSummary();
    updateInsights();
    updateBudget();
    return;
}

    visibleExpenses.forEach(function(expense) {
        const row = document.createElement("tr");

        const descriptionCell = document.createElement("td");
        descriptionCell.textContent = expense.description;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = expense.category;

        const dateCell = document.createElement("td");
        dateCell.textContent = expense.date;

        const amountCell = document.createElement("td");
        amountCell.textContent = "KSh " + expense.amount.toFixed(2);

        const actionCell = document.createElement("td");
        actionCell.className = "action-buttons";

        // Edit button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.type = "button";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", function() {
            const newDescription = prompt(
                "Edit description:",
                expense.description
            );

            if (newDescription === null) return;

            const newAmount = prompt(
                "Edit amount:",
                expense.amount
            );

            if (newAmount === null) return;

            const newCategory = prompt(
                "Edit category (Food, Transport, Shopping, Bills, Health, Entertainment, Other):",
                expense.category
            );

            if (newCategory === null) return;

            const validCategories = [
                "Food", "Transport", "Shopping", "Bills",
                "Health", "Entertainment", "Other"
            ];

            const updatedDescription = newDescription.trim();
            const updatedAmount = Number(newAmount);
            const updatedCategory = newCategory.trim();

            if (
                !updatedDescription ||
                !Number.isFinite(updatedAmount) ||
                updatedAmount <= 0 ||
                !validCategories.includes(updatedCategory)
            ) {
                alert("Please enter valid expense details.");
                return;
            }

            expense.description = updatedDescription;
            expense.amount = updatedAmount;
            expense.category = updatedCategory;

            saveExpenses();
            displayExpenses();
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            if (confirm("Are you sure you want to delete this expense?")) {
                expenses = expenses.filter(function(item) {
                    return item.id !== expense.id;
                });

                saveExpenses();
                displayExpenses();
            }
        });

        actionCell.append(editButton, deleteButton);

        row.append(
            descriptionCell,
            categoryCell,
            dateCell,
            amountCell,
            actionCell
        );

        expenseList.appendChild(row);
    });

    updateSummary();
    updateInsights();
    updateBudget();
}

// Add a new expense
expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = document.getElementById("description").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;

    if (!description || !Number.isFinite(amount) || amount <= 0 || !category) {
        alert("Please enter valid expense details.");
        return;
    }

    const newExpense = {
        id: Date.now().toString() + Math.random().toString(36).slice(2),
        description: description,
        amount: amount,
        category: category,
        date: new Date().toLocaleDateString()
    };

    expenses.push(newExpense);

    saveExpenses();
    displayExpenses();

    expenseForm.reset();

    alert("Expense saved successfully!");
});
// Save the monthly budget
budgetForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const newBudget = Number(budgetAmountInput.value);

    if (!Number.isFinite(newBudget) || newBudget <= 0) {
        alert("Please enter a valid budget amount.");
        return;
    }

    monthlyBudget = newBudget;

    localStorage.setItem("pesaBloomBudget", monthlyBudget);

    updateBudget();

    budgetForm.reset();

    alert("Monthly budget saved successfully!");
});

// Load saved expenses when the app opens
displayExpenses();
updateBudget();
