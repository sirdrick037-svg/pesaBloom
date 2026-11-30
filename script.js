
const expenseForm = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = document.getElementById("description").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;

    // Check that the information is valid
    if (!description || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a description and a valid amount.");
        return;
    }

    // Create a new table row
    const row = document.createElement("tr");

    const dateCell = document.createElement("td");
    dateCell.textContent = new Date().toLocaleDateString();

    const descriptionCell = document.createElement("td");
    descriptionCell.textContent = description;

    const categoryCell = document.createElement("td");
    categoryCell.textContent = category;

    const amountCell = document.createElement("td");
    amountCell.textContent = "KSh " + amount.toFixed(2);

    row.append(dateCell, descriptionCell, categoryCell, amountCell);

    // Add the expense to the table
    expenseList.appendChild(row);

    // Clear the form
    expenseForm.reset();

    alert("Expense added successfully!");
});
