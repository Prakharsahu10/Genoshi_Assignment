# Mini AI Streaming

A small React + Vite frontend demonstrating streaming chat with tool call visualization.

API base: https://intern-test-frontend-mbcr.onrender.com

Run locally (Windows PowerShell):

```powershell
cd G:/Assignments/Genoshi_assignment/mini-ai-streaming
npm install
npm run dev
```

Notes:

- POST /chat is used for streaming responses. The app reads the response body as a stream and expects newline-delimited JSON events matching the provided format.
- GET /tools not yet integrated into UI; will fetch available tools and show metadata in a next step.
