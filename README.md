### Shiksha Vatika Public School Website

A static, responsive, multi-language website for Shiksha Vatika Public School, Pindaruch.

## 🚀 How to Run Locally

Important: Because this project uses separate JSON files for translations (en.json, hi.json), browser security policies (CORS) prevent them from loading if you just double-click index.html from your file explorer.

You must run a local server. Options:

Option 1: VS Code (Recommended)

Open this folder in VS Code.

Install the "Live Server" extension.

Right-click index.html and choose "Open with Live Server".

Option 2: Python
Open your terminal in this folder and run:

python3 -m http.server

# Then open http://localhost:8000

🌍 Language System

Translations are stored in locales/en.json and locales/hi.json.

Edit these files to update text content.

Keys in JSON match data-i18n attributes in HTML.

📝 Form Setup

Currently, the form logs data to the browser console (Mock Mode). To make it email you:

Go to Formspree or Getform and create a free form.

Copy the endpoint URL they give you.

Open js/main.js and update CONFIG:

const CONFIG = {
defaultLang: 'en',
formEndpoint: '[https://formspree.io/f/YOUR_NEW_ID](https://formspree.io/f/YOUR_NEW_ID)',
useMockSubmit: false // Change to false to enable real sending
};

📦 Deployment (Netlify/GitHub Pages)

GitHub Pages:

Push code to GitHub.

Go to Settings > Pages > Select 'main' branch > Save.

It works immediately.

Netlify:

Drag and drop this entire folder onto the Netlify dashboard.

It works immediately.

🎨 Customizing

Images: Replace placeholders in index.html with real school photos.

Colors: Edit :root variables in css/styles.css.

Phone Numbers: Update href="tel:..." in index.html.
