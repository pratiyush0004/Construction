# Quick Start Guide - MongoDB Atlas Setup

## ✅ No Installation Required - Use Cloud Database

Since MongoDB is not installed locally, we'll use **MongoDB Atlas** (free cloud database).

---

## Step-by-Step Setup (5 minutes)

### Step 1: Create MongoDB Atlas Account

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up with:
   - Email address, OR
   - Google account, OR
   - GitHub account
3. Choose **FREE** tier (M0 Sandbox)

---

### Step 2: Create a Cluster

1. After login, click **"Build a Database"** or **"Create"**
2. Choose **FREE** tier (M0)
3. Select:
   - **Cloud Provider:** AWS (recommended)
   - **Region:** Choose closest to you (e.g., Mumbai for India)
4. **Cluster Name:** Keep default or name it `construction-cluster`
5. Click **"Create"** (takes 3-5 minutes)

---

### Step 3: Create Database User

1. You'll see a **"Security Quickstart"** screen
2. **Authentication Method:** Username and Password
3. Create credentials:
   ```
   Username: dbuser
   Password: (choose a strong password - save it!)
   ```
4. Click **"Create User"**

**⚠️ IMPORTANT:** Save your password somewhere safe!

---

### Step 4: Set Network Access

1. Still on Security Quickstart screen
2. Under **"Where would you like to connect from?"**
3. Choose **"My Local Environment"**
4. Click **"Add My Current IP Address"**
5. For development, you can also click **"Allow Access from Anywhere"**
   - IP: `0.0.0.0/0`
   - Description: `Allow all`
6. Click **"Finish and Close"**

---

### Step 5: Get Connection String

1. Click **"Connect"** on your cluster
2. Choose **"Connect your application"**
3. **Driver:** Node.js
4. **Version:** 5.5 or later
5. Copy the connection string (looks like this):
   ```
   mongodb+srv://dbuser:<password>@construction-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

---

### Step 6: Update Your Project

1. **Open:** `C:\Users\Acer\Desktop\construction\backend\.env`
2. **Find the line:**
   ```
   MONGODB_URI=mongodb://localhost:27017/construction_business
   ```
3. **Replace with your Atlas connection string:**
   ```
   MONGODB_URI=mongodb+srv://dbuser:YOUR_PASSWORD_HERE@construction-cluster.xxxxx.mongodb.net/construction_business?retryWrites=true&w=majority
   ```
4. **Replace `<password>` with your actual password**
5. **Add `/construction_business` before the `?` in the URL**

**Example:**
```env
MONGODB_URI=mongodb+srv://dbuser:MyPass123@construction-cluster.abc123.mongodb.net/construction_business?retryWrites=true&w=majority
```

---

### Step 7: Install Backend Dependencies

```bash
cd C:\Users\Acer\Desktop\construction\backend
npm install
```

---

### Step 8: Seed the Database

```bash
npm run seed
```

You should see:
```
✅ MongoDB Connected: construction-cluster-shard...
✅ Database seeded successfully!
📝 Login credentials:
   Username: admin
   Password: admin123
```

---

### Step 9: Start Backend Server

```bash
npm start
```

You should see:
```
🚀 ============================================
🏗️  Construction Business API Server
🚀 ============================================
📡 Server running on port: 5000
✅ MongoDB Connected: ...
```

---

### Step 10: Start Frontend

Open **NEW** terminal:
```bash
cd C:\Users\Acer\Desktop\construction\frontend
npm install
npm start
```

Browser should open automatically at: http://localhost:3000

---

## ✅ Verification

1. **Frontend:** http://localhost:3000
2. **Backend:** http://localhost:5000
3. **Test Admin Login:**
   - Go to: http://localhost:3000/admin/login
   - Username: `admin`
   - Password: `admin123`

---

## 📊 View Your Database (Optional)

### Option A: MongoDB Atlas Web Interface
1. Go to your Atlas dashboard
2. Click **"Browse Collections"**
3. You'll see your database: `construction_business`
4. 5 collections: admins, inquiries, materials, services, projects

### Option B: MongoDB Compass (Desktop App)
1. Download: https://www.mongodb.com/try/download/compass
2. Install and open
3. Paste your connection string
4. Click **"Connect"**

---

## 🔧 Troubleshooting

### Error: "MongoServerError: bad auth"
- Check your password in `.env` file
- Make sure there are no special characters causing issues
- Try resetting password in Atlas dashboard

### Error: "Could not connect to any servers"
- Check your IP is whitelisted in Atlas
- Verify internet connection
- Wait a few minutes for cluster to finish initialization

### Error: "MONGODB_URI is not defined"
- Make sure `.env` file exists in `backend` folder
- Verify `MONGODB_URI` line is correct
- No spaces around the `=` sign

---

## 💰 Cost

- **FREE** tier (M0 Sandbox)
- 512 MB storage
- Shared RAM
- No credit card required
- Perfect for development and small projects

---

## 🎉 You're Done!

Your application is now using a cloud MongoDB database!

**Advantages:**
✅ No local installation needed
✅ Accessible from anywhere
✅ Free tier available
✅ Automatic backups
✅ Easy to scale
✅ Production-ready

---

## Next Steps

1. Test all features on the website
2. Try creating materials, services from admin dashboard
3. Submit test inquiries from contact form
4. View everything in MongoDB Atlas dashboard

---

**Need Help?** Check the main MONGODB_SETUP.md file for more details!
