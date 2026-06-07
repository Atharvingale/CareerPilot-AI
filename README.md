# CareerPilot AI

CareerPilot AI is an AI-powered resume analyzer and interview preparation platform for
students, fresh graduates, internship seekers, and entry-level job applicants.

The app helps candidates evaluate resume quality, improve ATS compatibility, identify
missing skills, generate personalized learning roadmaps, practice mock interviews, and
track readiness over time.

## Features

- Resume analysis with ATS, content, skill, and clarity scores.
- Skill-gap detection based on the user's target role.
- Four-week learning roadmap generation.
- Mock interview question generation for technical, project, and HR rounds.
- Interview answer feedback with confidence and structure scoring.
- Readiness dashboard and candidate profile workspace.

## Tech Stack

- Frontend: React, Vite, React Router.
- Backend: Node.js, Express.
- API mode: deterministic local analysis that works without external API keys.

## Run Locally

Install frontend dependencies:

```bash
cd frontend
npm install
npm run dev
```

Install backend dependencies:

```bash
cd backend
npm install
npm start
```

Frontend runs on `http://localhost:5173` by default. Backend runs on
`http://localhost:5000`.

## API Endpoints

- `GET /api/health`
- `POST /api/resume/analyze`
- `POST /api/interview/questions`
- `POST /api/interview/feedback`
- `GET /api/users/progress`
- `POST /api/users/profile`
