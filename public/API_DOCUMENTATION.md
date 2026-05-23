# TRAVELIX API Documentation

## Base URL
```
http://localhost:3000
```

## Content-Type
All requests should include:
```
Content-Type: application/json
```

---

## Authentication Endpoints

### 1. Admin Login
Login with admin credentials to access the admin panel.

**Endpoint:**
```
POST /admin/login
```

**Request Body:**
```json
{
  "email": "admin@travelix.com",
  "password": "admin123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "adminId": 1,
  "name": "Super Admin",
  "email": "admin@travelix.com",
  "phone": "+91-9876543210",
  "address": "Mumbai, India",
  "profile_image": null,
  "token": "secure_token_1"
}
```

**Response (Failure):**
```json
{
  "success": false,
  "message": "Invalid Admin Credentials"
}
```

**Status Codes:**
- `200` - Success
- `401` - Invalid credentials
- `500` - Server error

---

### 2. User Login
Login with user credentials to access user features.

**Endpoint:**
```
POST /login
```

**Request Body:**
```json
{
  "email": "bhavya123@gmail.com",
  "password": "12345678"
}
```

**Response (Success):**
```json
{
  "success": true,
  "userId": 1,
  "user": "Bhavya Sharma",
  "message": "Login Successful"
}
```

**Response (Failure):**
```json
{
  "success": false,
  "message": "Invalid Email or Password"
}
```

---

### 3. User Registration
Register a new user account.

**Endpoint:**
```
POST /register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Registration Successful!"
}
```

**Response (Failure):**
```json
{
  "success": false,
  "message": "Email already registered!"
}
```

---

## Admin Profile Endpoints

### 4. Get Admin Profile
Retrieve admin profile information.

**Endpoint:**
```
GET /admin/profile/:adminId
```

**URL Parameters:**
- `adminId` - Admin ID (integer)

**Example:**
```
GET /admin/profile/1
```

**Response:**
```json
{
  "success": true,
  "admin": {
    "id": 1,
    "name": "Super Admin",
    "email": "admin@travelix.com",
    "phone": "+91-9876543210",
    "address": "Mumbai, India",
    "profile_image": null
  }
}
```

---

### 5. Update Admin Profile
Update admin profile information.

**Endpoint:**
```
POST /admin/profile/update
```

**Request Body:**
```json
{
  "adminId": 1,
  "name": "Updated Name",
  "phone": "+91-9999999999",
  "address": "New Address, City"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile updated successfully"
}
```

---

## Admin Dashboard Endpoints

### 6. Get Dashboard Data
Get all bookings and messages for dashboard.

**Endpoint:**
```
GET /admin/data
```

**Parameters:**
None required.

**Response:**
```json
{
  "bookings": [
    {
      "id": 1,
      "destination": "Bali",
      "checkin": "2026-02-02",
      "checkout": "2026-02-05",
      "guests": 6,
      "status": "Confirmed",
      "user_id": 2,
      "booking_date": "2026-02-20T10:30:00.000Z",
      "date": "2/5/2026"
    },
    ...
  ],
  "messages": [
    {
      "id": 1,
      "name": "Mahi",
      "email": "mahizala@gmail.com",
      "subject": "Tour Inquiry",
      "message": "Can you provide package for family tour to Bali?",
      "date": "23/2/2026",
      "created_at": "2026-02-23T12:00:00.000Z",
      "is_read": false
    },
    ...
  ]
}
```

---

## Booking Management Endpoints

### 7. Create Booking
Create a new booking.

**Endpoint:**
```
POST /book
```

**Request Body:**
```json
{
  "destination": "Paris",
  "checkin": "2026-03-10",
  "checkout": "2026-03-15",
  "guests": 2,
  "user_id": 1
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Booking Received!"
}
```

---

### 8. Update Booking Status
Change booking status (Pending → Confirmed → Cancelled).

**Endpoint:**
```
POST /admin/status
```

**Request Body:**
```json
{
  "id": 1,
  "status": "Confirmed"
}
```

**Allowed Status Values:**
- `Pending` - Awaiting approval
- `Confirmed` - Approved
- `Cancelled` - Rejected/Cancelled

**Response:**
```json
{
  "success": true,
  "message": "Status updated",
  "status": "Confirmed"
}
```

---

### 9. Get User Bookings
Get all bookings for a specific user.

**Endpoint:**
```
GET /user/bookings/:userId
```

**URL Parameters:**
- `userId` - User ID (integer)

**Example:**
```
GET /user/bookings/1
```

**Response:**
```json
{
  "success": true,
  "bookings": [
    {
      "id": 1,
      "destination": "Jamnagar",
      "checkin": "2026-02-23",
      "checkout": "2026-02-26",
      "guests": 2,
      "status": "Pending",
      "user_id": 1,
      "date": "23/2/2026"
    },
    ...
  ]
}
```

---

## User Profile Endpoints

### 10. Get User Profile
Retrieve user profile information.

**Endpoint:**
```
GET /user/profile/:userId
```

**URL Parameters:**
- `userId` - User ID (integer)

