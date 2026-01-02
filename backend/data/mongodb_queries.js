/**
 * MongoDB Query Reference for Construction Business Database
 * 
 * This file contains MongoDB shell commands for reference.
 * These commands should be run in MongoDB shell (mongosh) or MongoDB Compass.
 * 
 * To use these queries:
 * 1. Open MongoDB shell: mongosh
 * 2. Switch to database: use construction_business
 * 3. Copy and paste the commands below
 */

/* ========================================
   CONNECT TO DATABASE
   ======================================== */

// In MongoDB shell, run:
// use construction_business


/* ========================================
   1. ADMINS COLLECTION - Authentication
   ======================================== */

// Create admin user
/*
db.admins.insertOne({
  username: "admin",
  password: "hashed_password_using_crypto",
  createdAt: new Date(),
  updatedAt: new Date()
})
*/

// Find admin by username
// db.admins.findOne({ username: "admin" })

// Update admin password
/*
db.admins.updateOne(
  { username: "admin" },
  { $set: { password: "new_hashed_password", updatedAt: new Date() } }
)
*/


/* ========================================
   2. INQUIRIES COLLECTION - Customer Inquiries
   ======================================== */

// Insert inquiry
/*
db.inquiries.insertOne({
  name: "John Doe",
  email: "john@example.com",
  phone: "9876543210",
  subject: "House Construction Inquiry",
  message: "I need a 3BHK house constructed",
  inquiryType: "general",
  relatedItem: null,
  status: "new",
  createdAt: new Date(),
  updatedAt: new Date()
})
*/

// Find all inquiries (sorted by date)
// db.inquiries.find().sort({ createdAt: -1 })

// Find inquiries by status
// db.inquiries.find({ status: "new" })

// Find inquiries by type
// db.inquiries.find({ inquiryType: "material" })

// Update inquiry status
/*
db.inquiries.updateOne(
  { _id: ObjectId("your_inquiry_id") },
  { $set: { status: "contacted", updatedAt: new Date() } }
)
*/

// Count new inquiries
// db.inquiries.countDocuments({ status: "new" })

// Delete old inquiries (older than 6 months)
/*
db.inquiries.deleteMany({
  createdAt: { $lt: new Date(Date.now() - 6 * 30 * 24 * 60 * 60 * 1000) }
})
*/

// Create indexes for performance
// db.inquiries.createIndex({ createdAt: -1 })
// db.inquiries.createIndex({ status: 1 })
// db.inquiries.createIndex({ inquiryType: 1 })


/* ========================================
   3. MATERIALS COLLECTION - Building Materials
   ======================================== */

// Insert material
/*
db.materials.insertOne({
  name: "Portland Cement (OPC 53 Grade)",
  category: "cement",
  description: "High-quality Ordinary Portland Cement",
  price: 350,
  unit: "bag",
  image: "https://via.placeholder.com/300x200?text=Cement",
  inStock: true,
  featured: true,
  createdAt: new Date(),
  updatedAt: new Date()
})
*/

// Find all materials
// db.materials.find()

// Find materials by category
// db.materials.find({ category: "cement" })

// Find in-stock materials
// db.materials.find({ inStock: true })

// Find featured materials
// db.materials.find({ featured: true }).sort({ createdAt: -1 })

// Find materials by price range
// db.materials.find({ price: { $gte: 100, $lte: 500 } })

// Update material price
/*
db.materials.updateOne(
  { name: "Portland Cement (OPC 53 Grade)" },
  { $set: { price: 360, updatedAt: new Date() } }
)
*/

// Mark material out of stock
/*
db.materials.updateOne(
  { _id: ObjectId("material_id") },
  { $set: { inStock: false, updatedAt: new Date() } }
)
*/

// Delete material
// db.materials.deleteOne({ _id: ObjectId("material_id") })

// Get distinct categories
// db.materials.distinct("category")

// Count materials by category
/*
db.materials.aggregate([
  {
    $group: {
      _id: "$category",
      count: { $sum: 1 },
      avgPrice: { $avg: "$price" }
    }
  }
])
*/

// Create indexes
// db.materials.createIndex({ category: 1 })
// db.materials.createIndex({ featured: -1, createdAt: -1 })
// db.materials.createIndex({ name: "text", description: "text" })


/* ========================================
   4. SERVICES COLLECTION - Construction Services
   ======================================== */

// Insert service
/*
db.services.insertOne({
  title: "House Construction",
  description: "Complete residential construction services",
  icon: "🏠",
  features: [
    "Foundation work",
    "Structural framing",
    "Roofing",
    "Interior finishing"
  ],
  image: "https://via.placeholder.com/400x300?text=Service",
  active: true,
  order: 1,
  createdAt: new Date(),
  updatedAt: new Date()
})
*/

// Find all active services
// db.services.find({ active: true }).sort({ order: 1 })

// Update service
/*
db.services.updateOne(
  { title: "House Construction" },
  { $set: { description: "Updated description", updatedAt: new Date() } }
)
*/

