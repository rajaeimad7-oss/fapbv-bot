FABPV (program1) - minimal runnable skeleton
--------------------------------------------

This repo is a minimal skeleton to get FABPV components running locally or on free hosts (Replit/Render).
It includes:
 - backend (Node.js, WebSocket) at /backend (port 4000)
 - ai-engine (FastAPI) at /ai-engine (port 8000)
 - frontend static site at /frontend (served on port 80 via nginx in docker-compose)

How to run locally (Docker Compose):
  1) Install Docker and Docker Compose
  2) From repo root: docker-compose up --build
  3) Open http://localhost  (frontend), backend API at http://localhost:4000/api/health

Replit quick-start:
 - Create three repls: Node.js (backend), Python (ai-engine), Static (frontend)
 - Copy corresponding folder files into each repl and run.

Render quick-start:
 - Create services for backend (Web Service: Node), ai-engine (Web Service: Python), frontend (Static Site)
 - Connect to GitHub repo and deploy.

IMPORTANT:
 - This is a demo skeleton. Replace the dummy logic with the full code from 'program1' document when ready.
 - Do NOT add real API keys into this repo. Use environment variables or secret storage in production.
