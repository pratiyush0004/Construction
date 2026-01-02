# MongoDB Database Schema Documentation

## Database Name: `construction_business`

---

## Collections Overview

| Collection | Purpose | Document Count (Initial) |
|-----------|---------|--------------------------|
| admins | Admin user accounts | 1 |
| inquiries | Customer inquiries | 0 (user-generated) |
| materials | Building materials catalog | 6 |
| services | Construction services | 4 |
| projects | Portfolio projects | 3 |

---

## Collection: admins

**Purpose:** Store admin user credentials for dashboard access

**Schema:**
```javascript
{
  _id: ObjectId,           // Auto-generated unique ID
  username: String,        // Unique username (lowercase, min: 3 chars)
  password: String,        // SHA-256 hashed password
  createdAt: Date,        // Account creation timestamp
  updatedAt: Date         // Last update timestamp
}
```

**Constraints:**
- `username`: Required, unique, 3+ characters
- `password`: Required, 6+ characters (stored hashed)

**Indexes:**
- `_id`: Default unique index
- `username`: Unique index for faster login queries

**Sample Document:**
```json
{
  "_id": ObjectId("65a1b2c3d4e5f6789012345"),
  "username": "admin",
  "password": "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8",
  "createdAt": ISODate("2024-01-15T10:30:00.000Z"),
  "updatedAt": ISODate("2024-01-15T10:30:00.000Z")
}
```

---

## Collection: inquiries

**Purpose:** Store customer inquiries from contact and material forms

**Schema:**
```javascript
{
  _id: ObjectId,           // Auto-generated unique ID
  name: String,            // Customer name (min: 2 chars)
  email: String,           // Customer email (validated format)
  phone: String,           // Phone number (10 digits)
  subject: String,         // Inquiry subject (min: 3 chars)
  message: String,         // Detailed message (min: 10 chars)
  inquiryType: String,     // Type: general, service, or material
  relatedItem: String,     // Related service/material name (optional)
  status: String,          // Status: new, contacted, or resolved
  createdAt: Date,        // Submission timestamp
  updatedAt: Date         // Last update timestamp
}
```

**Constraints:**
- `name`: Required, 2+ characters
- `email`: Required, valid email format
- `phone`: Required, exactly 10 digits
- `subject`: Required, 3+ characters
- `message`: Required, 10+ characters
- `inquiryType`: Enum ['general', 'service', 'material'], default: 'general'
- `status`: Enum ['new', 'contacted', 'resolved'], default: 'new'

**Indexes:**
- `_id`: Default unique index
- `createdAt`: Descending index (for recent inquiries first)
- `status`: Index for filtering by status

**Sample Document:**
```json
{
  "_id": ObjectId("65a1b2c3d4e5f6789012346"),
  "name": "Rajesh Kumar",
  "email": "rajesh@example.com",
  "phone": "9876543210",
  "subject": "3BHK House Construction Quote",
  "message": "I want to construct a 3BHK house in Bangalore. Plot size is 1200 sq ft. Please provide a quote.",
  "inquiryType": "service",
  "relatedItem": "House Construction",
  "status": "new",
  "createdAt": ISODate("2024-01-20T14:30:00.000Z"),
  "updatedAt": ISODate("2024-01-20T14:30:00.000Z")
}
```

---

## Collection: materials

**Purpose:** Building materials catalog with pricing

**Schema:**
```javascript
{
  _id: ObjectId,           // Auto-generated unique ID
  name: String,            // Material name (min: 2 chars)
  category: String,        // Category: cement, bricks, sand, steel, aggregates, tiles, other
  description: String,     // Detailed description (min: 10 chars)
  price: Number,           // Price (must be positive)
  unit: String,            // Unit: bag, ton, piece, sq.ft, cubic meter, kg
  image: String,           // Image URL
  inStock: Boolean,        // Stock availability
  featured: Boolean,       // Featured on homepage
  createdAt: Date,        // Creation timestamp
  updatedAt: Date         // Last update timestamp
}
```

