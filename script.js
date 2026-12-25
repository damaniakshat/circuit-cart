// 1. Shopping cart: DOM manipulation + click events
let count = 0;
let total = 0;
document.querySelectorAll(".add").forEach(function (button) {
  button.addEventListener("click", function () {
    count++;
    total += Number(button.dataset.price);
    document.getElementById("count").textContent = count;
    document.getElementById("total").textContent = total.toLocaleString();
  });
});

// 2. Product filter
const filters = document.querySelectorAll(".filters button");
filters.forEach(function (button) {
  button.addEventListener("click", function () {
    filters.forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const choice = button.dataset.filter;
    document.querySelectorAll("article").forEach(function (card) {
      card.classList.toggle("hidden", choice !== "all" && card.dataset.category !== choice);
    });
  });
});

// 3. Contact form validation
const form = document.getElementById("contactForm");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const status = document.getElementById("status");
  let error = "";

  if (name.length < 3) error = "Enter a name with at least 3 characters.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) error = "Enter a valid email, like you@example.com.";
  else if (message.length < 10) error = "Write a message of at least 10 characters.";

  status.className = error ? "error" : "success";
  status.textContent = error || "Thanks, " + name + ". Your message passed validation (demo site, nothing is sent).";
  if (!error) form.reset();
});
