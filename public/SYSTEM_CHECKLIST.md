# TRAVELIX System - Setup Verification Checklist

## ✅ Pre-Installation Checklist

### Software Installation
- [ ] XAMPP installed (Apache, MySQL, phpMyAdmin)
- [ ] Node.js installed (version 14+)
- [ ] Code editor installed (VS Code recommended)
- [ ] Git installed (optional but recommended)

### Project Files
- [ ] Downloaded/cloned TravelX project
- [ ] Files in: `d:\TravelX\public\`
- [ ] All files present (see list below)

---

## 📋 Files in Your TravelX/public Folder

### ✅ Frontend Files (Web Pages)
- [x] `admin.html` - Admin dashboard (created/updated)
- [ ] `index.html` - Main website
- [ ] `login.html` - User login page

### ✅ Backend Files (Server)
- [x] `server.js` - Node.js server (created/updated)
- [x] `package.json` - Dependencies (created/updated)

### ✅ Database Files
- [x] `database_schema.sql` - MySQL schema (CREATED)
- [ ] `database.json` - Legacy JSON backup

### ✅ Documentation Files
- [x] `README.md` - Project documentation (CREATED)
- [x] `SETUP_GUIDE.md` - Detailed setup guide (CREATED)
- [x] `QUICK_START.md` - Quick reference (CREATED)
- [x] `API_DOCUMENTATION.md` - API reference (CREATED)
- [x] `SYSTEM_CHECKLIST.md` - This file (CREATED)

---

## 🚀 Installation & Setup Steps

### Step 1: Start Services
```
□ Open XAMPP Control Panel
  □ Click "Start" for Apache
  □ Click "Start" for MySQL
  □ Wait for green "Running" status
```

### Step 2: Create Database
```
□ Go to http://localhost/phpmyadmin
□ Click "New" database
□ Enter name: travelix_db
□ Click "Create"
□ Select travelix_db
□ Click "SQL" tab
□ Copy entire content from: database_schema.sql
□ Paste into SQL editor
□ Click "Go"
□ Wait for success message
□ Verify 4 tables created:
  □ admins
  □ users
  □ bookings
  □ messages
```

### Step 3: Install Node Dependencies
```
□ Open Terminal/Command Prompt
□ Navigate to: d:\TravelX\public
□ Run: npm install
□ Wait for "added X packages"
□ Check no errors
```

### Step 4: Start Server
```
□ In Terminal, run: npm start
□ Verify output:
  □ ✓ TRAVELIX Server Started!
  □ ✓ Server URL: http://localhost:3000
  □ ✓ Admin Panel: http://localhost:3000/admin.html
  □ ✓ Connected to phpMyAdmin Database!
```

### Step 5: Test The System
```
□ Open browser
□ Go to: http://localhost:3000/admin.html
□ See login page? YES ☐
□ Login with:
  Email: admin@travelix.com
  Password: admin123
□ See dashboard? YES ☐
□ Can see stats? YES ☐
□ Can see bookings? YES ☐
```

---

## ✅ Functionality Verification

### Login System
```
□ Login page displays correctly
□ Invalid credentials show error
□ Valid credentials login successfully
□ Admin name displays in header
□ Dashboard loads after login
```

### Dashboard Tab
```
□ Total Revenue shows $0 or calculated value
□ Confirmed Trips count shows
□ Pending Requests count shows
□ New Messages count shows
□ Chart displays (6-month booking trend)
□ Activity log shows recent bookings
```

### Bookings Tab
```
□ All bookings display in table
□ Booking columns show:
  □ ID
  □ Destination
  □ Guests
  □ Date
  □ Status badge (color-coded)
□ Pending bookings show action buttons:
  □ Green checkmark (Approve)
  □ Red X (Cancel)
□ All bookings show delete button
□ Buttons are clickable
□ Refresh button works
```

### Messages Tab
```
□ All messages display in table
□ Message columns show:
  □ Date
  □ Sender name
  □ Email
  □ Subject
  □ Message preview
□ View button works (opens modal)
□ Modal shows full message
□ Reply button works (opens email client)
□ Delete button works after confirmation
```

### Profile Tab
```
□ Admin profile card displays
□ Admin name shows
□ Admin email shows
□ Profile form shows:
  □ Name input (editable)
  □ Email input (disabled/read-only)
  □ Phone input (editable)
  □ Address input (editable)
□ Save button saves to database
□ Alert shows confirmation message
□ Profile name updates in header
□ Reset button clears changes
```

### Logout
```
□ Logout button visible
□ Clicking logout reloads page
□ Login form displays again
□ Session cleared
```

---

## 🔌 API Endpoints Verification

Test these endpoints (use Postman or curl):

### Admin Endpoints
```
□ POST /admin/login
  Request: {"email":"admin@travelix.com","password":"admin123"}
  Expected: {"success":true,"adminId":1,...}

□ GET /admin/data
  Expected: {"bookings":[...],"messages":[...]}

□ GET /admin/profile/1
  Expected: {"success":true,"admin":{...}}

□ POST /admin/profile/update
  Request: {"adminId":1,"name":"Test","phone":"123","address":"Test"}
  Expected: {"success":true,...}

□ POST /admin/status
  Request: {"id":1,"status":"Confirmed"}
  Expected: {"success":true,...}

□ POST /admin/delete
  Request: {"type":"bookings","id":1}
  Expected: {"success":true,...}
```

---

## 🗄️ Database Verification

### Check Database Contents

1. Open http://localhost/phpmyadmin
2. Select travelix_db

```
Admins Table
□ 2 admin records present
□ admin@travelix.com exists
□ john@travelix.com exists

Users Table
□ 3 user records present
□ bhavya123@gmail.com exists
□ raj@example.com exists
□ mahizala@gmail.com exists

