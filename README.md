# 🏗️ Construction & Building Materials Trading Website

A **complete full-stack web application** for a civil contractor and building materials trading business. This project serves as both a real-world client solution and a comprehensive portfolio/college project.

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Environment Variables](#environment-variables)
- [Demo Credentials](#demo-credentials)
- [Screenshots](#screenshots)
- [Future Enhancements](#future-enhancements)
- [License](#license)

---

## 🎯 About

BuildPro is a professional website designed for a construction contractor who also trades in building materials. The platform enables:

1. **Digital Marketing** - Showcase construction services and completed projects
2. **Lead Generation** - Collect inquiries from potential clients
3. **Materials Trading** - Display building materials catalog with inquiry system
4. **Admin Management** - Complete dashboard for managing content and inquiries

---

## ✨ Features

### Public Features
- 🏠 **Home Page** - Hero section, services overview, featured projects
- 📖 **About Us** - Company information, mission, vision, values
- 🛠️ **Services** - Detailed list of construction services
- 🏗️ **Projects Portfolio** - Showcase of completed projects with filters
- 🧱 **Building Materials** - Catalog with categories, pricing, and inquiries
- 📞 **Contact Form** - Multi-field inquiry submission with validation

### Admin Features
- 🔐 **Secure Login** - Session-based authentication
- 📊 **Dashboard** - Overview statistics and data management
- 📬 **Inquiry Management** - View and manage all inquiries
- ➕ **CRUD Operations** - Add, edit, delete materials, services, and projects
- 📈 **Real-time Updates** - Dynamic content management

---

## 🛠️ Tech Stack

### Frontend
- **React.js** (v18.2.0) - UI library with functional components and hooks
- **React Router** (v6.15.0) - Client-side routing
- **Axios** (v1.5.0) - HTTP client for API calls
- **Plain CSS** - Custom styling with CSS variables and animations

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** (v4.18.2) - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** (v7.5.0) - MongoDB ODM
- **Express Session** (v1.17.3) - Session management
- **CORS** (v2.8.5) - Cross-origin resource sharing
- **dotenv** (v16.3.1) - Environment variable management

### Security
- Password hashing using Node.js crypto module
- Session-based authentication
- Input validation and sanitization
- Protected admin routes

---

## 📁 Project Structure

```
construction/
│
├── backend/                    # Backend API
│   ├── config/                 # Configuration files
│   │   ├── db.js               # MongoDB connection
│   │   └── env.js              # Environment variables
│   ├── controllers/            # Request handlers
│   │   ├── authController.js
│   │   ├── inquiryController.js
│   │   ├── materialController.js
│   │   ├── serviceController.js
│   │   └── projectController.js
│   ├── data/                   # Seed data
│   │   └── seedData.js
│   ├── middleware/             # Custom middleware
│   │   ├── authMiddleware.js
│   │   ├── errorHandler.js
│   │   └── validation.js
│   ├── models/                 # Mongoose schemas
│   │   ├── Admin.js
│   │   ├── Inquiry.js
│   │   ├── Material.js
│   │   ├── Service.js
│   │   └── Project.js
│   ├── routes/                 # API routes
│   │   ├── authRoutes.js
│   │   ├── inquiryRoutes.js
│   │   ├── materialRoutes.js
│   │   ├── serviceRoutes.js
│   │   └── projectRoutes.js
│   ├── .env.example            # Environment variables template
│   ├── .gitignore
│   ├── app.js                  # Express app configuration
│   ├── package.json
│   └── server.js               # Server entry point
│
├── frontend/                   # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   │   ├── Button.js
│   │   │   ├── Card.js
│   │   │   ├── Footer.js
│   │   │   ├── FormInput.js
│   │   │   ├── Header.js
│   │   │   ├── LoadingSpinner.js
│   │   │   └── Modal.js
│   │   ├── pages/              # Page components
│   │   │   ├── About.js
│   │   │   ├── AdminDashboard.js
│   │   │   ├── AdminLogin.js
│   │   │   ├── Contact.js
│   │   │   ├── Home.js
│   │   │   ├── Materials.js
│   │   │   ├── Projects.js
│   │   │   └── Services.js
│   │   ├── services/           # API service layer
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── inquiryService.js
│   │   │   ├── materialService.js
│   │   │   ├── projectService.js
│   │   │   └── serviceService.js
│   │   ├── App.js              # Main app component
│   │   ├── index.css           # Global styles
│   │   └── index.js            # App entry point
│   ├── .gitignore
│   └── package.json
│
├── API_DOCUMENTATION.md        # Detailed API documentation
├── DEPLOYMENT.md               # Deployment guide
├── FUTURE_SCOPE.md             # Future enhancements
└── README.md                   # This file
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn
- Git

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd construction
```

### Step 2: Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Edit .env file with your configuration
# At minimum, set your MONGODB_URI
```

### Step 3: Frontend Setup
```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install
```

### Step 4: MongoDB Setup

**Option 1: Automated Setup (Recommended)**
```bash
# Run the automated setup script
setup-mongodb.bat
```

**Option 2: Manual Setup**
```bash
# 1. Install MongoDB (if not installed)
# Download from: https://www.mongodb.com/try/download/community

# 2. Start MongoDB service
net start MongoDB

# 3. Verify MongoDB is running
mongosh

# 4. Seed the database with initial data
cd backend
npm run seed
```

**For detailed MongoDB setup instructions, see:** [MONGODB_SETUP.md](./MONGODB_SETUP.md)

**For database schema details, see:** [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)

---

## ▶️ Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm start
# Backend runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
# Frontend runs on http://localhost:3000
```

The application will automatically open in your browser at `http://localhost:3000`

---

## 🔑 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/construction_business
SESSION_SECRET=your_secret_key_here
FRONTEND_URL=http://localhost:3000
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

### Frontend (optional .env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 👤 Demo Credentials

**Admin Login:**
- Username: `admin`
- Password: `admin123`

Access admin dashboard at: `http://localhost:3000/admin/login`

---

## 📡 API Endpoints

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed endpoint documentation.

### Quick Reference:
- `POST /api/auth/login` - Admin login
- `GET /api/services` - Get all services
- `GET /api/materials` - Get all materials
- `GET /api/projects` - Get all projects
- `POST /api/inquiries` - Submit inquiry
- And more...

---

## 📸 Screenshots

*(Add screenshots of your application here)*

---

## 🎓 Technology Constraints

This project strictly adheres to the following technology stack (as per academic requirements):
- ✅ Node.js, Express.js, MongoDB
- ✅ HTTP Module, fs module, URL Module
- ✅ JSON, Streams, Sessions
- ✅ React.js (Functional Components + Hooks)
- ✅ React Router, Axios
- ❌ No Next.js, NestJS, Firebase, SQL databases, ORMs (Prisma/Sequelize), GraphQL

---

## 🚀 Future Enhancements

See [FUTURE_SCOPE.md](./FUTURE_SCOPE.md) for detailed future enhancements.

Quick list:
- Image upload functionality
- Email notifications
- Payment gateway integration
- Advanced analytics
- Mobile app
- Multi-language support

---

## 📝 License

MIT License - feel free to use this project for learning and portfolio purposes.

---

## 👨‍💻 Author

Created as a full-stack portfolio project for academic and real-world client use.

---

## 🤝 Contributing

This is an academic project, but suggestions and improvements are welcome!

---

## 📞 Support

For any queries or issues:
- Create an issue in the repository
- Contact: [Your Email]

---

**⭐ If you found this project helpful, please give it a star!**
