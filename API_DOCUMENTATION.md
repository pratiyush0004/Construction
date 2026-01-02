# 📡 API Documentation

Complete API reference for the Construction Business Backend.

## Base URL
```
http://localhost:5000/api
```

---

## 🔐 Authentication

### Login
**POST** `/auth/login`

Login as admin user.

**Request Body:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "username": "admin",
    "id": "64f1a2b3c4d5e6f7g8h9i0j1"
  }
}
```

---

### Logout
**POST** `/auth/logout`

Logout current admin user.

**Headers:**
- Requires valid session cookie

**Response (200):**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

### Check Auth Status
**GET** `/auth/check`

Check if user is authenticated.

**Response (200):**
```json
{
  "success": true,
  "isAuthenticated": true,
  "data": {
    "username": "admin",
    "id": "64f1a2b3c4d5e6f7g8h9i0j1"
  }
}
```

---

## 📬 Inquiries

### Submit Inquiry
**POST** `/inquiries`

Submit a new inquiry (public).

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "subject": "House Construction Inquiry",
  "message": "I need a 3BHK house built...",
  "inquiryType": "general",
  "relatedItem": "House Construction"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Inquiry submitted successfully. We will contact you soon!",
  "data": { ...inquiry object }
}
```

---

### Get All Inquiries
**GET** `/inquiries`

Get all inquiries (admin only).

**Headers:**
- Requires authentication

**Query Parameters:**
- `status` (optional): Filter by status (new, contacted, resolved)
- `type` (optional): Filter by type (general, service, material)
- `limit` (optional): Number of results (default: 50)
- `page` (optional): Page number (default: 1)

**Response (200):**
```json
{
  "success": true,
  "data": [ ...array of inquiries ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 25,
    "pages": 1
  }
}
```

---

### Update Inquiry Status
**PUT** `/inquiries/:id`

Update inquiry status (admin only).

**Headers:**
- Requires authentication

**Request Body:**
```json
{
  "status": "contacted"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Inquiry status updated",
  "data": { ...updated inquiry }
}
```

---

### Delete Inquiry
**DELETE** `/inquiries/:id`

Delete an inquiry (admin only).

**Headers:**
- Requires authentication

**Response (200):**
```json
{
  "success": true,
  "message": "Inquiry deleted successfully"
}
```

---

## 🧱 Materials

### Get All Materials
**GET** `/materials`

Get all building materials (public).

**Query Parameters:**
- `category` (optional): Filter by category
- `featured` (optional): true/false
- `inStock` (optional): true/false

**Response (200):**
```json
{
  "success": true,
  "count": 6,
  "data": [ ...array of materials ]
}
```

---

### Get Material by ID
**GET** `/materials/:id`

Get a specific material (public).

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Portland Cement OPC 53",
    "category": "cement",
    "description": "High quality cement...",
    "price": 350,
    "unit": "bag",
    "inStock": true,
    "featured": true
  }
}
```

---

### Create Material
**POST** `/materials`

Create a new material (admin only).

**Headers:**
- Requires authentication

**Request Body:**
```json
{
  "name": "Red Clay Bricks",
  "category": "bricks",
  "description": "Traditional red clay bricks...",
  "price": 8,
  "unit": "piece",
  "inStock": true,
  "featured": false
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Material created successfully",
  "data": { ...created material }
}
```

---

### Update Material
**PUT** `/materials/:id`

Update a material (admin only).

**Headers:**
- Requires authentication

**Request Body:** (all fields optional)
```json
{
  "price": 360,
  "inStock": false
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Material updated successfully",
  "data": { ...updated material }
}
```

---

### Delete Material
**DELETE** `/materials/:id`

Delete a material (admin only).

**Headers:**
- Requires authentication

**Response (200):**
```json
{
  "success": true,
  "message": "Material deleted successfully"
}
```

---

### Get Material Categories
**GET** `/materials/categories/list`

Get list of all material categories (public).

**Response (200):**
```json
{
  "success": true,
  "data": ["cement", "bricks", "sand", "steel", "aggregates", "tiles", "other"]
}
```

---

## 🛠️ Services

### Get All Services
**GET** `/services`

Get all construction services (public).

**Query Parameters:**
- `active` (optional): true/false

**Response (200):**
```json
{
  "success": true,
  "count": 4,
  "data": [ ...array of services ]
}
```

---

### Get Service by ID
**GET** `/services/:id`

Get a specific service (public).

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "House Construction",
    "description": "Complete residential construction...",
    "icon": "🏠",
    "features": ["Foundation work", "Structural framing", ...],
    "active": true
  }
}
```

