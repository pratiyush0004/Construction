# 🗄️ MongoDB Database Setup Guide

Complete guide for setting up MongoDB for the Construction Business Website.

---

## 📋 Table of Contents

1. [MongoDB Installation](#mongodb-installation)
2. [Database Structure](#database-structure)
3. [Collections Schema](#collections-schema)
4. [Running MongoDB](#running-mongodb)
5. [Database Operations](#database-operations)
6. [Seeding Database](#seeding-database)
7. [MongoDB Commands](#mongodb-commands)
8. [Troubleshooting](#troubleshooting)

---

## 📥 MongoDB Installation

### Windows Installation

1. **Download MongoDB**
   - Go to https://www.mongodb.com/try/download/community
   - Select version: 6.0 or later
   - Platform: Windows
   - Package: MSI
   - Click Download

2. **Install MongoDB**
   ```
   - Run the downloaded .msi file
   - Choose "Complete" installation
   - Install MongoDB as a Service (checked)
   - Install MongoDB Compass (GUI tool - optional but recommended)
   ```

3. **Verify Installation**
   ```bash
   # Open Command Prompt or PowerShell
   mongod --version
   mongo --version
   ```

4. **Start MongoDB Service** (if not auto-started)
   ```bash
   # Windows Services
   # Press Win + R, type: services.msc
   # Find "MongoDB Server" and start it
   ```

### Alternative: MongoDB Without Installation (Portable)

If you can't install, use MongoDB Atlas (cloud) - see [MongoDB Atlas Setup](#mongodb-atlas-setup) below.

---

## 🏗️ Database Structure

### Database Name
```
construction_business
```

### Collections (Tables)

1. **admins** - Admin user accounts
2. **inquiries** - Customer inquiries
3. **materials** - Building materials catalog
4. **services** - Construction services
5. **projects** - Portfolio projects

---

## 📊 Collections Schema

### 1. Admins Collection

```javascript
{
  _id: ObjectId,
  username: String (unique, required),
  password: String (hashed, required),
  createdAt: Date,
  updatedAt: Date
}
```

**Example Document:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "username": "admin",
  "password": "hash_of_admin123",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

---

### 2. Inquiries Collection

```javascript
{
  _id: ObjectId,
  name: String (required, min: 2),
  email: String (required, validated),
  phone: String (required, 10 digits),
  subject: String (required),
  message: String (required, min: 10),
  inquiryType: String (enum: ['general', 'service', 'material']),
  relatedItem: String (nullable),
  status: String (enum: ['new', 'contacted', 'resolved']),
  createdAt: Date,
  updatedAt: Date
}
```

**Example Document:**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "subject": "House Construction Inquiry",
  "message": "I need a 3BHK house constructed in Bangalore",
  "inquiryType": "general",
  "relatedItem": null,
  "status": "new",
  "createdAt": "2024-01-15T11:00:00.000Z",
  "updatedAt": "2024-01-15T11:00:00.000Z"
}
```

**Indexes:**
```javascript
db.inquiries.createIndex({ createdAt: -1 })
db.inquiries.createIndex({ status: 1 })
```

---

### 3. Materials Collection

```javascript
{
  _id: ObjectId,
  name: String (required, min: 2),
  category: String (enum: ['cement', 'bricks', 'sand', 'steel', 'aggregates', 'tiles', 'other']),
  description: String (required, min: 10),
  price: Number (required, min: 0),
  unit: String (enum: ['bag', 'ton', 'piece', 'sq.ft', 'cubic meter', 'kg']),
  image: String (URL),
  inStock: Boolean,
  featured: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

**Example Document:**
```json
{
  "_id": "507f1f77bcf86cd799439013",
  "name": "Portland Cement (OPC 53 Grade)",
  "category": "cement",
  "description": "High-quality cement suitable for all construction",
  "price": 350,
  "unit": "bag",
  "image": "https://via.placeholder.com/300x200?text=Cement",
  "inStock": true,
  "featured": true,
  "createdAt": "2024-01-15T09:00:00.000Z",
  "updatedAt": "2024-01-15T09:00:00.000Z"
}
```

**Indexes:**
```javascript
db.materials.createIndex({ category: 1 })
db.materials.createIndex({ featured: -1, createdAt: -1 })
```

---

### 4. Services Collection

```javascript
{
  _id: ObjectId,
  title: String (required, min: 3),
  description: String (required, min: 20),
  icon: String (emoji),
  features: Array of Strings,
  image: String (URL),
  active: Boolean,
  order: Number,
  createdAt: Date,
  updatedAt: Date
}
```

**Example Document:**
```json
{
  "_id": "507f1f77bcf86cd799439014",
  "title": "House Construction",
  "description": "Complete residential construction services",
  "icon": "🏠",
  "features": [
    "Foundation work",
    "Structural framing",
    "Roofing",
    "Interior finishing"
  ],
  "image": "https://via.placeholder.com/400x300?text=Service",
  "active": true,
  "order": 1,
  "createdAt": "2024-01-15T09:00:00.000Z",
  "updatedAt": "2024-01-15T09:00:00.000Z"
}
```

**Indexes:**
```javascript
db.services.createIndex({ order: 1 })
```

---

### 5. Projects Collection

```javascript
{
  _id: ObjectId,
  title: String (required, min: 3),
  description: String (required, min: 20),
  category: String (enum: ['residential', 'commercial', 'renovation', 'interior', 'other']),
  location: String (required),
  client: String,
  duration: String,
  completedDate: Date (required),
  images: Array of Strings (URLs),
  featured: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

**Example Document:**
```json
{
  "_id": "507f1f77bcf86cd799439015",
  "title": "Modern Residential Villa",
  "description": "Luxury 4-bedroom villa with contemporary design",
  "category": "residential",
  "location": "Bangalore, Karnataka",
  "client": "Mr. Sharma",
  "duration": "10 months",
  "completedDate": "2023-08-15T00:00:00.000Z",
  "images": [
    "https://via.placeholder.com/600x400?text=Villa"
  ],
  "featured": true,
  "createdAt": "2024-01-15T09:00:00.000Z",
  "updatedAt": "2024-01-15T09:00:00.000Z"
}
```

**Indexes:**
```javascript
db.projects.createIndex({ featured: -1, completedDate: -1 })
db.projects.createIndex({ category: 1 })
```

---

## 🚀 Running MongoDB

### Start MongoDB Server

**Windows:**
```bash
# MongoDB should auto-start as a service
# If not, run:
net start MongoDB

# Or manually:
mongod --dbpath "C:\data\db"
```

**Check if MongoDB is Running:**
```bash
# Method 1: Check services
services.msc
# Look for "MongoDB Server (MongoDB)"

# Method 2: Try connecting
mongosh
# or
mongo
```

---

## 💾 Database Operations

### Connect to MongoDB

```bash
# Using MongoDB Shell (mongosh)
mongosh

# Or legacy shell
mongo

# Connect to specific database
mongosh mongodb://localhost:27017/construction_business
```

### Create Database

```javascript
// Switch to database (creates if doesn't exist)
use construction_business

// Show current database
db

// Show all databases
show dbs
```

### View Collections

```javascript
// Show all collections
show collections

// Count documents in collection
db.materials.countDocuments()

// View all documents
db.materials.find()

// View with pretty formatting
db.materials.find().pretty()
```

---

## 🌱 Seeding Database

### Using the Seed Script

```bash
# Navigate to backend folder
cd backend

# Run seed script
npm run seed
```

**What the seed script does:**
1. Clears existing data in all collections
2. Creates admin user (username: admin, password: admin123)
3. Adds 4 sample services
4. Adds 6 sample materials
5. Adds 3 sample projects

### Manual Seeding via MongoDB Shell

```javascript
// Connect to database
use construction_business

// Insert admin
db.admins.insertOne({
  username: "admin",
  password: "hashed_password_here",
  createdAt: new Date(),
  updatedAt: new Date()
})

// Insert material
db.materials.insertOne({
  name: "Portland Cement",
  category: "cement",
  description: "High quality cement",
  price: 350,
  unit: "bag",
  inStock: true,
  featured: true,
  createdAt: new Date(),
  updatedAt: new Date()
})

// Verify insertion
db.materials.find().pretty()
```

---

## 🔍 MongoDB Commands Reference

### Basic CRUD Operations

#### Create (Insert)
```javascript
// Insert one document
db.materials.insertOne({
  name: "Steel Bars",
  category: "steel",
  price: 55,
  unit: "kg"
})

// Insert multiple documents
db.materials.insertMany([
  { name: "Item 1", category: "cement", price: 100 },
  { name: "Item 2", category: "bricks", price: 200 }
])
```

#### Read (Find)
```javascript
// Find all
db.materials.find()

// Find with filter
db.materials.find({ category: "cement" })

// Find one
db.materials.findOne({ name: "Portland Cement" })

// Find with conditions
db.materials.find({ price: { $gt: 100 } })  // price > 100
db.materials.find({ inStock: true })

// Find with multiple conditions
db.materials.find({
  category: "cement",
  price: { $lte: 400 }  // price <= 400
})

// Projection (select specific fields)
db.materials.find({}, { name: 1, price: 1 })  // Only show name and price

// Sort
db.materials.find().sort({ price: -1 })  // Descending
db.materials.find().sort({ name: 1 })    // Ascending

// Limit
db.materials.find().limit(5)

// Skip (for pagination)
db.materials.find().skip(10).limit(5)
```

#### Update
```javascript
// Update one document
db.materials.updateOne(
  { name: "Portland Cement" },
  { $set: { price: 360 } }
)

// Update multiple documents
db.materials.updateMany(
  { category: "cement" },
  { $set: { inStock: true } }
)

// Increment value
db.materials.updateOne(
  { name: "Steel Bars" },
  { $inc: { price: 5 } }  // Increase price by 5
)

// Add to array
db.services.updateOne(
  { title: "House Construction" },
  { $push: { features: "New feature" } }
)
```

#### Delete
```javascript
// Delete one document
db.materials.deleteOne({ name: "Old Item" })

// Delete multiple documents
db.materials.deleteMany({ inStock: false })

// Delete all documents (keep collection)
db.materials.deleteMany({})
```

### Advanced Queries

```javascript
// Count documents
db.materials.countDocuments()
db.materials.countDocuments({ category: "cement" })

// Distinct values
db.materials.distinct("category")

// Aggregation (group by)
db.materials.aggregate([
  {
    $group: {
      _id: "$category",
      avgPrice: { $avg: "$price" },
      count: { $sum: 1 }
    }
  }
])

// Text search (requires text index)
db.materials.find({ $text: { $search: "cement" } })
```

### Index Operations

```javascript
// Create index
db.materials.createIndex({ category: 1 })
db.materials.createIndex({ name: "text" })  // Text index

// View indexes
db.materials.getIndexes()

// Drop index
db.materials.dropIndex("category_1")
```

---

## 🌐 MongoDB Atlas Setup (Cloud Database)

If you can't install MongoDB locally, use MongoDB Atlas (free tier):

### Step 1: Create Account
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up for free account
3. Create a free cluster (M0 Sandbox)

### Step 2: Configure Access
1. **Database Access**: Create a database user
   - Username: `dbuser`
   - Password: (choose strong password)
   - Database User Privileges: Read and write to any database

2. **Network Access**: Add IP Address
   - Click "Add IP Address"
   - Choose "Allow Access from Anywhere" (0.0.0.0/0)
   - For production, use specific IPs only

### Step 3: Get Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy connection string:
   ```
   mongodb+srv://dbuser:<password>@cluster0.xxxxx.mongodb.net/construction_business?retryWrites=true&w=majority
   ```
4. Replace `<password>` with your actual password

### Step 4: Update Backend .env
```env
MONGODB_URI=mongodb+srv://dbuser:yourpassword@cluster0.xxxxx.mongodb.net/construction_business?retryWrites=true&w=majority
```

---

## 🔧 Troubleshooting

### Problem: "MongoDB service not starting"
**Solution:**
```bash
# Check if port 27017 is in use
netstat -ano | findstr :27017

# Try starting with different port
mongod --port 27018

# Check logs
# Windows: C:\Program Files\MongoDB\Server\6.0\log\mongod.log
```

### Problem: "Connection refused"
**Solution:**
1. Ensure MongoDB service is running
2. Check firewall settings
3. Verify connection string in `.env` file

### Problem: "Authentication failed"
**Solution:**
```javascript
// MongoDB without authentication (development only)
mongodb://localhost:27017/construction_business

// With authentication
mongodb://username:password@localhost:27017/construction_business
```

### Problem: "Database not found"
**Solution:**
- Databases are created automatically when you insert first document
- Run the seed script: `npm run seed`

---

## 📊 Database Statistics

### View Database Stats
```javascript
// Database statistics
db.stats()

// Collection statistics
db.materials.stats()

// Storage size
db.materials.dataSize()
```

### Sample Output
```javascript
{
  "db": "construction_business",
  "collections": 5,
  "views": 0,
  "objects": 18,      // Total documents
  "avgObjSize": 256,  // Average document size
  "dataSize": 4608,   // Total data size
  "storageSize": 32768,
  "indexes": 8,
  "indexSize": 65536
}
```

---

## ✅ Verification Checklist

After setup, verify:

- [ ] MongoDB service is running
- [ ] Can connect via `mongosh` or `mongo`
- [ ] Database `construction_business` exists
- [ ] All 5 collections exist
- [ ] Seed data is loaded (run `npm run seed`)
- [ ] Backend connects successfully (`npm start` in backend folder)
- [ ] No connection errors in console

---

## 📚 Additional Resources

- [MongoDB Official Documentation](https://docs.mongodb.com/)
- [MongoDB University (Free Courses)](https://university.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [MongoDB Compass (GUI)](https://www.mongodb.com/products/compass)

---

## 🎓 Key MongoDB Concepts Used

1. **Collections**: Similar to tables in SQL
2. **Documents**: JSON-like data (BSON)
3. **ObjectId**: Unique identifier (_id)
4. **Indexes**: For faster queries
5. **CRUD Operations**: Create, Read, Update, Delete
6. **Aggregation**: Data processing pipeline
7. **Schema Validation**: Using Mongoose schemas

---

**🎉 Your MongoDB database is now ready for the Construction Business Website!**
