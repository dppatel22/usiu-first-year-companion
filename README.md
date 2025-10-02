# USIU First-Year Companion (v1)

## What & Why
A lightweight static microsite to welcome new USIU students and provide a quick weekly campus cost/commute estimator. Built with vanilla HTML/CSS/JS and containerized with nginx for simple hosting.

## Run locally (no Docker)
Open public/index.html in your browser.

## Build & run with Docker
1. Build:
   docker build -t usiu-first-year:v1 .
2. Run:
   docker run -p 8080:80 usiu-first-year:v1
3. Open http://localhost:8080

## Notes
Replace <Your Student ID here> in public/script.js summary before submitting.
