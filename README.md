# Perplexity Clone

A full-stack AI-powered search engine inspired by **Perplexity**, built with React and Node.js. The application combines web search, generative AI, authentication, chat history, and persistent conversations into a single interface.

## 🚀 Live Demo

**[View Live Demo](https://perplexity-psi-two.vercel.app/)**

> The frontend is deployed on Vercel with a production backend connected to the application.

---

## ✨ Features

* 🔍 **AI-powered web search**

  * Performs real-time web searches using Tavily
  * Uses search results as context for AI-generated responses

* 🤖 **AI-generated answers**

  * Integrates Google Gemini for natural-language responses
  * Generates answers based on retrieved web information

* 🔐 **Authentication**

  * User signup and login
  * JWT-based authentication
  * Supabase authentication integration
  * Protected API routes

* 💬 **Chat system**

  * Create and continue conversations
  * Persistent chat history
  * Retrieve previous conversations
  * Send and receive messages through the backend

* 📚 **Search / Chat History**

  * Stores previous searches and conversations
  * Search through previous history
  * Automatically updates the history when new conversations are created

* ⚡ **Responsive React UI**

  * Modern chat-based interface
  * Component-based architecture
  * Responsive layout for different screen sizes

* 🌐 **Production Deployment**

  * Frontend deployed on Vercel
  * Backend deployed on Render
  * Production environment variables and CORS configuration

---

## 🛠️ Tech Stack

### Frontend

* React
* Vite
* JavaScript
* Tailwind CSS
* Axios

### Backend

* Node.js
* Express.js
* Prisma ORM
* PostgreSQL
* JWT
* Zod

### AI & Search

* Google Gemini
* Tavily Search API

### Authentication

* Supabase Auth

### Deployment

* Vercel — Frontend
* Render — Backend

---

## 🏗️ Architecture

```text
                    ┌─────────────────────┐
                    │      React UI       │
                    │   Vite + Tailwind   │
                    └──────────┬──────────┘
                               │
                               │ HTTP / Axios
                               ▼
                    ┌─────────────────────┐
                    │   Express Backend   │
                    │      Node.js        │
                    └──────────┬──────────┘
                               │
                 ┌─────────────┼─────────────┐
                 │             │             │
                 ▼             ▼             ▼
          ┌────────────┐ ┌────────────┐ ┌─────────────┐
          │   Tavily   │ │   Gemini   │ │  Supabase   │
          │ Web Search │ │     AI     │ │    Auth     │
          └────────────┘ └────────────┘ └─────────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   Prisma + DB       │
                    │  Users / Chats /    │
                    │     Messages        │
                    └─────────────────────┘
```

---

## 📂 Project Structure

```text
perplexity-clone/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── lib/
│   │   └── ...
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── lib/
│   │   └── ...
│   ├── prisma/
│   │   └── schema.prisma
│   ├── package.json
│   └── ...
│
└── README.md
```

---

## ⚙️ How It Works

When a user submits a question:

```text
User Query
    │
    ▼
Frontend
    │
    ▼
Express API
    │
    ├──────────────► Tavily
    │                 │
    │                 ▼
    │            Web Results
    │
    ▼
Gemini
    │
    ▼
AI Generated Answer
    │
    ▼
Database
    │
    ▼
Frontend
```

The application retrieves relevant information from the web using Tavily and passes the retrieved context to Gemini. Gemini then generates a natural-language response that is displayed in the chat interface.

Conversations and messages are persisted using Prisma and PostgreSQL so users can access their previous chats.

---

## 🔑 Environment Variables

Create a `.env` file in the backend:

```env
DATABASE_URL=your_database_url

DIRECT_URL=your_direct_database_url

GEMINI_API_KEY=your_gemini_api_key

TAVILY_API_KEY=your_tavily_api_key

JWT_SECRET=your_jwt_secret

FRONTEND_BASE_URL=http://localhost:5173

SUPABASE_URL=your_supabase_url

SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

For the frontend, create:

```env
VITE_BACKEND_BASE_URL=http://localhost:5000
```

> Never commit `.env` files, API keys, database credentials, JWT secrets, or Supabase service-role keys to GitHub.

---

## 💻 Running Locally

### 1. Clone the repository

```bash
git clone https://github.com/your-username/your-repository.git

cd your-repository
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

### 3. Install backend dependencies

```bash
cd ../backend
npm install
```

### 4. Configure environment variables

Create the required `.env` files and add your API keys and database configuration.

### 5. Run Prisma

```bash
npx prisma generate
```

If you are creating/updating the database schema:

```bash
npx prisma migrate dev
```

### 6. Start the backend

```bash
npm run dev
```

### 7. Start the frontend

In another terminal:

```bash
cd frontend
npm run dev
```

The frontend should now be available at:

```text
http://localhost:5173
```

---

## 🌍 Deployment

The application is deployed using separate frontend and backend services.

### Frontend

The React/Vite frontend is deployed on **Vercel**.

Vercel supports Git-based deployments where changes pushed to the connected repository can trigger new deployments.

### Backend

The Express backend is deployed separately and communicates with the frontend through the production API URL.

Environment variables must be configured in the deployment environment rather than committed to the repository.

---

## 🔒 Security

The project follows several security practices:

* JWT-based protected routes
* Environment variables for secrets
* Supabase authentication
* Server-side API key usage
* CORS configuration for production
* Zod request validation
* Database access through Prisma
* Sensitive credentials excluded from Git

---

## 🎯 Learning Goals

This project was built to gain practical experience with:

* Full-stack JavaScript development
* REST API development
* React application architecture
* Authentication and authorization
* AI API integration
* Web search API integration
* Database design with Prisma
* PostgreSQL
* API security
* Production deployment
* Frontend/backend communication
* Environment variable management
* Debugging production deployment issues

---

## 🔮 Future Improvements

* [ ] Streaming AI responses
* [ ] Markdown rendering for AI responses
* [ ] Source/citation cards
* [ ] Conversation renaming
* [ ] Improved search ranking
* [ ] File/document upload
* [ ] Multiple AI model support
* [ ] Voice input
* [ ] Dark/light theme improvements
* [ ] More advanced chat organization
* [ ] Improved mobile UI

---

## 📸 Screenshots


<img width="1888" height="948" alt="Screenshot 2026-08-13 124953" src="https://github.com/user-attachments/assets/14710e2e-8bbb-4300-89e9-d7a9e1b0ca1b" />


## 🙌 Acknowledgements

This project was inspired by the concept and user experience of **Perplexity** and was created as a learning project to explore full-stack development and AI-powered search applications.

Technologies and services used include:

* React
* Vite
* Node.js
* Express
* Prisma
* PostgreSQL
* Supabase
* Google Gemini
* Tavily
* Vercel
* Render

---

## 👨‍💻 Author

**Abhishek Khadka**

If you found this project interesting, feel free to ⭐ the repository!
