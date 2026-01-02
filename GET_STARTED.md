# 🚀 Quick Start - Now that MongoDB is Installed

Follow these steps to get your application running:

---

## Step 1: Verify MongoDB Installation

Run this verification script:
```bash
verify-mongodb.bat
```

Or manually check:
```bash
mongod --version
mongo --version
```

---

## Step 2: Ensure MongoDB is Running

### Option A: Check Windows Services
1. Press `Win + R`
2. Type: `services.msc`
3. Find "MongoDB Server" 
4. Status should be "Running"
5. If not, right-click → Start

### Option B: Start from Command Line
```bash
net start MongoDB
```

---

## Step 3: Install Backend Dependencies

```bash
cd C:\Users\Acer\Desktop\construction\backend
npm install
```

Wait for installation to complete...

---

## Step 4: Create .env File (if not exists)

Ensure `backend\.env` file exists with:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/construction_business
SESSION_SECRET=your_secret_key_here_change_in_production
FRONTEND_URL=http://localhost:3000
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

---

## Step 5: Seed the Database

```bash
npm run seed
```

You should see:
```
✅ MongoDB Connected: localhost
🌱 Starting database seeding...
✅ Admin created: admin
✅ 4 services created
✅ 6 materials created
✅ 3 projects created
🎉 Database seeded successfully!
```

---

## Step 6: Start Backend Server

```bash
npm start
```

You should see:
```
🚀 ============================================
🏗️  Construction Business API Server
🚀 ============================================
📡 Server running on port: 5000
✅ MongoDB Connected: localhost
```

**Keep this terminal window open!**

---

## Step 7: Install Frontend Dependencies

Open a **NEW** terminal window:
```bash
cd C:\Users\Acer\Desktop\construction\frontend
npm install
```

---

## Step 8: Start Frontend

In the same frontend terminal:
```bash
npm start
```

Browser should automatically open at: **http://localhost:3000**

If not, manually navigate to: http://localhost:3000

---

## Step 9: Test the Application

### Public Pages:
- Home: http://localhost:3000
- About: http://localhost:3000/about
- Services: http://localhost:3000/services
- Projects: http://localhost:3000/projects
- Materials: http://localhost:3000/materials
- Contact: http://localhost:3000/contact

### Admin Dashboard:
- Login: http://localhost:3000/admin/login
  - Username: `admin`
  - Password: `admin123`
- Dashboard: http://localhost:3000/admin/dashboard

---

## Step 10: View Your Database

### Option A: MongoDB Shell
```bash
mongosh
use construction_business
show collections
db.materials.find()
```

### Option B: MongoDB Compass (GUI)
1. Open MongoDB Compass (comes with MongoDB installation)
2. Connect to: `mongodb://localhost:27017`
3. Select database: `construction_business`
4. Browse collections visually

---

## ✅ Verification Checklist

- [ ] MongoDB service is running
- [ ] Backend dependencies installed (`npm install`)
- [ ] Database seeded (`npm run seed`)
- [ ] Backend server running on port 5000
- [ ] Frontend dependencies installed
- [ ] Frontend running on port 3000
- [ ] Can access http://localhost:3000
- [ ] Can login to admin dashboard

---

## 🔧 Common Issues & Solutions

### Issue: "Cannot connect to MongoDB"
**Solution:**
```bash
# Check if MongoDB service is running
sc query MongoDB

# If not running, start it
net start MongoDB
```

### Issue: "Port 5000 is already in use"
**Solution:**
```bash
# Find what's using the port
netstat -ano | findstr :5000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F

# Or change port in backend/.env
PORT=5001
```

### Issue: "npm install failed"
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rmdir /s /q node_modules
del package-lock.json

# Try again
npm install
```

### Issue: "Module not found"
**Solution:**
```bash
# Make sure you're in the correct directory
cd backend  # for backend issues
cd frontend # for frontend issues

# Reinstall dependencies
npm install
```

---

## 🎯 You're All Set!

Your full-stack construction business website is now running locally!

**What's Working:**
- ✅ Backend API (Node.js + Express + MongoDB)
- ✅ Frontend (React.js)
- ✅ Database with seed data
- ✅ Admin dashboard
- ✅ All CRUD operations

**Next Steps:**
1. Explore all pages
2. Test inquiry submission
3. Login to admin dashboard
4. Try adding/editing materials
5. View inquiries in admin panel

---

## 📱 Access URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:5000 |
| Admin Login | http://localhost:3000/admin/login |
| API Health | http://localhost:5000 |

---

**Need Help?** 
- Check MONGODB_SETUP.md for detailed MongoDB instructions
- Check README.md for complete project documentation
- Check API_DOCUMENTATION.md for API endpoints reference

**Enjoy your construction business website! 🏗️**
