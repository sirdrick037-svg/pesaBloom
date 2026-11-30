
const expenseForm = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = document.getElementById("description").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;

    if (!description || !Number.isFinite(amount) || amount <= 0 || !category) {
        alert("Please enter valid expense details.");
        return;
    }

    const placeholder = expenseList.querySelector('td[colspan="5"]');
    if (placeholder) placeholder.parentElement.remove();

    addExpense(description, amount, category);

    expenseForm.reset();
});

function addExpense(description, amount, category) {
    const row = document.createElement("tr");

    const descriptionCell = document.createElement("td");
    descriptionCell.textContent = description;

    const categoryCell = document.createElement("td");
    categoryCell.textContent = category;

    const dateCell = document.createElement("td");
    dateCell.textContent = new Date().toLocaleDateString();

    const amountCell = document.createElement("td");
    amountCell.textContent = "KSh " + amount.toFixed(2);

    const actionCell = document.createElement("td");
    actionCell.className = "action-buttons";

    // Edit button
    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.type = "button";
    editButton.className = "edit-btn";

    editButton.addEventListener("click", function() {
        const newDescription = prompt("Edit description:", description);
        if (newDescription === null) return;

        const newAmount = prompt("Edit amount:", amount);
        if (newAmount === null) return;

        const newCategory = prompt(
            "Edit category (Food, Transport, Shopping, Bills, Health, Entertainment, Other):",
            category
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
            alert("Please enter valid details and an existing category.");
            return;
        }

        descriptionCell.textContent = updatedDescription;
        amountCell.textContent = "KSh " + updatedAmount.toFixed(2);
        categoryCell.textContent = updatedCategory;

        // Update the values used by the next edit
        currentDescription = updatedDescription;
        currentAmount = updatedAmount;
        currentCategory = updatedCategory;
    });

    // Delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.type = "button";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", function() {
        if (confirm("Are you sure you want to delete this expense?")) {
            row.remove();

            if (expenseList.children.length === 0) {
                const emptyRow = document.createElement("tr");
                const emptyCell = document.createElement("td");
                emptyCell.colSpan = 5;
                emptyCell.textContent = "No expenses recorded yet.";
                emptyRow.appendChild(emptyCell);
                expenseList.appendChild(emptyRow);
            }
        }
    });

    // Keep editable values for future edits
    let currentDescription = description;
    let currentAmount = amount;
    let currentCategory = category;

    // Read the latest values when editing
    editButton.addEventListener("click", function() {
        // The edit handler above is already attached.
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
}
