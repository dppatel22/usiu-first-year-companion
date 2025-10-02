// public/script.js
(function onLoadPrompt() {
  try {
    const studentName = prompt("Welcome to USIU! What's your first name?");
    if (studentName && studentName.trim() !== "") {
      alert("Karibu, " + studentName + "!");
      console.log("Student entered name:", studentName);
      document.getElementById("greeting").textContent = "Hello, " + studentName + " 👋";
    } else {
      console.log("No name entered or cancelled. Leaving default greeting.");
    }
  } catch (err) {
    console.error("Prompt failed:", err);
  }
})();

(function autoSetThemeByHour() {
  try {
    const hour = new Date().getHours();
    if (hour >= 7 && hour <= 18) {
      document.body.classList.remove('night');
      document.body.style.backgroundColor = "";
      document.body.style.color = "";
      console.log("Auto theme: day (hour:", hour, ")");
    } else {
      document.body.classList.add('night');
      document.body.style.backgroundColor = "#0b1220";
      document.body.style.color = "#f5f7fb";
      console.log("Auto theme: night (hour:", hour, ")");
    }
  } catch (e) {
    console.warn("Auto theme failed", e);
  }
})();

function runEstimator() {
  const days = Number(prompt("How many days per week do you come to campus? (e.g., 3)"));
  const costPerTrip = Number(prompt("Average transport cost per trip in KSh? (e.g., 120)"));
  const snacksPerDay = Number(prompt("Snacks per day? (e.g., 2)"));
  const snackPrice = Number(prompt("Average price per snack in KSh? (e.g., 80)"));

  if ([days, costPerTrip, snacksPerDay, snackPrice].some(v => Number.isNaN(v) || v < 0)) {
    alert("One or more inputs were invalid. Please enter positive numbers.");
    console.warn("Invalid inputs:", { days, costPerTrip, snacksPerDay, snackPrice });
    return;
  }

  const transportWeekly = days * costPerTrip * 2;
  const snacksWeekly = days * snacksPerDay * snackPrice;
  const totalWeekly = transportWeekly + snacksWeekly;
  const save10 = totalWeekly * 0.10;
  const totalWithSavings = totalWeekly - save10;

  console.log({
    days,
    costPerTrip,
    snacksPerDay,
    snackPrice,
    transportWeekly,
    snacksWeekly,
    totalWeekly,
    totalWithSavings
  });

  const summary = `
Weekly Transport: KSh ${transportWeekly}
Weekly Snacks: KSh ${snacksWeekly}
-------------------------------
Weekly Total: KSh ${totalWeekly}
If you cut 10% (e.g., fewer snack runs or carpool): KSh ${Math.round(totalWithSavings)}

Generated for: <669069>
Tip: Try carpooling 1 day or reduce snack runs to save that 10%.
  `.trim();

  document.getElementById("summary").textContent = summary;
  alert("Check your summary on the page. All details logged to console for debugging.");
}

function toggleTheme() {
  const isDark = document.body.classList.toggle('night');
  if (isDark) {
    document.body.style.backgroundColor = "#0b1220";
    document.body.style.color = "#f5f7fb";
  } else {
    document.body.style.backgroundColor = "";
    document.body.style.color = "";
  }
  console.log("Theme toggled. Background now:", document.body.style.backgroundColor || "(default)");
}

function resetSummary() {
  document.getElementById("summary").textContent = "Run the estimator to see your weekly plan…";
  console.log("Summary reset to default.");
}

document.addEventListener("DOMContentLoaded", function () {
  const runBtn = document.getElementById("run");
  const themeBtn = document.getElementById("theme");
  const resetBtn = document.getElementById("reset");

  if (runBtn) runBtn.addEventListener("click", runEstimator);
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
  if (resetBtn) resetBtn.addEventListener("click", resetSummary);

  console.log("Event listeners attached: runEstimator, toggleTheme, resetSummary");
});
