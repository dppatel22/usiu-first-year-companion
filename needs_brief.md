Needs Brief — USIU First-Year Companion (v1)

Audience & Context:
This microsite targets new USIU students during Orientation Week. It provides a lightweight, instantly accessible tool to personalize the student experience and estimate weekly campus costs.

Core Jobs to be Done (v1):
1. Personalized Greeting: prompts for the student's first name, displays "Karibu, <name>!", logs input to console, updates page header.
2. Campus Cost/Commute Estimator: prompts for days per week, transport cost per trip, snacks per day, snack price. Calculates weekly transport, snacks, total, and a 10% savings scenario with a suggested behavioural change (e.g., carpool).
3. Theme Toggle: day/night toggle using document.body.style; optional auto-theme based on local hour.

Constraints:
Vanilla HTML/CSS/JS only. No network calls. Must run in a static container (nginx).

Success Criteria:
Loads instantly, prompts once for name, estimator computes correctly and updates #summary, theme toggle works, console logs key values, runs under Docker at http://localhost:8080.