**Response:**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "name": "Bhavya Sharma",
    "email": "bhavya123@gmail.com",
    "phone": "+91-8765432109",
    "address": "Jamnagar, India"
  }
}
```

---

## Message Endpoints

### 11. Submit Contact/Message
Submit a new message from contact form.

**Endpoint:**
```
POST /contact
```

**Request Body:**
```json
{
  "name": "Customer Name",
  "email": "customer@example.com",
  "subject": "Booking Inquiry",
  "message": "I would like to know about your Bali packages."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message received successfully!"
}
```

---

## Delete Endpoints

### 12. Delete Item
Delete a booking or message.

**Endpoint:**
```
POST /admin/delete
```

**Request Body:**
```json
{
  "type": "bookings",
  "id": 1
}
```

**Allowed Types:**
- `bookings` - Delete booking
- `messages` - Delete message

**Response:**
```json
{
  "success": true,
  "message": "Item deleted"
}
```

---

## Error Responses

### Standard Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

### Common Error Codes

| Code | Message | Cause |
|------|---------|-------|
| 400 | Invalid type | Type not 'bookings' or 'messages' |
| 401 | Invalid credentials | Email/password incorrect |
| 404 | Not found | Resource doesn't exist |
| 500 | Database error | MySQL connection issue |
| 500 | Error updating status | Update failed |
| 500 | Error deleting item | Delete failed |

---

## Example Requests

### Using cURL

**Login**
```bash
curl -X POST http://localhost:3000/admin/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@travelix.com","password":"admin123"}'
```

**Get Dashboard Data**
```bash
curl http://localhost:3000/admin/data
```

**Create Booking**
```bash
curl -X POST http://localhost:3000/book \
  -H "Content-Type: application/json" \
  -d '{
    "destination":"Paris",
    "checkin":"2026-03-10",
    "checkout":"2026-03-15",
    "guests":2,
    "user_id":1
  }'
```

**Update Booking Status**
```bash
curl -X POST http://localhost:3000/admin/status \
  -H "Content-Type: application/json" \
  -d '{"id":1,"status":"Confirmed"}'
```

**Delete Booking**
```bash
curl -X POST http://localhost:3000/admin/delete \
  -H "Content-Type: application/json" \
  -d '{"type":"bookings","id":1}'
```

---

### Using JavaScript Fetch

**Login**
```javascript
fetch('http://localhost:3000/admin/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'admin@travelix.com',
    password: 'admin123'
  })
})
.then(res => res.json())
.then(data => console.log(data))
```

**Get Dashboard Data**
```javascript
fetch('http://localhost:3000/admin/data')
  .then(res => res.json())
  .then(data => {
    console.log('Bookings:', data.bookings);
    console.log('Messages:', data.messages);
  })
```

**Create Booking**
```javascript
fetch('http://localhost:3000/book', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    destination: 'Paris',
    checkin: '2026-03-10',
    checkout: '2026-03-15',
    guests: 2,
    user_id: 1
  })
})
.then(res => res.json())
.then(data => console.log(data))
```

---

## Rate Limiting

Currently, there is **no rate limiting**. For production:
- Implement rate limiting (max requests per minute)
- Add request timeout
- Add payload size limits

---

## Authentication Note

Current implementation:
- ✅ Basic email/password authentication
- ❌ No JWT tokens
- ❌ No session management
- ❌ No password hashing

### Recommended for Production:
- Implement JWT tokens
- Use bcryptjs for password hashing
- Add token expiration
- Implement refresh tokens
- Add CORS restrictions

---

## Database Queries Reference

### Get All Bookings
```sql
SELECT * FROM bookings ORDER BY id DESC;
```

### Get Confirmed Bookings
```sql
SELECT * FROM bookings WHERE status = 'Confirmed';
```

### Get Pending Bookings
```sql
SELECT * FROM bookings WHERE status = 'Pending';
```

### Get User Bookings
```sql
SELECT * FROM bookings WHERE user_id = 1 ORDER BY booking_date DESC;
```

### Get All Messages
```sql
SELECT * FROM messages ORDER BY created_at DESC;
```

### Update Booking Status
```sql
UPDATE bookings SET status = 'Confirmed' WHERE id = 1;
```

### Delete Booking
```sql
DELETE FROM bookings WHERE id = 1;
```

---

## Field Specifications

### Booking Fields
| Field | Type | Required | Format | Example |
|-------|------|----------|--------|---------|
| destination | string | Yes | Any string | "Paris" |
| checkin | date | Yes | YYYY-MM-DD | "2026-03-10" |
| checkout | date | Yes | YYYY-MM-DD | "2026-03-15" |
| guests | integer | Yes | 1-100 | 2 |
| status | enum | No | Pending/Confirmed/Cancelled | "Confirmed" |
| user_id | integer | No | Valid user ID | 1 |

### Message Fields
| Field | Type | Required | Max Length | Example |
|-------|------|----------|-----------|---------|
| name | string | Yes | 100 | "John Doe" |
| email | string | Yes | 100 | "john@example.com" |
| subject | string | Yes | 200 | "Tour Inquiry" |
| message | text | Yes | Unlimited | "I'm interested in..." |

### User Fields
| Field | Type | Required | Max Length |
|-------|------|----------|-----------|
| name | string | Yes | 100 |
| email | string | Yes | 100 |
| password | string | Yes | 255 |
| phone | string | No | 15 |
| address | string | No | Unlimited |

---

## Pagination

Currently, the API does **not** support pagination. All records are returned.

### Future Enhancement
```
GET /admin/data?page=1&limit=10
GET /bookings?sort=date&order=desc
```

---

## Versioning

**Current Version:** v1.0.0

Future versions may include breaking changes. The API is under active development.

---

## Support & Questions

For API issues:
1. Check the troubleshooting guide
2. Review the SETUP_GUIDE.md
3. Check browser console (F12)
4. Check server terminal output

---

**Last Updated:** February 24, 2026
**Status:** Production Ready v1.0.0

