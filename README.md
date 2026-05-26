# Simple Node App

A minimal Express.js HTTP server.

Usage

Install dependencies (first time):

```bash
npm install
```

Start:

```bash
npm start
```

Or run directly:

```bash
node index.js
```

The server listens on the `PORT` environment variable or `3000` by default.

Endpoints:

- `/` - returns a plain text greeting
- `/health` - returns JSON `{ "status": "ok" }`
# node-app