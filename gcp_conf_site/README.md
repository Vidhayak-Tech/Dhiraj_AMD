# Google Cloud Tech Summit 2026 - Conference Website

This is a 1-day technical conference informational site built using Python, Flask, HTML, CSS, and Vanilla JavaScript.
It features a premium, responsive dark-mode design with client-side search functionality.

## Features
- Real-time client-side search by title, speaker, or category
- Responsive timeline schedule layout
- Premium UI with glassmorphism and subtle animations
- Backend data served via Flask templates

## Prerequisites
- Python 3.8+
- pip (Python package installer)

## Setup Instructions

1. **Navigate to the project directory**
   ```bash
   cd /Users/dhirajsingh/Dhiraj_AMD/gcp_conf_site
   ```

2. **Create a virtual environment (recommended)**
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install the dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the application**
   ```bash
   python3 app.py
   ```
   The application will run on `http://127.0.0.1:5000/`.

## Making Further Changes

- **Update the Schedule / Dummy Data**: Modify the `TALKS` array in `app.py`.
- **Change the Layout**: Edit `templates/index.html`. It uses Jinja2 templating to render the variables passed from the backend.
- **Modify Styling**: Update `static/css/style.css` to change colors, fonts, or the overall layout. CSS variables are defined at the top for easy theme adjustments.
- **Update Search Logic**: Edit `static/js/main.js` to change how the client-side search filtering behaves.

## Troubleshooting
- If you see `Address already in use`, make sure port 5000 is not being used by another application, or change the port in `app.py`: `app.run(debug=True, port=8080)`.