Bookings Table
□ 5 booking records present
□ Various destinations (Jamnagar, Bali, Paris, Tokyo, Venice)
□ Statuses mixed (Pending, Confirmed)

Messages Table
□ 4 message records present
□ Various senders
□ Various subjects
```

---

## ⚙️ Configuration Verification

### server.js Database Connection
```
Line 18-22:
□ host: 'localhost'
□ user: 'root'
□ password: '' (empty for XAMPP)
□ database: 'travelix_db'
```

### admin.html API URLs
```
□ Login URL: http://localhost:3000/admin/login
□ Data URL: http://localhost:3000/admin/data
□ Profile URL: http://localhost:3000/admin/profile/update
□ Status URL: http://localhost:3000/admin/status
□ Delete URL: http://localhost:3000/admin/delete
```

---

## 🐛 Troubleshooting Checklist

### If Login Fails
```
□ Server is running? (check Terminal)
□ MySQL is running? (check XAMPP)
□ Credentials correct? (admin@travelix.com / admin123)
□ Check browser console (F12) for errors
□ Check server Terminal output for errors
```

### If Dashboard is Empty
```
□ Database tables exist? (check phpMyAdmin)
□ Sample data exists? (run database_schema.sql)
□ Server requests show 200 status? (F12 > Network)
□ Open Console (F12) for any errors
□ Restart server: npm start
```

### If Can't Connect to Database
```
□ MySQL started? (XAMPP Control Panel)
□ Database travelix_db exists? (phpMyAdmin)
□ Credentials correct in server.js?
□ No other apps using port 3306? (MySQL)
```

### If Server Won't Start
```
□ Node.js installed? (npm --version)
□ Dependencies installed? (npm install)
□ Port 3000 free? (Kill other processes)
□ No syntax errors in server.js?
□ Check Terminal output for specific error
```

---

## 📝 During Development

### Make Changes
```
□ Edit admin.html → Refresh browser
□ Edit server.js → Restart: npm start
□ Edit database → Restart: npm start
□ Check console (F12) for JavaScript errors
□ Check Terminal for backend errors
```

### Testing Tips
```
□ Use multiple browser tabs (dev & test accounts)
□ Check phpMyAdmin between operations
□ Clear browser cache if issues: Ctrl+Shift+Delete
□ Reload page: Ctrl+F5 (hard refresh)
□ Monitor Terminal for live logs
```

---

## 🎯 Success Criteria

You've completed setup successfully when:

✅ XAMPP Apache and MySQL are running
✅ Database travelix_db exists with 4 tables
✅ npm install completed without errors
✅ npm start shows "Connected to phpMyAdmin Database!"
✅ http://localhost:3000/admin.html loads login page
✅ Can login with admin@travelix.com / admin123
✅ Dashboard displays with data and charts
✅ Can navigate all tabs (Dashboard, Bookings, Messages, Profile)
✅ Can edit profile and save changes
✅ All API endpoints respond correctly
✅ No errors in browser console (F12)
✅ No errors in Terminal/server logs

---

## 🚀 Next Steps After Setup

### Immediate
1. [ ] Test all features as listed above
2. [ ] Try different admin/user accounts
3. [ ] Create sample bookings (if UI supports)
4. [ ] Add/delete messages
5. [ ] Update booking statuses

### Short Term
1. [ ] Customize colors and branding
2. [ ] Add more admin accounts
3. [ ] Export features (PDF, CSV)
4. [ ] Image upload for profiles
5. [ ] Email notifications

### Long Term
1. [ ] Deploy to live server
2. [ ] Add password hashing (bcryptjs)
3. [ ] Implement JWT tokens
4. [ ] Mobile app version
5. [ ] Payment integration

---

## 📞 Quick Reference

### Important URLs
```
Admin Dashboard: http://localhost:3000/admin.html
phpMyAdmin:      http://localhost/phpmyadmin
Server API:      http://localhost:3000
```

### Important Credentials
```
MySQL:
  User: root
  Password: (empty)
  Database: travelix_db

Admin:
  Email: admin@travelix.com
  Password: admin123
```

### Important Commands
```
npm install     - Install dependencies
npm start       - Start server
Ctrl+C          - Stop server
```

### Important Files
```
server.js           - Backend
admin.html          - Frontend
database_schema.sql - Database
package.json        - Dependencies
```

---

## 📊 System Status Check

Run these commands to verify system is working:

### Check Node.js
```bash
node --version
npm --version
```
Should show version numbers.

### Check MySQL Connection
```bash
mysql -u root
use travelix_db;
show tables;
exit;
```
Should show 4 tables.

### Check Server Response
```bash
curl http://localhost:3000/admin/data
```
Should return JSON with bookings and messages.

---

## ✨ Final Verification

Before considering setup complete, verify:

| Item | Status | Notes |
|------|--------|-------|
| XAMPP Running | ✓ or ✗ | Both Apache & MySQL |
| Database Created | ✓ or ✗ | travelix_db with 4 tables |
| npm Dependencies | ✓ or ✗ | No errors during install |
| Server Running | ✓ or ✗ | npm start successful |
| Login Works | ✓ or ✗ | Admin account accessible |
| Dashboard Loads | ✓ or ✗ | Shows stats & charts |
| All Tabs Work | ✓ or ✗ | Bookings, Messages, Profile |
| API Endpoints | ✓ or ✗ | Respond correctly |
| No Console Errors | ✓ or ✗ | F12 shows no errors |
| No Server Errors | ✓ or ✗ | Terminal shows no errors |

---

**Created:** February 24, 2026
**Status:** Setup Ready v1.0.0
**Time to Setup:** ~30 minutes
**Difficulty:** ⭐⭐ (Easy to Moderate)

