// Update time and date every second
function updateClock() {
  const now = new Date();

  // Format time
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // Add leading zeros      (Shorthand If else)
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  //   if (hours < 10) {
  //     hours = "0" + hours;
  //     zero;
  //   } else {
  //     hours = hours; // Keep as is
  //   }

  // Display time
  document.getElementById("time").textContent =
    `${hours}:${minutes}:${seconds}`;

  // Format date
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const dateString = now.toLocaleDateString("en-US", options);

  document.getElementById("date").textContent = dateString;
}

// Toggle theme
function toggleTheme() {
  const body = document.body;

  if (body.classList.contains("light")) {
    body.classList.remove("light");
    body.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    body.classList.remove("dark");
    body.classList.add("light");
    localStorage.setItem("theme", "light");
  }
}

// Load saved theme
function loadTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  document.body.classList.remove("light", "dark");
  document.body.classList.add(savedTheme);
}

// Initialize
loadTheme();
updateClock();
setInterval(updateClock, 1000);
