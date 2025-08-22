# MERN Stack Project with Next.js

This is a full-stack application built with:
- **Frontend**: Next.js 14 with React 18
- **Backend**: Express.js with Node.js
- **Database**: MySQL
- **Styling**: Tailwind CSS

## Getting Started

### Frontend (Next.js)

First, install the dependencies:

```bash
cd frontend
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) with your browser to see the result.

### Backend (Express.js)

In a separate terminal, start the backend server:

```bash
cd server
npm install
npm start
```

The backend will run on [http://localhost:3000](http://localhost:3000).

## Features

- User authentication (register/login)
- Protected dashboard
- Responsive design with Tailwind CSS
- JWT token-based authentication
- MySQL database integration

## Project Structure

```
frontend/
├── app/                 # Next.js app directory
│   ├── page.js         # Home page
│   ├── login/          # Login page
│   ├── register/       # Register page
│   ├── dashboard/      # Dashboard page
│   ├── layout.js       # Root layout
│   └── globals.css     # Global styles
├── package.json
└── tailwind.config.js

server/
├── index.js           # Express server
├── routes/            # API routes
└── lib/              # Database connection
```