// Add feature to service
/*
db.services.updateOne(
  { title: "House Construction" },
  { $push: { features: "Electrical & plumbing" } }
)
*/

// Remove feature from service
/*
db.services.updateOne(
  { title: "House Construction" },
  { $pull: { features: "Old feature" } }
)
*/

// Deactivate service
/*
db.services.updateOne(
  { _id: ObjectId("service_id") },
  { $set: { active: false, updatedAt: new Date() } }
)
*/

// Create index
// db.services.createIndex({ order: 1 })


/* ========================================
   5. PROJECTS COLLECTION - Portfolio Projects
   ======================================== */

// Insert project
/*
db.projects.insertOne({
  title: "Modern Residential Villa",
  description: "Luxury 4-bedroom villa with contemporary design",
  category: "residential",
  location: "Bangalore, Karnataka",
  client: "Mr. Sharma",
  duration: "10 months",
  completedDate: new Date("2023-08-15"),
  images: [
    "https://via.placeholder.com/600x400?text=Villa+Front",
    "https://via.placeholder.com/600x400?text=Villa+Interior"
  ],
  featured: true,
  createdAt: new Date(),
  updatedAt: new Date()
})
*/

// Find all projects
// db.projects.find().sort({ completedDate: -1 })

// Find projects by category
// db.projects.find({ category: "residential" })

// Find featured projects
// db.projects.find({ featured: true })

// Find projects by location (case-insensitive)
// db.projects.find({ location: /Bangalore/i })

// Find projects completed in specific year
/*
db.projects.find({
  completedDate: {
    $gte: new Date("2023-01-01"),
    $lt: new Date("2024-01-01")
  }
})
*/

// Update project
/*
db.projects.updateOne(
  { _id: ObjectId("project_id") },
  { $set: { description: "Updated description", updatedAt: new Date() } }
)
*/

// Add image to project
/*
db.projects.updateOne(
  { _id: ObjectId("project_id") },
  { $push: { images: "new_image_url" } }
)
*/

// Mark project as featured
/*
db.projects.updateOne(
  { _id: ObjectId("project_id") },
  { $set: { featured: true, updatedAt: new Date() } }
)
*/

// Create indexes
// db.projects.createIndex({ featured: -1, completedDate: -1 })
// db.projects.createIndex({ category: 1 })


/* ========================================
   USEFUL AGGREGATE QUERIES
   ======================================== */

// Count documents in each collection
// db.admins.countDocuments()
// db.inquiries.countDocuments()
// db.materials.countDocuments()
// db.services.countDocuments()
// db.projects.countDocuments()

// Get statistics by category (materials)
/*
db.materials.aggregate([
  {
    $group: {
      _id: "$category",
      totalItems: { $sum: 1 },
      avgPrice: { $avg: "$price" },
      minPrice: { $min: "$price" },
      maxPrice: { $max: "$price" }
    }
  },
  { $sort: { avgPrice: -1 } }
])
*/

// Count inquiries by type
/*
db.inquiries.aggregate([
  {
    $group: {
      _id: "$inquiryType",
      count: { $sum: 1 }
    }
  }
])
*/

// Count projects by category
/*
db.projects.aggregate([
  {
    $group: {
      _id: "$category",
      count: { $sum: 1 }
    }
  }
])
*/


/* ========================================
   DATABASE MAINTENANCE
   ======================================== */

// Show all collections
// show collections

// Get database statistics
// db.stats()

// Get collection statistics
// db.materials.stats()

// View sample documents
// db.materials.findOne()
// db.inquiries.find().limit(5)
// db.projects.find({}, { title: 1, category: 1 })

// Count all documents across collections
/*
db.getCollectionNames().forEach(function(collection) {
  print(collection + ": " + db[collection].countDocuments())
})
*/


/* ========================================
   DEVELOPMENT HELPERS (USE WITH CAUTION)
   ======================================== */

// Clear all data (for testing only)
/*
db.admins.deleteMany({})
db.inquiries.deleteMany({})
db.materials.deleteMany({})
db.services.deleteMany({})
db.projects.deleteMany({})
*/

// Drop collection (careful!)
// db.old_collection.drop()

// Drop database (very careful!)
// db.dropDatabase()


/* ========================================
   BACKUP & RESTORE COMMANDS
   ======================================== */

// Run these commands in terminal (PowerShell), not in MongoDB shell

// Backup database
// mongodump --db construction_business --out ./backup

// Restore database
// mongorestore --db construction_business ./backup/construction_business

// Export collection to JSON
// mongoexport --db construction_business --collection materials --out materials.json

// Import collection from JSON
// mongoimport --db construction_business --collection materials --file materials.json


/* ========================================
   NOTES
   ======================================== */

/*
 * 1. All commands above should be run in MongoDB shell (mongosh)
 * 2. Replace ObjectId("...") with actual IDs from your database
 * 3. Use db.collection.findOne() to get sample IDs
 * 4. For production, always backup before deleting data
 * 5. Use indexes for frequently queried fields
 * 6. Test queries on sample data first
 */

// Export empty object to make this a valid module (optional)
module.exports = {};