**Constraints:**
- `name`: Required, 2+ characters
- `category`: Required, one of: cement, bricks, sand, steel, aggregates, tiles, other
- `description`: Required, 10+ characters
- `price`: Required, >= 0
- `unit`: Required, one of: bag, ton, piece, sq.ft, cubic meter, kg
- `inStock`: Boolean, default: true
- `featured`: Boolean, default: false

**Indexes:**
- `_id`: Default unique index
- `category`: Index for filtering by category
- `{featured: -1, createdAt: -1}`: Compound index for featured materials

**Sample Document:**
```json
{
  "_id": ObjectId("65a1b2c3d4e5f6789012347"),
  "name": "Portland Cement (OPC 53 Grade)",
  "category": "cement",
  "description": "High-quality Ordinary Portland Cement suitable for all types of construction. Meets IS 12269 standards with excellent strength and durability.",
  "price": 350,
  "unit": "bag",
  "image": "https://via.placeholder.com/300x200?text=Cement",
  "inStock": true,
  "featured": true,
  "createdAt": ISODate("2024-01-10T09:00:00.000Z"),
  "updatedAt": ISODate("2024-01-10T09:00:00.000Z")
}
```

---

## Collection: services

**Purpose:** Construction services offered by the company

**Schema:**
```javascript
{
  _id: ObjectId,           // Auto-generated unique ID
  title: String,           // Service title (min: 3 chars)
  description: String,     // Service description (min: 20 chars)
  icon: String,            // Emoji icon
  features: [String],      // Array of service features
  image: String,           // Service image URL
  active: Boolean,         // Is service currently offered
  order: Number,           // Display order
  createdAt: Date,        // Creation timestamp
  updatedAt: Date         // Last update timestamp
}
```

**Constraints:**
- `title`: Required, 3+ characters
- `description`: Required, 20+ characters
- `icon`: Optional emoji/icon
- `features`: Array of strings
- `active`: Boolean, default: true
- `order`: Number, default: 0

**Indexes:**
- `_id`: Default unique index
- `order`: Ascending index for ordering services

**Sample Document:**
```json
{
  "_id": ObjectId("65a1b2c3d4e5f6789012348"),
  "title": "House Construction",
  "description": "Complete residential construction services from foundation to finishing. We build quality homes that last for generations with attention to detail and superior craftsmanship.",
  "icon": "🏠",
  "features": [
    "Foundation work",
    "Structural framing",
    "Roofing",
    "Interior finishing",
    "Electrical & plumbing"
  ],
  "image": "https://via.placeholder.com/400x300?text=Service",
  "active": true,
  "order": 1,
  "createdAt": ISODate("2024-01-10T09:00:00.000Z"),
  "updatedAt": ISODate("2024-01-10T09:00:00.000Z")
}
```

---

## Collection: projects

**Purpose:** Portfolio of completed projects

**Schema:**
```javascript
{
  _id: ObjectId,           // Auto-generated unique ID
  title: String,           // Project title (min: 3 chars)
  description: String,     // Project description (min: 20 chars)
  category: String,        // Category: residential, commercial, renovation, interior, other
  location: String,        // Project location
  client: String,          // Client name (default: Confidential)
  duration: String,        // Project duration (e.g., "10 months")
  completedDate: Date,     // Completion date
  images: [String],        // Array of image URLs
  featured: Boolean,       // Featured on homepage
  createdAt: Date,        // Creation timestamp
  updatedAt: Date         // Last update timestamp
}
```

**Constraints:**
- `title`: Required, 3+ characters
- `description`: Required, 20+ characters
- `category`: Required, one of: residential, commercial, renovation, interior, other
- `location`: Required
- `client`: Optional, default: "Confidential"
- `completedDate`: Required
- `featured`: Boolean, default: false

**Indexes:**
- `_id`: Default unique index
- `{featured: -1, completedDate: -1}`: Compound index for featured projects
- `category`: Index for filtering by category

