# 🌟 Store Rating Platform

A full-stack web application for discovering and rating stores with role-based access control and real-time analytics.

![Tech Stack](https://img.shields.io/badge/Stack-MERN-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![React](https://img.shields.io/badge/React-18-61dafb)
![Node.js](https://img.shields.io/badge/Node.js-20-green)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Latest-336791)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [User Roles](#user-roles)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

---

## ✨ Features

### 🔐 Authentication & Authorization
- JWT-based authentication
- Role-based access control (RBAC)
- Secure password hashing with bcrypt
- Protected routes and middleware

### 👥 User Management
- **System Admin**: Full platform control
  - Create/delete users and stores
  - View dashboard statistics
  - Manage all platform data
  
- **Normal User**: Store discovery and rating
  - Browse and search stores
  - Submit and update ratings (1-5 stars)
  - Filter by name and location
  
- **Store Owner**: Business analytics
  - View average store rating
  - See customer feedback
  - Track rating history

### 🏪 Store Management
- Create stores with owner credentials
- Real-time rating aggregation
- Search and filter functionality
- Paginated data tables

### 📊 Dashboard & Analytics
- Admin dashboard with key metrics
- Store performance tracking
- User activity monitoring

### 🎨 Modern UI/UX
- Clean, responsive design with Tailwind CSS
- shadcn/ui component library
- Interactive star rating system
- Toast notifications
- Loading states and error handling

---

## 🛠 Tech Stack

### Backend
- **Framework**: Express.js (v5)
- **Language**: TypeScript
- **Database**: PostgreSQL (Neon DB)
- **ORM**: Prisma
- **Authentication**: JWT + bcrypt
- **Validation**: Zod
- **Security**: Helmet, CORS

### Frontend
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: TanStack Query (React Query)
- **Forms**: React Hook Form + Zod
- **Routing**: React Router v6
- **Notifications**: Sonner
- **Icons**: Lucide React

---

## 📁 Project Structure

store-rating-platform/
├── backend/ # Express.js backend
│ ├── prisma/
│ │ ├── schema.prisma # Database schema
│ │ └── seed.ts # Database seeding
│ ├── src/
│ │ ├── config/ # Configuration files
│ │ ├── middlewares/ # Express middlewares
│ │ ├── modules/ # Feature modules (auth, users, stores, ratings)
│ │ ├── types/ # TypeScript types
│ │ ├── utils/ # Utility functions
│ │ ├── app.ts # Express app setup
│ │ └── server.ts # Server entry point
│ ├── .env # Environment variables
│ └── package.json
│
├── frontend/ # React frontend
│ ├── src/
│ │ ├── components/ # Reusable components
│ │ │ ├── ui/ # UI components (Button, Input, etc.)
│ │ │ └── auth/ # Auth-related components
│ │ ├── pages/ # Page components
│ │ │ ├── auth/ # Login, Signup
│ │ │ ├── admin/ # Admin dashboard
│ │ │ ├── user/ # User pages
│ │ │ └── store/ # Store owner pages
│ │ ├── services/ # API service layer
│ │ ├── contexts/ # React contexts
│ │ ├── hooks/ # Custom hooks
│ │ ├── layouts/ # Layout components
│ │ ├── types/ # TypeScript types
│ │ ├── utils/ # Utility functions
│ │ ├── App.tsx # Main app component
│ │ └── main.tsx # Entry point
│ ├── .env # Environment variables
│ └── package.json
│
├── .gitignore
└── README.md


---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20+ and npm
- **PostgreSQL** database (or Neon DB account)
- **Git**

### Installation

1. **Clone the repository**
git clone https://github.com/yourusername/store-rating-platform.git
cd store-rating-platform


2. **Setup Backend**
cd backend
npm install


3. **Configure Backend Environment**

Create `backend/.env` file:
NODE_ENV=development
PORT=5000
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173


4. **Setup Database**
Generate Prisma Client
npx prisma generate

Run migrations
npx prisma migrate dev --name init

Seed database with admin user
npm run seed


5. **Start Backend**
npm run dev

Backend runs on `http://localhost:5000`

6. **Setup Frontend** (new terminal)
cd frontend
npm install


7. **Configure Frontend Environment**

Create `frontend/.env` file:
VITE_API_URL=http://localhost:5000/api


8. **Start Frontend**
npm run dev

Frontend runs on `http://localhost:5173`

---

## 🔑 Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
|----------|-------------|---------|
| `NODE_ENV` | Environment | `development` |
| `PORT` | Server port | `5000` |
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://...` |
| `JWT_SECRET` | JWT signing secret (min 32 chars) | `your-secret-key` |
| `JWT_EXPIRES_IN` | Token expiration time | `7d` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:5173` |

### Frontend (`frontend/.env`)

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:5000/api` |

---

## 📡 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/signup` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/profile` | Get user profile | Private |

### Admin Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/admin/dashboard` | Get dashboard stats | Admin |
| GET | `/api/users` | Get all users | Admin |
| POST | `/api/users` | Create user | Admin |
| DELETE | `/api/users/:id` | Delete user | Admin |
| POST | `/api/stores` | Create store | Admin |

### User Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/stores` | Get all stores | Authenticated |
| PATCH | `/api/users/change-password` | Change password | Authenticated |

### Rating Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/ratings` | Submit/update rating | Normal User |

### Store Owner Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/stores/my-store` | Get own store data | Store Owner |

---

## 👤 User Roles

### System Administrator
- **Email**: `admin@storereview.com`
- **Password**: `Admin@123`
- **Permissions**: Full access to all features

### Normal User
- Create account via signup
- Browse and rate stores
- Update own ratings

### Store Owner
- Created by admin with store
- View store analytics
- See customer ratings

---

## 🔒 Security Features

- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcrypt with 12 salt rounds
- **CORS Protection**: Configured for specific origins
- **Helmet.js**: HTTP security headers
- **Input Validation**: Zod schemas on frontend and backend
- **SQL Injection Prevention**: Prisma ORM parameterized queries
- **XSS Protection**: React's built-in escaping

---

## 📝 Validation Rules

### User Registration
- **Name**: 20-60 characters
- **Email**: Valid email format
- **Password**: 8-16 chars, 1 uppercase, 1 special character
- **Address**: Max 400 characters

### Store Creation
- **Store Name**: 20-60 characters
- **Email**: Valid email format
- **Address**: Max 400 characters
- **Owner Name**: 20-60 characters
- **Owner Password**: Same as user password rules

### Rating Submission
- **Rating**: Integer between 1-5
- **Store ID**: Valid UUID

---

## 🎯 Key Features Implemented

✅ Complete authentication & authorization  
✅ Role-based access control (3 roles)  
✅ CRUD operations for users and stores  
✅ Star rating system (1-5)  
✅ Search and filter functionality  
✅ Pagination with sorting  
✅ Real-time data aggregation  
✅ Responsive design  
✅ Form validation (client & server)  
✅ Error handling & loading states  
✅ Toast notifications  
✅ Protected routes  
✅ Database seeding  
✅ Type-safe API with TypeScript  

---

## 🧪 Testing the Application

### Login as Admin
Email: admin@storereview.com
Password: Admin@123



### Create a Test Store
1. Login as admin
2. Go to "Manage Stores"
3. Click "Add Store"
4. Fill in store details and owner credentials

### Create a Normal User
1. Click "Sign up" on login page
2. Fill registration form
3. After signup, browse and rate stores

---

## 🚢 Production Deployment

### Backend Deployment (Railway/Render/Fly.io)

1. Set environment variables
2. Run migrations:
npx prisma migrate deploy


3. Build:
npm run build
npm start



### Frontend Deployment (Vercel/Netlify)

1. Set `VITE_API_URL` to production backend URL
2. Build:
npm run build


3. Deploy `dist` folder

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) - Beautiful UI components
- [Prisma](https://www.prisma.io/) - Next-generation ORM
- [TanStack Query](https://tanstack.com/query) - Powerful data synchronization
- [Neon](https://neon.tech/) - Serverless PostgreSQL

---


<p align="center">Made by Saad</p>