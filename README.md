Full Stack Application

This repository contains a simple full stack application built with a React frontend and a FastAPI backend. The project focuses on clean structure, clear data flow between frontend and backend, and practical engineering decisions.

Tech Stack

Frontend
React (JavaScript)
Node.js
npm

Backend
Python
FastAPI
Uvicorn

Project Structure

.
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
├── backend/
│   ├── main.py
│   └── ...
└── README.md

Prerequisites

Node.js v16 or higher
npm
Python v3.9 or higher
pip

Running the Backend

Navigate to the backend directory
cd backend

Install dependencies if required
pip install -r requirements.txt

Start the server
uvicorn main:app --reload

Backend runs at
http://localhost:8000

Running the Frontend

Navigate to the frontend directory
cd frontend

Install dependencies
npm install

Start the application
npm start

Frontend runs at
http://localhost:3000

Implementation Notes

The frontend communicates with the backend using REST APIs.
Code is structured for readability and maintainability.
Basic error handling is included.
The project prioritizes simplicity and clarity.

Assumptions and Trade offs

Environment variables and secrets are excluded.
Styling is intentionally minimal.
The focus is on functionality over visual polish.

Future Improvements

Add automated tests.
Improve UI and UX.
Add API validation and documentation.
Introduce environment based configuration.

Author

Anish Krishnan
