# TRAVELIX Admin Panel - Setup Guide

## Overview
This is a complete Travel Management System with a professional admin panel. It includes a MySQL database, Node.js backend, and a responsive admin dashboard.

---

## 📋 Prerequisites

Before you start, make sure you have:

1. **XAMPP** (or WAMP/LAMP) installed - [Download Here](https://www.apachefriends.org/)
2. **Node.js** installed - [Download Here](https://nodejs.org/)
3. **MySQL** running (comes with XAMPP)
4. A code editor (VS Code recommended)

---

## 🚀 Installation & Setup Steps

### Step 1: Start XAMPP
1. Open XAMPP Control Panel
2. Start **Apache** and **MySQL** services
3. Click "Admin" next to MySQL to open phpMyAdmin (usually http://localhost/phpmyadmin)

### Step 2: Create the Database
1. In phpMyAdmin, click on the home icon or go to **localhost/phpmyadmin**
2. Click **"New"** to create a new database
3. Enter database name: **`travelix_db`**
4. Click **Create**
5. Select the new **travelix_db** database
6. Click on the **SQL** tab
7. Copy and paste the entire content from **database_schema.sql** file
8. Click **Go** to execute the SQL queries
9. You should see 8 tables created:
   - admins
   - users
   - bookings
   - messages

---

### Step 3: Install Node.js Dependencies
1. Open Terminal/Command Prompt
2. Navigate to your project folder:
   ```bash
   cd d:\TravelX\public
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Verify installation:
   ```bash
   npm list
   ```

---

### Step 4: Start the Server
1. In Terminal, run:
   ```bash
   npm start
   ```
2. You should see:
   ```
   ✓ TRAVELIX Server Started!
   ✓ Server URL: http://localhost:3000
   ✓ Admin Panel: http://localhost:3000/admin.html
   ✓ Connected to phpMyAdmin Database! (travelix_db)
   ```

---

### Step 5: Access the Admin Panel
1. Open your browser
2. Go to: **http://localhost:3000/admin.html**
3. You should see the login page

---

## 🔑 Default Credentials

### Admin Accounts
| Email | Password | Name |
|-------|----------|------|
| admin@travelix.com | admin123 | Super Admin |
| john@travelix.com | john123 | John Manager |

### User Accounts (for testing)
| Email | Password | Name |
|-------|----------|------|
| bhavya123@gmail.com | 12345678 | Bhavya Sharma |
| raj@example.com | raj123 | Raj Kumar |
| mahizala@gmail.com | mahi123 | Mahi Zala |

---

## 📊 Admin Dashboard Features

After login, you can access:

### 1. **Dashboard Tab**
- View total revenue (calculated from confirmed bookings)
- See confirmed trips count
- Check pending requests
- View new messages count
- Real-time booking trend chart (last 6 months)
- Recent bookings activity log

### 2. **Bookings Tab**
- View all bookings in a table
- See booking details (destination, guests, date, status)
- Approve pending bookings (green checkmark)
- Cancel bookings (red X)
- Delete bookings (trash icon)
- Refresh data

### 3. **Messages Tab**
- Read all customer messages
- See sender details and subject
- View full message in modal
- Reply via email (automatically opens email client)
- Delete messages

### 4. **My Profile Tab**
- View admin profile information
- Edit full name, phone, and address
- Save changes to database
- Reset form

---

## 🗄️ Database Structure

### Tables Created:

#### **admins** table
- id (Primary Key)
- name
- email (Unique)
- password
- phone
- address
- profile_image
- created_at

#### **users** table
- id (Primary Key)
- name
- email (Unique)
- password
- phone
- address
- profile_image
- created_at

#### **bookings** table
- id (Primary Key)
- destination
- checkin (Date)
- checkout (Date)
- guests (Number)
- status (Pending/Confirmed/Cancelled)
- user_id (Foreign Key)
- booking_date (Timestamp)
- date (String format)

#### **messages** table
- id (Primary Key)
- name
- email
- subject
- message (Long text)
- date (String format)
- created_at (Timestamp)
- is_read (Boolean)

---

## 🔌 API Endpoints

### Admin Endpoints

#### Login
```
POST /admin/login
Body: { email, password }
Response: { success, adminId, name, email, phone, address, token }
```

#### Get Admin Data (Dashboard)
```
GET /admin/data
Response: { bookings: [], messages: [] }
```

#### Get Admin Profile
```
GET /admin/profile/:adminId
Response: { success, admin: {...} }
```

#### Update Admin Profile
```
POST /admin/profile/update
Body: { adminId, name, phone, address }
Response: { success, message }
```

#### Update Booking Status
```
POST /admin/status
Body: { id, status }
Response: { success, status }
```

#### Delete Item
```
POST /admin/delete
Body: { type ('bookings'|'messages'), id }
Response: { success, message }
```

### User Endpoints

#### Register
```
POST /register
Body: { name, email, password }
Response: { success, message }
```

#### Login
```
POST /login
Body: { email, password }
Response: { success, userId, user, message }
```

#### Get User Profile
```
GET /user/profile/:userId
Response: { success, user: {...} }
```

#### Get User Bookings
```
GET /user/bookings/:userId
Response: { success, bookings: [] }
```

#### Create Booking
```
POST /book
Body: { destination, checkin, checkout, guests, user_id }
Response: { success, message }
```

#### Submit Contact/Message
```
POST /contact
Body: { name, email, subject, message }
Response: { success, message }
```

---

## 🔧 Troubleshooting

### Issue: Connection refused (localhost:3000)
**Solution:** Make sure server is running. Run `npm start` in Terminal

### Issue: Cannot connect to MySQL
**Solution:** 
1. Make sure XAMPP is running
2. Check if MySQL service is started
3. Verify database exists in phpMyAdmin
4. Check credentials in server.js (host, user, password, database)

### Issue: Database tables not found
**Solution:**
1. Go to phpMyAdmin
2. Select travelix_db
3. Run the SQL queries from database_schema.sql again
4. Refresh the page

### Issue: Admin login not working
**Solution:**
1. Verify the credentials match exactly (case-sensitive)
2. Check if admin account exists in phpMyAdmin admins table
3. Try default credentials: admin@travelix.com / admin123

### Issue: Profile changes not saving
**Solution:**
1. Check browser console for error messages
2. Verify adminId is being stored correctly
3. Check MySQL permissions

---

## 📝 File Structure

```
TravelX/public/
├── admin.html                 # Admin dashboard (Frontend)
├── server.js                  # Node.js backend
├── package.json              # Dependencies
├── database.json             # Old JSON file (backup)
├── database_schema.sql       # MySQL database schema
├── setup_guide.md            # This file
├── index.html                # Main website
├── login.html                # User login
└── ...other files
```

---

## 🎨 Features

✅ Responsive Admin Dashboard
✅ Login Authentication (Database-based)
✅ Real-time Dashboard Charts
✅ Booking Management
✅ Message Management
✅ Profile Management
✅ Mobile Friendly
✅ Professional UI/UX
✅ Bootstrap 5 & Font Awesome
✅ Chart.js Integration
✅ MySQL Database
✅ RESTful API Backend

---

## 💡 Next Steps

1. **Customize** the branding and colors
2. **Add more features** like:
   - Export bookings to PDF
   - Email notifications
   - Advanced filters
   - Analytics reports
3. **Security enhancements**:
   - Hash passwords (bcrypt)
   - JWT tokens
   - Rate limiting
4. **Deploy** to a live server (Heroku, AWS, etc.)

---

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review browser console (F12) for error messages
3. Check Terminal/Console output
4. Verify all services are running (Apache, MySQL)

---

**Created:** February 24, 2026
**Version:** 1.0.0
**License:** Free to use