**Sample Document:**
```json
{
  "_id": ObjectId("65a1b2c3d4e5f6789012349"),
  "title": "Modern Residential Villa",
  "description": "Luxury 4-bedroom villa with contemporary design, featuring open living spaces, modular kitchen, and landscaped garden. Completed with high-end finishes and smart home features.",
  "category": "residential",
  "location": "Bangalore, Karnataka",
  "client": "Mr. Sharma",
  "duration": "10 months",
  "completedDate": ISODate("2023-08-15T00:00:00.000Z"),
  "images": [
    "https://via.placeholder.com/600x400?text=Villa+Front+View",
    "https://via.placeholder.com/600x400?text=Villa+Interior"
  ],
  "featured": true,
  "createdAt": ISODate("2024-01-10T09:00:00.000Z"),
  "updatedAt": ISODate("2024-01-10T09:00:00.000Z")
}
```

---

## Relationships

While MongoDB is NoSQL and doesn't have foreign keys, we maintain logical relationships:

1. **inquiries.relatedItem** → Can reference material name or service title
2. **inquiries.inquiryType** → Indicates if related to service or material

---

## Data Validation Rules

### Email Validation
- Regex: `/^\S+@\S+\.\S+$/`
- Examples: user@example.com ✓, invalid.email ✗

### Phone Validation
- Pattern: Exactly 10 digits
- Regex: `/^[0-9]{10}$/`
- Examples: 9876543210 ✓, 123 ✗

### Price Validation
- Must be a positive number >= 0
- Stored as Number type

### Date Handling
- All dates stored as ISODate in MongoDB
- CreatedAt and updatedAt auto-managed by Mongoose timestamps

---

## Enumerations

### inquiryType
- `general`: General inquiry
- `service`: Inquiry about construction services
- `material`: Inquiry about building materials

### status (Inquiry)
- `new`: Just submitted, not yet contacted
- `contacted`: Customer has been contacted
- `resolved`: Inquiry resolved/closed

### category (Materials)
- `cement`: Cement products
- `bricks`: Brick products
- `sand`: Sand and aggregates
- `steel`: Steel products
- `aggregates`: Aggregates
- `tiles`: Tiles and flooring
- `other`: Other materials

### unit (Materials)
- `bag`: Sold per bag (e.g., cement)
- `ton`: Sold per ton (e.g., sand)
- `piece`: Sold per piece (e.g., bricks)
- `sq.ft`: Sold per square foot (e.g., tiles)
- `cubic meter`: Sold per cubic meter
- `kg`: Sold per kilogram (e.g., steel)

### category (Projects)
- `residential`: Residential projects
- `commercial`: Commercial projects
- `renovation`: Renovation projects
- `interior`: Interior design projects
- `other`: Other types

---

## Initial Seed Data Summary

After running `npm run seed`:
- 1 admin user (username: admin)
- 4 construction services
- 6 building materials (2 featured)
- 3 completed projects (2 featured)
- 0 inquiries (user-generated)

**Total Documents:** 14

---

## Database Size Estimates

Based on schema:

| Collection | Avg Doc Size | 100 Docs | 1000 Docs |
|-----------|--------------|----------|-----------|
| admins | 0.5 KB | 50 KB | 500 KB |
| inquiries | 0.5 KB | 50 KB | 500 KB |
| materials | 0.8 KB | 80 KB | 800 KB |
| services | 1.0 KB | 100 KB | 1 MB |
| projects | 1.2 KB | 120 KB | 1.2 MB |

**Estimated Total (1000 docs each):** ~4 MB

---

## Performance Considerations

### Indexed Fields
All collections have proper indexes on frequently queried fields:
- Timestamps for sorting
- Category fields for filtering
- Boolean flags (featured, active, inStock)

### Query Optimization
- Use projections to return only needed fields
- Limit query results for pagination
- Use indexes for sorting
- Avoid regex queries on large datasets

---

## Backup & Recovery

### Backup Command
```bash
mongodump --db construction_business --out ./backup/$(date +%Y%m%d)
```

### Restore Command
```bash
mongorestore --db construction_business ./backup/YYYYMMDD/construction_business
```

---

**Last Updated:** January 2024  
**Schema Version:** 1.0  
**Database:** construction_business
