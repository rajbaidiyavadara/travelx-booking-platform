# TRAVELIX - Travel Management System
## Professional Admin Dashboard with MySQL Database

![Status](https://img.shields.io/badge/status-active-brightgreen)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-Free-green)

---

## 📝 Description

**TRAVELIX** is a complete travel management system with a professional admin dashboard. It allows administrators to manage bookings, view customer messages, track revenue, and manage their profiles - all from an intuitive web interface connected to a MySQL database.

### Key Highlights:
- ✅ **Database-Driven**: Real MySQL integration via phpMyAdmin
- ✅ **Modern Admin Dashboard**: Professional, responsive interface
- ✅ **Full CRUD Operations**: Create, Read, Update, Delete bookings
- ✅ **Real-Time Charts**: Visual booking trends
- ✅ **Message Management**: Handle customer inquiries
- ✅ **Profile Management**: Edit admin information
- ✅ **Mobile Responsive**: Works on all devices
- ✅ **RESTful API**: Complete backend for future mobile apps

---

## 📦 Project Structure

```
TravelX/public/
│
├── Frontend Files
│   ├── admin.html              # Admin Dashboard (Main)
│   ├── index.html              # Website Homepage
│   └── login.html              # User Login Page
│
├── Backend Files
│   ├── server.js               # Express.js Server
│   ├── package.json            # Dependencies
│   └── SETUP_GUIDE.md         # Installation Guide
│
├── Database
│   ├── database_schema.sql     # Complete SQL Schema
│   └── database.json           # Legacy JSON backup
│
└── Documentation
    ├── README.md               # This file
    ├── QUICK_START.md          # Quick reference
    └── SETUP_GUIDE.md          # Detailed setup
```

---

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Page structure
- **CSS3** - Professional styling
- **Bootstrap 5** - Responsive framework
- **JavaScript** - Client-side logic
- **Chart.js** - Data visualization
- **Font Awesome 6** - Icons
- **Google Fonts (Poppins)** - Typography

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL2** - Database driver
- **CORS** - Cross-origin requests
- **Body Parser** - JSON parsing

### Database
- **MySQL** - Relational database
- **phpMyAdmin** - Database management
- **XAMPP/WAMP** - Local development server

---

## ⚙️ Requirements

### System Requirements
- Windows, Mac, or Linux
- 512 MB RAM minimum
- 100 MB disk space

### Software Required
1. **XAMPP** or WAMP or LAMP
   - Apache web server
   - MySQL database
   - phpMyAdmin
   - Download: https://www.apachefriends.org/

2. **Node.js** (LTS recommended)
   - Version 14.0 or higher
   - Download: https://nodejs.org/

3. **Code Editor** (Visual Studio Code recommended)
   - Download: https://code.visualstudio.com/

---

## 🚀 Installation Guide

### Step 1: Start XAMPP Services
```
1. Open XAMPP Control Panel
2. Click "Start" for Apache
3. Click "Start" for MySQL
4. Wait for "Running" status (green)
```

### Step 2: Create MySQL Database
```
1. Go to http://localhost/phpmyadmin
2. Click "New" database
3. Name: travelix_db
4. Click "Create"
5. Select travelix_db → SQL tab
6. Import database_schema.sql
7. Click "Go" and wait for completion
```

### Step 3: Install Server Dependencies
```bash
cd d:\TravelX\public
npm install
```

Expected packages to install:
```
✓ express
✓ cors
✓ mysql2
✓ bcryptjs
✓ body-parser
```

### Step 4: Start the Server
```bash
npm start
```

Expected output:
```
✓ TRAVELIX Server Started!
✓ Server URL: http://localhost:3000
✓ Admin Panel: http://localhost:3000/admin.html
✓ Connected to phpMyAdmin Database! (travelix_db)
```

### Step 5: Access Admin Panel
```
URL: http://localhost:3000/admin.html
Email: admin@travelix.com
Password: admin123
```

---

## 🔑 Default Credentials

### Admin Accounts
```
Account 1 - Super Admin
├─ Email: admin@travelix.com
├─ Password: admin123
└─ Name: Super Admin

Account 2 - Manager
├─ Email: john@travelix.com
├─ Password: john123
└─ Name: John Manager
```

### Sample User Accounts (Testing)
```
User 1: bhavya123@gmail.com / 12345678
User 2: raj@example.com / raj123
User 3: mahizala@gmail.com / mahi123
```

---

## 📊 Database Schema

### Tables Included

#### 1. **admins** table
```sql
- id (INT, Primary Key, Auto Increment)
- name (VARCHAR 100)
- email (VARCHAR 100, UNIQUE)
- password (VARCHAR 255)
- phone (VARCHAR 15)
- address (TEXT)
- profile_image (VARCHAR 255)
- created_at (TIMESTAMP)
```

#### 2. **users** table
```sql
- id (INT, Primary Key)
- name (VARCHAR 100)
- email (VARCHAR 100, UNIQUE)
- password (VARCHAR 255)
- phone (VARCHAR 15)
- address (TEXT)
- profile_image (VARCHAR 255)
- created_at (TIMESTAMP)
```

#### 3. **bookings** table
```sql
- id (INT, Primary Key)
- destination (VARCHAR 100)
- checkin (DATE)
- checkout (DATE)
- guests (INT)
- status (ENUM: Pending, Confirmed, Cancelled)
- user_id (INT, Foreign Key)
- booking_date (TIMESTAMP)
- date (VARCHAR 50)
```

#### 4. **messages** table
```sql
- id (INT, Primary Key)
- name (VARCHAR 100)
- email (VARCHAR 100)
- subject (VARCHAR 200)
- message (LONGTEXT)
- date (VARCHAR 50)
- created_at (TIMESTAMP)
- is_read (BOOLEAN)
```

---

## 🎯 Features & Functionality

### Admin Dashboard Features

#### 1️⃣ **Dashboard Tab** (Overview)
- **Total Revenue**: Calculated from confirmed bookings
- **Confirmed Trips**: Count of approved bookings
- **Pending Requests**: Count of awaiting approval
- **New Messages**: Unread customer messages
- **6-Month Chart**: Booking trend visualization
- **Activity Feed**: Recent booking updates

#### 2️⃣ **Bookings Tab** (Management)
- View all bookings in table format
- See booking details:
  - Destination
  - Guest count
  - Check-in date
  - Current status
  - Booking ID
- Actions for pending bookings:
  - ✅ Approve (Confirm)
  - ❌ Cancel
  - 🗑️ Delete
- One-click refresh data

#### 3️⃣ **Messages Tab** (Communication)
- View all customer messages
- See sender details and email
- Read subject and message preview
- Full message modal popup
- Reply via email (mailto link)
- Delete messages
- Mark as read/unread

#### 4️⃣ **My Profile Tab** (Account Settings)
- View admin profile card
- Edit profile information:
  - Full name
  - Email (read-only)
  - Phone number
  - Address
- Save changes to database
- Reset form to original values

---

## 🔌 API Endpoints

### Authentication
```
POST /admin/login
├─ Body: { email, password }
└─ Response: { success, adminId, name, email, phone, address, token }

POST /login
├─ Body: { email, password }
└─ Response: { success, userId, user, message }
```

### Admin Management
```
GET /admin/data
└─ Response: { bookings: [], messages: [] }

GET /admin/profile/:adminId
└─ Response: { success, admin: {...} }

POST /admin/profile/update
├─ Body: { adminId, name, phone, address }
└─ Response: { success, message }
```

### Booking Management
```
GET /admin/data
└─ Response: All bookings and messages

POST /admin/status
├─ Body: { id, status }
└─ Response: { success, status }

POST /book
├─ Body: { destination, checkin, checkout, guests, user_id }
└─ Response: { success, message }

GET /user/bookings/:userId
└─ Response: { success, bookings: [] }
```

### Other
```
POST /admin/delete
├─ Body: { type: 'bookings'|'messages', id }
└─ Response: { success, message }

POST /contact
├─ Body: { name, email, subject, message }
└─ Response: { success, message }
```

---

## 🎨 UI/UX Features

### Design Elements
- **Color Scheme**: Orange (#fa9e1b) & Purple (#8d4fff) gradient
- **Typography**: Poppins font family
- **Layout**: Sidebar + Main content area
- **Responsive**: Works on desktop, tablet, mobile
- **Animations**: Smooth transitions and hover effects

### Interactive Components
- Responsive navigation sidebar
- Real-time data charts
- Modal dialogs for details
- Color-coded status badges
- Loading spinners
- Form validation
- Error messages

---

## 🔧 Configuration

### Database Connection (server.js)
```javascript
const db = mysql.createConnection({
    host: 'localhost',        // MySQL host
    user: 'root',             // MySQL username
    password: '',             // MySQL password (empty by default in XAMPP)
    database: 'travelix_db'   // Database name
});
```

### Port Configuration
```javascript
const PORT = 3000;  // Server runs on http://localhost:3000
```

### Change Configuration
1. Open `server.js` in editor
2. Modify credentials/host
3. Save file
4. Restart server: `npm start`

---

## 🐛 Troubleshooting

### Common Issues & Solutions

#### ❌ "Cannot connect to MySQL"
```
✓ Solution:
  1. Open XAMPP Control Panel
  2. Ensure MySQL is "Running"
  3. Check database name: travelix_db
  4. Verify credentials in server.js
```

#### ❌ "Connection refused: localhost:3000"
```
✓ Solution:
  1. Ensure npm start is running
  2. Check if port 3000 is free
  3. Kill other processes on port 3000
  4. Restart server
```

#### ❌ "Admin login fails"
```
✓ Solution:
  1. Verify exact credentials (case-sensitive)
  2. Check admin exists in MySQL admins table
  3. Ensure MySQL is running
  4. Check browser console (F12) for errors
```

#### ❌ "Dashboard is empty"
```
✓ Solution:
  1. Open browser DevTools (F12)
  2. Check Console for errors
  3. Check Network tab for failed requests
  4. Verify database tables exist
  5. Run: npm start to restart server
```

#### ❌ "Changes not saving to profile"
```
✓ Solution:
  1. Check adminId is being stored
  2. Verify MySQL profile update endpoint
  3. Check browser console for errors
  4. Ensure MySQL user has permissions
```

### Debug Tips
```bash
# Check if server is running
curl http://localhost:3000/admin/data

# View server logs
npm start  (shows detailed logs)

# Check MySQL from command line
mysql -u root -p (no password usually)
use travelix_db;
show tables;
select * from admins;
```

---

## 📱 Responsive Design

The admin panel is fully responsive:
- **Desktop** (1920px+): Full sidebar + large tables
- **Laptop** (1024px): Optimized layout
- **Tablet** (768px): Collapsible sidebar
- **Mobile** (320px): Stacked layout

---

## 🔐 Security Notes

Current Implementation:
- Passwords stored in plain text (development only)
- No password hashing
- No token validation

### For Production:
- [ ] Use bcryptjs to hash passwords
- [ ] Implement JWT tokens
- [ ] Add request validation
- [ ] Use HTTPS
- [ ] Add rate limiting
- [ ] Implement CORS properly
- [ ] Add database backups
- [ ] Use environment variables

---

## 📈 Future Enhancements

Planned Features:
- [ ] Export bookings to PDF
- [ ] Email notifications
- [ ] Advanced filtering/search
- [ ] Analytics reports
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] User activity logs
- [ ] SMS notifications
- [ ] Payment integration
- [ ] Mobile app

---

## 📞 Support & Help

### Get Help
1. Check SETUP_GUIDE.md for detailed instructions
2. Review QUICK_START.md for quick reference
3. Open browser console (F12) for error messages
4. Check server terminal output

### File Locations
- Setup Guide: `SETUP_GUIDE.md`
- Quick Start: `QUICK_START.md`
- Database: `database_schema.sql`
- Server: `server.js`
- Frontend: `admin.html`

---

## 📄 License & Usage

This project is free to use and modify. Perfect for:
- Learning web development
- Portfolio projects
- Small business management
- Travel agency operations
- Educational purposes

---

## 👨‍💻 Development Notes

### To Run in Development
```bash
cd d:\TravelX\public
npm install
npm start
```

### To Stop Server
```
Press Ctrl + C in Terminal
```

### To Restart
```bash
npm start
```

### View Database
```
http://localhost/phpmyadmin
Username: root
Password: (leave empty)
Database: travelix_db
```

---

## 🎓 Learning Resources

- **Bootstrap 5**: https://getbootstrap.com/
- **Chart.js**: https://www.chartjs.org/
- **Express.js**: https://expressjs.com/
- **MySQL**: https://www.mysql.com/
- **Node.js**: https://nodejs.org/

---

## ✨ Credits

- Bootstrap 5 Framework
- Chart.js Library
- Font Awesome Icons
- Google Fonts
- Express.js Community

---

**Version**: 1.0.0
**Last Updated**: February 24, 2026
**Status**: ✅ Production Ready

---

### Quick Links
- 📖 [Setup Guide](SETUP_GUIDE.md)
- ⚡ [Quick Start](QUICK_START.md)
- 🔧 [Database Schema](database_schema.sql)
- 💻 [Admin Panel](admin.html)

**Happy coding!** 🚀

