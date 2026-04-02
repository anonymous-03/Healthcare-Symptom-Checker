# AI Symptom Checker (MERN + Gemini)

## Overview
This project is an AI-powered symptom checker that uses Google's Gemini LLM.

It takes user input and returns:
- Probable medical conditions
- Recommended next steps
- Red flag warnings
- Safety disclaimer


## Tech Stack
- Express.js
- React.js
- Node.js
- Gemini API (@google/generative-ai)

## Features
- Symptom input form
- AI-based reasoning using Gemini
- Structured and safe response
- Red flag detection

## Setup

### Backend
cd backend
npm install

Install Gemini SDK:
npm install @google/generative-ai

Create .env file:
GEMINI_API_KEY=your_key
PORT=5000 by default

npm start

### Frontend
cd frontend
npm install
npm start

## Folder Structure
backend/
  controllers/
  routes/
  server.js
frontend/
  src/
    App.js

## Future Improvements
- Add MongoDB for history
- Add authentication
- UI improvements (Bootstrap / futuristic theme)
- Severity scoring system
- Multi-language support