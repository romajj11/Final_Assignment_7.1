// Array of motivational quotes
const quotes = [
  "Success is the sum of small efforts, repeated daily.",
  "Believe you can and you're halfway there.",
  "Don't watch the clock; do what it does. Keep going.",
  "Dream it. Wish it. Do it.",
  "You are stronger than you think."
];

// Array of daily actions
const actions = [
  "Drink a glass of water now 💧",
  "Stretch for 1 minute 🧘‍♂️",
  "Write down one thing you are grateful for 📝",
  "Take a deep breath and relax 🌬️",
  "Send a positive message to a friend 💌"
];

// Get DOM elements
const quoteEl = document.getElementById("quote");
const actionEl = document.getElementById("action");
const newButton = document.getElementById("newButton");

// Function to show a new random quote/action
function newMotivation() {
  let index = Math.floor(Math.random() * quotes.length);
  quoteEl.textContent = `"${quotes[index]}"`;
  actionEl.textContent = `💡 Action: ${actions[index]}`;
}

// Initialize page with a quote
newMotivation();

// Button click event
newButton.addEventListener("click", newMotivation);
