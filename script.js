/ Student-written external script for Construction Renovation (CIS 211 Project #2)

// Feature 1: Room Category Filter on products.html
function setupCategoryFilter() {
const filterButtons = document.querySelectorAll(".filter-btn");
const packageCards = document.querySelectorAll(".package-card");
const statusText = document.getElementById("filter-status");

if (!filterButtons.length || !packageCards.length) {
return;
}

filterButtons.forEach((button) => {
button.addEventListener("click", () => {
const selectedCategory = button.dataset.category;

filterButtons.forEach((btn) => btn.classList.remove("active"));
button.classList.add("active");

let visibleCount = 0;

packageCards.forEach((card) => {
const matches =
selectedCategory === "all" || card.dataset.category === selectedCategory;

card.classList.toggle("is-hidden", !matches);
if (matches) {
visibleCount += 1;
}
});

if (visibleCount === 0) {
statusText.textContent =
"No renovation packages match that category yet. Click 'All Packages' to view all options.";
} else {
statusText.textContent = `Showing ${visibleCount} renovation package(s).`;
}
});
});
}

// Feature 2: Sample Renovation Cost Estimator on products.html
function setupCostEstimator() {
const estimatorForm = document.getElementById("estimator-form");
const packageSelect = document.getElementById("package-select");
const quantityInput = document.getElementById("quantity-input");
const quantityLabel = document.getElementById("quantity-label");
const resultBox = document.getElementById("estimator-result");

if (!estimatorForm) {
return;
}

// Update input label dynamically when package unit changes
packageSelect.addEventListener("change", () => {
const selectedOption = packageSelect.options[packageSelect.selectedIndex];
const unit = selectedOption.dataset.unit;

if (unit === "room") {
quantityLabel.textContent = "Number of Rooms";
quantityInput.placeholder = "e.g., 1";
} else if (unit === "sq ft") {
quantityLabel.textContent = "Area Size (Square Feet)";
quantityInput.placeholder = "e.g., 250";
} else {
quantityLabel.textContent = "Quantity (Rooms or Square Feet)";
quantityInput.placeholder = "e.g., 1 or 250";
}
});

estimatorForm.addEventListener("submit", (event) => {
event.preventDefault();

const selectedOption = packageSelect.options[packageSelect.selectedIndex];
const rate = Number(selectedOption.dataset.rate);
const unit = selectedOption.dataset.unit;
const quantity = Number(quantityInput.value);

// Edge cases: missing package, blank input, zero, or negative number
if (!packageSelect.value) {
resultBox.classList.add("is-error");
resultBox.innerHTML = "<p><strong>Please choose a renovation package</strong> before calculating an estimate.</p>";
return;
}

if (!quantityInput.value.trim() || Number.isNaN(quantity) || quantity <= 0) {
resultBox.classList.add("is-error");
resultBox.innerHTML = "<p><strong>Please enter a valid positive number</strong> greater than 0 for rooms or square feet.</p>";
return;
}

const total = rate * quantity;
resultBox.classList.remove("is-error");
resultBox.innerHTML = `
<p><strong>Sample Fictional Estimate: $${total.toLocaleString()}</strong></p>
<p>Based on ${quantity} ${unit}(s) at $${rate.toLocaleString()} per ${unit} for <em>${selectedOption.textContent}</em>. This is a fictional planning estimate only.</p>
`;
});
}

setupCategoryFilter();
setupCostEstimator();