---

### Create Service
**POST** `/services`

Create a new service (admin only).

**Headers:**
- Requires authentication

**Request Body:**
```json
{
  "title": "Interior Design",
  "description": "Complete interior design services...",
  "icon": "🎨",
  "features": ["Space planning", "Material selection"],
  "active": true,
  "order": 5
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Service created successfully",
  "data": { ...created service }
}
```

---

### Update Service
**PUT** `/services/:id`

Update a service (admin only).

**Headers:**
- Requires authentication

**Request Body:** (all fields optional)
```json
{
  "active": false
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Service updated successfully",
  "data": { ...updated service }
}
```

---

### Delete Service
**DELETE** `/services/:id`

Delete a service (admin only).

**Headers:**
- Requires authentication

**Response (200):**
```json
{
  "success": true,
  "message": "Service deleted successfully"
}
```

---

## 🏗️ Projects

### Get All Projects
**GET** `/projects`

Get all portfolio projects (public).

**Query Parameters:**
- `category` (optional): Filter by category
- `featured` (optional): true/false

**Response (200):**
```json
{
  "success": true,
  "count": 3,
  "data": [ ...array of projects ]
}
```

---

### Get Project by ID
**GET** `/projects/:id`

Get a specific project (public).

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "Modern Residential Villa",
    "description": "4BHK luxury villa...",
    "category": "residential",
    "location": "Bangalore, Karnataka",
    "client": "Mr. Sharma",
    "duration": "10 months",
    "completedDate": "2023-08-15",
    "images": ["url1", "url2"],
    "featured": true
  }
}
```

---

### Create Project
**POST** `/projects`

Create a new project (admin only).

**Headers:**
- Requires authentication

**Request Body:**
```json
{
  "title": "Commercial Office",
  "description": "3-story office building...",
  "category": "commercial",
  "location": "Mumbai",
  "client": "ABC Corp",
  "duration": "12 months",
  "completedDate": "2023-09-30",
  "images": [],
  "featured": false
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Project created successfully",
  "data": { ...created project }
}
```

---

### Update Project
**PUT** `/projects/:id`

Update a project (admin only).

**Headers:**
- Requires authentication

**Request Body:** (all fields optional)
```json
{
  "featured": true
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Project updated successfully",
  "data": { ...updated project }
}
```

---

### Delete Project
**DELETE** `/projects/:id`

Delete a project (admin only).

**Headers:**
- Requires authentication

**Response (200):**
```json
{
  "success": true,
  "message": "Project deleted successfully"
}
```

---

## ⚠️ Error Responses

All endpoints may return error responses in the following format:

**400 Bad Request:**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email address"
    }
  ]
}
```

**401 Unauthorized:**
```json
{
  "success": false,
  "message": "Authentication required. Please login to access this resource."
}
```

**404 Not Found:**
```json
{
  "success": false,
  "message": "Material not found"
}
```

**500 Internal Server Error:**
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## 📝 Notes

1. **Authentication:** Session-based authentication using cookies
2. **CORS:** Enabled for frontend (http://localhost:3000)
3. **Validation:** All input is validated and sanitized
4. **Pagination:** Supported on inquiry listing
5. **Filtering:** Query parameters for category and status filtering

---

**For more details, see the backend code in `/backend/routes` and `/backend/controllers`.**
