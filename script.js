
// Find the expense form in our HTML
const expenseForm = document.getElementById("expense-form");

// Listen for the form to be submitted
expenseForm.addEventListener("submit", function(event) {
    // Stop the page from refreshing
    event.preventDefault();

    // Get the values entered by the user
    const description = document.getElementById("description").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;

    // Display the information in the browser console
    console.log("Expense description:", description);
    console.log("Expense amount:", amount);
    console.log("Expense category:", category);
});
