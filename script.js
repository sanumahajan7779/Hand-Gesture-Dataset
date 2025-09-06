
// Toggle theme button
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light-mode");
});

// Dynamically set dataset link
const datasetLink = document.getElementById("dataset-link");
datasetLink.href = "https://example.com/hand-gesture-dataset"; // replace with real dataset URL