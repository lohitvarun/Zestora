# Zestora — Food Website

A beginner-friendly full-stack learning project using only:

- HTML
- CSS
- JavaScript
- Python

No database is used.

## Project structure

```text
Zestora/
├── index.html
├── backend.py
├── css/
│   └── style.css
└── js/
    └── app.js
```

## How to run

### 1. Install Python

Install Python 3 from the official Python website if it is not already installed.

Check it in VS Code Terminal:

```bash
python --version
```

### 2. Open the project in VS Code

Open the `Zestora` folder in VS Code.

### 3. Start the Python backend

Open VS Code Terminal:

```bash
python backend.py
```

You should see:

```text
Backend running at http://127.0.0.1:8000
```

### 4. Open the website

Open this in Chrome:

```text
http://127.0.0.1:8000
```

Do NOT open `index.html` directly if you want the backend features to work.

## What works

- Responsive homepage
- Navigation
- Food categories
- Food cards
- Search
- Price sorting
- Add to cart
- Cart count
- Remove from cart
- LocalStorage cart persistence
- Python order API
- Python contact-form API
- Order ID generation
- Mobile navigation
- Offers section
- About section
- Customer reviews
- Contact section

## Important

The website uses remote Unsplash image URLs, so food photos require an internet connection.

The backend intentionally does not save orders or messages permanently because this version has no database.

## Beginner learning flow

1. Start with `index.html` and understand the page structure.
2. Open `css/style.css` and change colors, spacing and fonts.
3. Open `js/app.js` and understand the food array and cart functions.
4. Open `backend.py` and understand GET/POST requests.
5. Change one small thing at a time and refresh the browser.
