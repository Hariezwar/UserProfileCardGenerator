## 🪪 User Profile Card Generator – Profile Studio

**Create Your Identity. Showcase Your Personality.**

A responsive web application that allows users to create personalized digital profile cards by entering their name, writing a short bio, and selecting an avatar or providing an image URL.

This project was developed as part of the **VirtualWorks Full Stack Development Internship – Task 2**.

---

## 🌐 Experience Profile Studio

<p align="center">
  <a href="https://userprofilecardgenerator-zmeh.onrender.com">
    <img src="https://img.shields.io/badge/🚀_LAUNCH_PROFILE_STUDIO-5B4BFF?style=for-the-badge&logoColor=white" alt="Launch Profile Studio"/>
  </a>
</p>

<p align="center">
  <b>✨ Your Identity. Your Style. Your Profile.</b><br/>
  Create your personalized digital profile card in seconds!
</p>

<p align="center">
  <a href="https://userprofilecardgenerator-zmeh.onrender.com">
    <img src="https://img.shields.io/badge/Live%20Application-Available-brightgreen?style=flat-square&logo=render" alt="Live Application"/>
  </a>
</p>

**👉 [Click here to explore Profile Studio](https://userprofilecardgenerator-zmeh.onrender.com)**

---

## 📌 Project Overview

The User Profile Card Generator is a web-based application designed to create simple and attractive digital profile cards.

Users can enter their personal details, choose from predefined avatar options, and generate a profile card with a live preview.

The application includes input validation to ensure that the submitted information follows the required format and character limits. It uses a Python Flask backend to process profile details through a REST API.

---

## 🎯 Objectives

- Develop a responsive and user-friendly profile card generator.
- Collect user information through an interactive form.
- Implement backend validation using Python Flask.
- Integrate frontend and backend using a REST API.
- Display personalized profile cards dynamically.
- Follow secure rendering practices to prevent HTML injection.

---

## ✨ Features

- **Profile Creation:** Enter a name and a short personal bio.
- **Custom Image URL:** Provide an image URL using HTTPS.
- **Avatar Selection:** Choose from six predefined avatar options.
- **Live Profile Preview:** View the generated profile card.
- **Form Validation:** Display meaningful error messages for invalid or missing inputs.
- **Character Counter:** Track the bio character limit.
- **Responsive Design:** Access the application on different screen sizes.
- **Secure Rendering:** Display user-provided text safely without interpreting it as HTML.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Form handling and dynamic profile preview |
| Python | Backend programming |
| Flask | REST API and server-side validation |
| JSON | Frontend and backend data exchange |

---

## 📋 Application Requirements

The application follows the official VirtualWorks API contract.

### Input Fields

| Field | Requirement |
|---|---|
| Name | Required string, maximum 60 characters |
| Bio | Required string, maximum 280 characters |
| Image URL | Required string, maximum 500 characters; HTTPS only |

### Validation Rules

- Remove leading and trailing spaces from input values.
- Name must not be empty.
- Bio must not be empty.
- Image URL must not be empty.
- Image URL must use HTTPS.
- Inputs exceeding their specified character limits must be rejected.
- Invalid inputs must return appropriate validation errors.

---

## ⚙️ API Documentation

### POST `/profile`

This endpoint accepts profile information in JSON format and validates the submitted data.

**Request Body:**

```json
{
  "name": "Asha S",
  "bio": "Aspiring Full Stack Developer",
  "image_url": "https://example.com/avatar.png"
}
```

**Successful Response – HTTP 200**

```json
{
  "name": "Asha S",
  "bio": "Aspiring Full Stack Developer",
  "image_url": "https://example.com/avatar.png"
}
```

**Validation Error – HTTP 400**

Invalid requests return a JSON response containing field-specific error messages.

```json
{
  "errors": {
    "name": "Name is required."
  }
}
```

The API also handles invalid or non-JSON requests according to the supplied API contract.

---

## 🖥️ Application Screenshots

The following screenshots demonstrate the application's interface, profile generation, and validation functionality.

### 1. Application Homepage

The initial interface displays the profile creation form and an empty live preview.

<!-- Add Screenshot 1: Application Homepage -->
![Application Homepage]<img width="1920" height="1080" alt="Screenshot 2026-12-14 210728" src="https://github.com/user-attachments/assets/ecd0ee2a-ac42-46c8-8dc7-e0bb8fa9ed51" />


### 2. Generated Profile Card

After entering valid details and clicking the **Create Profile Card** button, the personalized profile card is displayed.

<!-- Add Screenshot 2: Generated Profile Card -->
![Generated Profile Card]<img width="1920" height="1080" alt="Screenshot 2026-12-14 210923" src="https://github.com/user-attachments/assets/a718fe24-008a-4e1d-87e8-58fb4e7e3af1" />


### 3. Form Validation – Missing Bio

The application displays an appropriate validation message when the bio field is left empty.

<!-- Add Screenshot 3: Bio Validation -->
![Bio Validation]<img width="1920" height="1080" alt="Screenshot 2026-12-14 210952" src="https://github.com/user-attachments/assets/619b96e9-f0e8-4a58-92f5-cde4e82d488f" />


### 4. Form Validation – Empty Fields

The application displays validation messages when the required profile information is missing.

<!-- Add Screenshot 4: Required Field Validation -->
![Required Field Validation]<img width="1920" height="1080" alt="Screenshot 2026-12-14 211009" src="https://github.com/user-attachments/assets/f8d5ed1f-6e1a-499f-be9a-9be7fc6a3608" />


---

## 📁 Project Structure

```text
User-Profile-Card-Generator/
│
├── app.py
├── app.js
├── index.html
├── style.css
├── requirements.txt
│
├── static/
│   ├── app.js
│   └── style.css
│
├── templates/
│   └── index.html
│
├── test_inputs.json
├── check_profile.py
├── api_contract.md
├── safe_rendering.md
├── avatar_urls.txt
│
├── screenshots/
│   ├── homepage.png
│   ├── generated-profile.png
│   ├── bio-validation.png
│   └── required-field-validation.png
│
└── README.md
```

*Note: Keep the project structure consistent with the actual files in your submitted repository. Remove entries that are not present.*

---

## 🚀 Installation and Setup

Follow these steps to run the project locally.

**Step 1: Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**Step 2: Navigate to the project directory**

```bash
cd User-Profile-Card-Generator
```

**Step 3: Install the required dependencies**

```bash
pip install -r requirements.txt
```

**Step 4: Start the Flask application**

```bash
python app.py
```

**Step 5: Open the application**

Open the local URL displayed in your terminal, usually:

```text
http://127.0.0.1:5000
```

---

## 🧪 Testing

The project includes the official test files provided for the VirtualWorks task.

- `test_inputs.json` – Contains valid and invalid profile inputs.
- `check_profile.py` – Sends test cases to the Flask server and checks the response status codes and JSON replies.

Run the application first, then execute:

```bash
python check_profile.py
```

The application should be tested against the official API contract and the supplied test cases.

---

## 🔒 Secure Rendering

The application follows safe rendering practices when displaying user-provided information.

- Uses JavaScript `textContent` instead of `innerHTML` for user-generated text.
- Creates profile card elements using `document.createElement`.
- Validates image URLs to allow HTTPS only.
- Displays user-entered HTML-like text as plain text.

This helps reduce the risk of Cross-Site Scripting (XSS) attacks.

---

## 🔮 Future Enhancements

- Add downloadable profile cards.
- Provide more avatar customization options.
- Add different profile card themes.
- Support additional profile details.
- Introduce social media profile links.

---

## 👨‍💻 Internship Details

**Internship:** VirtualWorks – Full Stack Development Internship

**Task:** Task 2 – User Profile Card Generator

**Project Name:** Profile Studio

**Backend:** Python Flask

**Frontend:** HTML, CSS and JavaScript

**Deployment Platform:** Render

---

## 🏁 Conclusion

The User Profile Card Generator demonstrates the integration of frontend technologies with a Python Flask backend to create a simple and interactive web application.

Through this project, I gained practical experience in form handling, REST API development, server-side validation, dynamic UI updates, secure rendering, and web application deployment.

**Developed with dedication as part of the VirtualWorks Full Stack Development Internship.**
