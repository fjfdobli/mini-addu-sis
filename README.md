# Mini AdDU SIS

A small front end mock-up of a university student information system, with four linked pages that render sample data in the browser.

## What it does

- Home: shows a student information panel and an enrollment table with each course's code, subject number, title, schedule, teacher, units and a required mark.
- My grades: shows the same student panel and a grades table with prelim, midterm, pre-final and final columns.
- Submit grade: shows a student row with a dropdown of grades (A, B+, B, C+, C, D, F, FD, WP). Picking a grade fills the final column, shows F, FD and WP in red, and saves the pick in the browser's `localStorage`.
- My grades then reads that saved grade and shows it in the final column.
- Course list: shows a course offering table with division, slot counts, schedule, teacher, section and enrollable and unblocked marks.
- A shared header with the school logo and a menu that links all four pages.

All data is hard-coded sample data in the JavaScript files. There is no back end, database or login.

## Built with

- HTML and plain JavaScript
- [Tailwind CSS](https://tailwindcss.com/) 2.2.19, loaded from a CDN

## How to run it

No build step or install is needed.

1. Clone the repository.
2. Open `home.html` in a web browser.

Tailwind loads from the internet, so the pages look unstyled when offline. To serve the folder instead, run `python -m http.server` in it and open `http://localhost:8000/home.html`.

## Project structure

- `home.html`, `grades.html`, `submit.html`, `list.html`: the four pages.
- `JS/home.js`: builds the student panel and enrollment table.
- `JS/grades.js`: builds the grades table and shows the saved grade.
- `JS/submit.js`: builds the grade submission table and saves the chosen grade.
- `JS/list.js`: builds the course list table.
- `CSS/`: stylesheets (`style.css`, `home.css`, `grades.css`, `submit.css`). The pages do not link them; they use Tailwind classes instead.
- `images/`: the logo (`addu_2.png`), the tab icon (`adduicon.ico`) and the check mark (`check.png`). `list.js` also points to `images/cross.png` for a "No" value, but that file is not in the repository.

## School project

A group project made as a mock-up of the Ateneo de Davao University student information system. The sample data uses one course, Event-Driven Programming.

Developed by:

- Dobli, Ferdinand John F.
- Quianzon, Edward Anthony R.
- Lanaja, Chris Lawrence J.
