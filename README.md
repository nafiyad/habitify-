# 🎯 Habitify - Modern Habit Tracker

A beautiful, accessible MERN stack application for tracking daily habits, building streaks, and visualizing progress.

[![Stack](https://img.shields.io/badge/Stack-MERN-green)](https://github.com/nafiyad/habitify-)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org)

---

## ✨ Features

### 🎨 Beautiful UI
- **Modern Design** - Clean, professional interface with Tailwind CSS
- **Dark Mode** - Seamless theme switching for comfortable viewing
- **Responsive** - Works perfectly on mobile, tablet, and desktop
- **Achievements** - Professional card-based achievement system with category filters

### 📊 Comprehensive Tracking
- **Habit Management** - Create, edit, and delete habits with custom icons and categories
- **Streak Tracking** - Monitor current and longest streaks for each habit
- **Weekly Charts** - Visualize your progress with Chart.js powered graphs
- **Heatmap Calendar** - GitHub-style activity calendar showing your consistency
- **Dashboard Stats** - Real-time statistics on your habit completion

### 🔐 Secure & Accessible
- **JWT Authentication** - Secure user authentication and authorization
- **Password Encryption** - Bcrypt hashing with 10 salt rounds
- **WCAG 2.1 AA Compliant** - Full keyboard navigation and screen reader support
- **Protected Routes** - Client-side and server-side route protection
- **Security Headers** - Helmet.js, CORS, rate limiting, and NoSQL injection prevention

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/) (local installation or Atlas account)
- [Git](https://git-scm.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/nafiyad/habitify-.git
   cd habitify-
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```
   
   Create a `.env` file in the `backend` directory:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRE=7d
   CLIENT_URL=http://localhost:5173
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```
   
   Create a `.env` file in the `frontend` directory:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Run the Application**

   **Terminal 1 - Backend:**
   ```bash
   cd backend
   npm run dev
   ```

   **Terminal 2 - Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

5. **Open your browser**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000/api

---

## 📁 Project Structure

```
habitify/
├── backend/
│   ├── config/              # Database configuration
│   ├── controllers/         # Route logic & business logic
│   ├── middleware/          # Authentication & error handling
│   ├── models/              # MongoDB schemas (User, Habit, Achievement)
│   ├── routes/              # API route definitions
│   ├── utils/               # Validation schemas & helpers
│   └── server.js            # Express app entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   │   ├── Auth/        # Login, Register, Protected routes
│   │   │   ├── Common/      # Buttons, Inputs, Modals, Spinners
│   │   │   ├── Dashboard/   # Stats, Charts, Achievements
│   │   │   ├── Habits/      # Habit cards, Habit forms
│   │   │   └── Layout/      # Navigation, Layout wrapper
│   │   ├── context/         # React Context (Auth, Theme)
│   │   ├── pages/           # Page-level components
│   │   ├── services/        # API client (Axios)
│   │   └── utils/           # Constants, helpers
│   ├── index.html
│   ├── vite.config.js       # Vite configuration
│   └── tailwind.config.js   # Tailwind CSS configuration
│
├── .gitignore
├── render.yaml              # Render deployment config
└── README.md
```

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | ❌ |
| POST | `/api/auth/login` | Login user | ❌ |
| GET | `/api/auth/me` | Get current user | ✅ |

### Habits
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/habits` | Get all user habits | ✅ |
| POST | `/api/habits` | Create new habit | ✅ |
| GET | `/api/habits/:id` | Get single habit | ✅ |
| PUT | `/api/habits/:id` | Update habit | ✅ |
| DELETE | `/api/habits/:id` | Delete habit | ✅ |
| PATCH | `/api/habits/:id/complete` | Mark habit complete | ✅ |
| GET | `/api/habits/stats` | Get dashboard stats | ✅ |

### Achievements
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/achievements` | Get user achievements | ✅ |

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| **React 18** | UI library with hooks |
| **Vite** | Fast build tool & dev server |
| **Tailwind CSS** | Utility-first CSS framework |
| **React Router v6** | Client-side routing |
| **Context API** | State management |
| **Axios** | HTTP client |
| **Chart.js** | Data visualization |
| **Lucide React** | Icon library |
| **date-fns** | Date manipulation |

### Backend
| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime |
| **Express.js** | Web framework |
| **MongoDB** | NoSQL database |
| **Mongoose** | MongoDB ODM |
| **JWT** | Authentication tokens |
| **Bcrypt** | Password hashing |
| **Joi** | Schema validation |
| **Helmet** | Security headers |
| **CORS** | Cross-origin resource sharing |

---

## 🌐 Deployment

### Recommended Free Stack

| Service | Purpose | Free Tier |
|---------|---------|-----------|
| **Vercel** | Frontend hosting | 100 GB bandwidth |
| **Render** | Backend hosting | 750 hours/month |
| **MongoDB Atlas** | Database | 512 MB storage |

### Quick Deploy

1. **Database (MongoDB Atlas)**
   - Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Create free M0 cluster
   - Get connection string

2. **Backend (Render)**
   - Sign up at [render.com](https://render.com)
   - Create new Web Service from GitHub
   - Set environment variables
   - Deploy automatically

3. **Frontend (Vercel)**
   - Sign up at [vercel.com](https://vercel.com)
   - Import GitHub repository
   - Set `VITE_API_URL` environment variable
   - Deploy with one click

### Environment Variables

**Backend (Render):**
```env
NODE_ENV=production
PORT=10000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_random_string
JWT_EXPIRE=7d
CLIENT_URL=https://your-frontend.vercel.app
```

**Frontend (Vercel):**
```env
VITE_API_URL=https://your-backend.onrender.com/api
```

---

## 🔒 Security

- ✅ Password hashing with bcrypt (10 salt rounds)
- ✅ JWT token-based authentication with secure httpOnly cookies
- ✅ Protected API routes with middleware
- ✅ Input validation and sanitization with Joi
- ✅ NoSQL injection prevention with express-mongo-sanitize
- ✅ Rate limiting (100 requests per 15 minutes)
- ✅ Security headers with Helmet.js
- ✅ CORS configuration for specific origins

---

## ♿ Accessibility

- ✅ WCAG 2.1 AA compliant
- ✅ Semantic HTML structure
- ✅ ARIA labels and roles
- ✅ Keyboard navigation support (Tab, Enter, Escape)
- ✅ Focus indicators on all interactive elements
- ✅ Screen reader announcements
- ✅ High contrast ratios (≥ 4.5:1)
- ✅ Skip to main content link

---

## 📸 Screenshots

> Add screenshots of your application here after deployment

---

## 🗺️ Roadmap

- [ ] Mobile app (React Native)
- [ ] Social features (friends, sharing)
- [ ] Habit templates library
- [ ] Advanced analytics
- [ ] Habit reminders/notifications
- [ ] Export data (CSV, PDF)
- [ ] Multiple habit frequencies (weekly, monthly)
- [ ] Habit notes and reflections

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit** your changes
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push** to the branch
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open** a Pull Request

### Contribution Guidelines
- Follow existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Nafiyad**
- GitHub: [@nafiyad](https://github.com/nafiyad)
- Project: [habitify-](https://github.com/nafiyad/habitify-)

---

## 🙏 Acknowledgments

- [React Documentation](https://react.dev) - Excellent React resources
- [Express.js](https://expressjs.com) - Minimal and flexible Node.js framework
- [MongoDB](https://www.mongodb.com) - Modern database for modern applications
- [Tailwind CSS](https://tailwindcss.com) - Beautiful utility-first CSS
- [Chart.js](https://www.chartjs.org) - Simple yet flexible charting library

---

## 📧 Support

If you have any questions or run into issues, please [open an issue](https://github.com/nafiyad/habitify-/issues) on GitHub.

---

<div align="center">

**Built with ❤️ using the MERN stack**

⭐ Star this repo if you find it helpful!

</div>
