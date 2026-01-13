# ToDo Full-Stack App

This workspace contains a full-stack ToDo application:

- `backend/` - Node.js + Express API with MongoDB (Mongoose)
- `frontend/` - React (Vite) single-page app

Quick start (PowerShell):

```powershell
cd "todo-app/backend"
npm install
# set MONGODB_URI in .env or use default localhost
npm run dev

# in another terminal
cd "todo-app/frontend"
npm install
npm run dev
```

API base: `http://localhost:5000/api/todos` (default)

See `backend/README.md` and `frontend/README.md` for more details.
