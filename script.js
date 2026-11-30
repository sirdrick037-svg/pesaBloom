
const expenseForm = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = document.getElementById("description").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;

    // Validate the information
    if (!description || !Number.isFinite(amount) || amount <= 0 || !category) {
        alert("Please enter valid expense details.");
        return;
    }

    // Remove the placeholder message when adding the first expense
    const placeholder = expenseList.querySelector('td[colspan="5"]');
    if (placeholder) {
        placeholder.parentElement.remove();
    }

    // Create a new table row
    const row = document.createElement("tr");

    // Column 1: Description
    const descriptionCell = document.createElement("td");
    descriptionCell.textContent = description;

    // Column 2: Category
    const categoryCell = document.createElement("td");
    categoryCell.textContent = category;

    // Column 3: Date
    const dateCell = document.createElement("td");
    dateCell.textContent = new Date().toLocaleDateString();

    // Column 4: Amount
    const amountCell = document.createElement("td");
    amountCell.textContent = "KSh " + amount.toFixed(2);

    // Column 5: Action
    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.type = "button";

    deleteButton.addEventListener("click", function() {
        row.remove();

        if (expenseList.children.length === 0) {
            const emptyRow = document.createElement("tr");
            const emptyCell = document.createElement("td");
            emptyCell.colSpan = 5;
            emptyCell.textContent = "No expenses recorded yet.";
            emptyRow.appendChild(emptyCell);
            expenseList.appendChild(emptyRow);
        }
    });

    actionCell.appendChild(deleteButton);

    // Add all five columns in the correct order
    row.append(
        descriptionCell,
        categoryCell,
        dateCell,
        amountCell,
        actionCell
    );

    expenseList.appendChild(row);

    // Clear the form
    expenseForm.reset();

    alert("Expense added successfully!");
});
