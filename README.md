# Connectify

Local chat app with a React UI, Express API, MongoDB, and a Python spam checker.

## Requirements

- Node.js 20
- MongoDB running on `mongodb://127.0.0.1:27017`
- Python 3.10+ for spam detection

## Setup

1. Start MongoDB.

2. Backend:

```bash
cd server
copy .env.example .env
npm install
npm start
```

On macOS or Linux, use `cp .env.example .env`.

3. Spam API:

```bash
cd python
pip install -r requirements.txt
python download.py
python spam_api.py
```

4. UI:

```bash
cd client/myapp
copy .env.example .env.local
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

Test account:

- email: `test@gmail.com`
- password: `test123`

The UI talks to `http://localhost:5000` in development. The backend talks to the spam API at `http://localhost:5001`.

Cloudinary keys are optional for local signup. Without them, profile photos are saved in `server/uploads`.
