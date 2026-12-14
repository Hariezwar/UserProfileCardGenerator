# User Profile Card Generator

**Create Your Identity. Showcase Your Personality.**

A simple and interactive web application that allows users to create personalized digital profile cards by entering their name, a short biography, and an avatar image URL. The application uses Python Flask for backend validation and API processing, while HTML5, CSS3, and JavaScript provide a responsive frontend experience.

---

## Project Objectives

- Build a clean, responsive full-stack web application using Flask and vanilla JavaScript.
- Enforce strict server-side validation for all user inputs and return structured JSON responses.
- Render user-provided content safely in the browser without introducing XSS vulnerabilities.
- Follow the official VirtualWorks Task 2 API contract and pass all automated checker tests.

---

## Features

- **Profile Studio UI:** Modern two-column desktop layout (vertical on mobile) with purple-and-blue gradient accents.
- **Live Bio Character Counter:** Real-time `0 / 280` character counter.
- **Official Avatar Presets:** Quick-select buttons for the 6 official VirtualWorks avatar URLs, plus support for any valid `https://` image URL.
- **Graceful Image Fallback:** Displays an initial-based avatar placeholder if an image URL fails to load.
- **Field-Specific Validation:** Clear inline error messages for `name`, `bio`, `image_url`, and malformed JSON requests.
- **Safe Rendering:** Uses `document.createElement()` and `textContent` so HTML tags (e.g., `<b>hi</b>`, `<h1>Big</h1>`, `Tom & Jerry <3`) render as plain text.

---

## Technologies Used

- **Python** – Backend programming
- **Flask** – Backend framework and REST API
- **HTML5** – Frontend structure
- **CSS3** – Styling and responsive layout
- **JavaScript (Fetch API)** – Form handling and dynamic profile card generation
- **JSON** – Client-server data exchange

---

## Project Folder Structure

```text
UserProfileCardGenerator/
│
├── app.py              # Flask server, validation logic, and /profile API
├── requirements.txt    # Python dependencies (Flask, Gunicorn)
├── README.md           # Project documentation
├── .gitignore          # Git ignore rules
├── check_profile.py    # Official VirtualWorks API test checker
├── test_inputs.json    # Official test cases
├── avatar_urls.txt     # Official VirtualWorks avatar URLs
│
└── static/
    ├── index.html      # Main application page
    ├── app.js          # Fetch API, validation display, and safe card rendering
    └── style.css       # Responsive styling and card design
```

---

## Installation Instructions

Requirements: **Python 3.10 or newer**.

### Windows (PowerShell)

```powershell
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
```

### macOS / Linux

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
```

---

## How to Run the Application

### Windows (PowerShell)

```powershell
.venv\Scripts\python app.py
```

### macOS / Linux

```bash
.venv/bin/python app.py
```

Then open **http://127.0.0.1:5000** in your browser.

---

## API Documentation

### `POST /profile`

Validates a profile JSON payload, strips leading/trailing whitespace, and returns the cleaned profile or field-specific errors.

#### Request Body

```json
{
  "name": "Asha Verma",
  "bio": "Final-year student who enjoys UI design and technology.",
  "image_url": "https://virtualwork.in/project-files/full-stack-development/avatars/avatar-1.png"
}
```

#### Success Response (`200 OK`)

```json
{
  "name": "Asha Verma",
  "bio": "Final-year student who enjoys UI design and technology.",
  "image_url": "https://virtualwork.in/project-files/full-stack-development/avatars/avatar-1.png"
}
```

#### Validation Error Response (`400 Bad Request`)

```json
{
  "errors": {
    "name": "Name is required."
  }
}
```

#### Invalid JSON / Non-Object Response (`400 Bad Request`)

```json
{
  "errors": {
    "form": "Send the profile as a JSON object."
  }
}
```

---

## Validation Rules

| Field | Type | Required | Trimmed | Max Length | Additional Rules |
|---|---|---|---|---|---|
| `name` | String | Yes | Yes | 60 chars | Cannot be empty |
| `bio` | String | Yes | Yes | 280 chars | Cannot be empty; live `0 / 280` counter |
| `image_url` | String | Yes | Yes | 500 chars | Must start with `https://` (rejects `http://`, `javascript:`, `ftp://`, etc.) |

---

## Safe Rendering and Security

- User-supplied text is **never** inserted with `innerHTML`.
- The frontend builds DOM nodes with `document.createElement()` and assigns `name` and `bio` via `textContent`.
- `img.alt` is set to `profile.name`, and `img.src` is only assigned after verifying `profile.image_url.startsWith("https://")`.
- The Flask backend returns the original stripped text without HTML-escaping, leaving safe rendering to the browser.

---

## Testing Procedures

1. Start the Flask server:
   ```powershell
   .venv\Scripts\python app.py
   ```
2. In a second terminal, run the official VirtualWorks checker:
   ```powershell
   .venv\Scripts\python check_profile.py
   ```
3. Manually test safe rendering in the UI by submitting `<b>hi</b>`, `<h1>Big</h1>`, and `Tom & Jerry <3` and confirming they appear literally as typed.

---

## Application Screenshots

### Screenshot 1 – Valid Profile Card

> _[Placeholder: Add screenshot of a successfully generated profile card here, e.g., `![Valid Profile Card](screenshots/valid-card.png)`]_

### Screenshot 2 – Invalid Input Validation

> _[Placeholder: Add screenshot of validation error messages when invalid input is submitted here, e.g., `![Invalid Input Validation](screenshots/invalid-input.png)`]_

---

## Deployment on Render

1. Push the repository to GitHub.
2. Create a new **Web Service** on [Render](https://render.com) connected to your repository.
3. Configure the service:
   - **Environment:** `Python 3`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app` (or `python app.py`)
4. Render automatically provides the `PORT` environment variable, and `app.py` binds to `0.0.0.0:$PORT`.

---

## Internship Information

- **Program:** VirtualWorks Full Stack Development Internship
- **Task:** Task 2 – User Profile Card Generator

---

## Conclusion

This project demonstrates end-to-end form handling, strict server-side REST API validation with Flask, XSS-safe DOM rendering in vanilla JavaScript, and responsive UI design ready for production deployment.
