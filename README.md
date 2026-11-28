# Apex Tasks — Vanilla JS To-Do Web Application

A clean, responsive, high-performance vanilla JavaScript To-Do application built with zero external dependencies. Demonstrates core DOM manipulation, event delegation, state filtering, accessible UI/UX patterns, and `localStorage` persistence.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Render-00B39F?style=for-the-badge&logo=render&logoColor=white)](https://task-studio.onrender.com)
![Visual Theme](https://img.shields.io/badge/Aesthetic-Obsidian%20Dark-0b0d10?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Stack-Vanilla%20JS%20%7C%20CSS3%20%7C%20HTML5-06b6d4?style=for-the-badge)
![Dependencies](https://img.shields.io/badge/Dependencies-Zero-e11d48?style=for-the-badge)

---

## 🔗 Live Application

- **Production URL:** [https://task-studio.onrender.com](https://task-studio.onrender.com)
- **GitHub Repository:** [https://github.com/ricardo-lopez-codes/Week-2-DOM-events-app](https://github.com/ricardo-lopez-codes/Week-2-DOM-events-app)

---

## ✨ Features

- **DOM Manipulation & Safe Rendering:** Dynamically creates task elements using `document.createElement()` and assigns user text with `textContent` to prevent XSS vulnerabilities.
- **Event Delegation:** Uses a single `click` event listener on the parent `<ul>` container with `event.target.closest()` to manage task toggles and deletions efficiently.
- **Multi-State Filtering:** Instant switching between **All**, **Active**, and **Completed** tasks with live badge counts and updated `aria-pressed` states.
- **`localStorage` Persistence:** State array `{ id, text, completed, createdAt }` is synchronized to `localStorage` on every change and restored automatically on load.
- **Live Counter & Bulk Actions:** Real-time remaining active items count and dynamic "Clear Completed" button.
- **Keyboard & Screen Reader Accessible:** Keyboard navigation support (`Enter` / `Space` toggle), ARIA labels, semantic roles, and focus outlines.
- **Sleek Dark UI:** Modern obsidian black (`#0B0D10`), elevated slate card (`#161A20`), cyan (`#06B6D4`), and crimson red (`#E11D48`) accents.
- **Responsive Layout:** Mobile-first design tested from `360px` up to desktop `1280px` with zero horizontal overflow.

---

## 📁 Project Structure

```text
├── index.html       # Semantic HTML5 markup, accessible input form & filter tabs
├── styles.css       # Obsidian & slate dark-mode styling, transitions & mobile-first media queries
├── app.js           # Modular state logic, event delegation, safe DOM creation & persistence
├── server.js        # Lightweight local Node.js static dev server (optional)
└── README.md        # Project documentation
```

---

## 🚀 Getting Started

### Option 1: Open Directly in Browser
Simply open `index.html` in any modern web browser.

### Option 2: Run with Local Node.js Server
```bash
node server.js
```
Then visit `http://127.0.0.1:8085` in your browser.

---

## 🌐 Deploy to GitHub Pages
1. Go to your repository on GitHub: `https://github.com/ricardo-lopez-codes/Week-2-DOM-events-app`
2. Navigate to **Settings** > **Pages**.
3. Under **Build and deployment**, select **Source**: `Deploy from a branch`.
4. Choose `main` (or `master`) branch and `/ (root)` folder, then click **Save**.
5. Your app will be live at: `https://ricardo-lopez-codes.github.io/Week-2-DOM-events-app/`
