# TRAVELIX - Quick Start Checklist

## ✅ Before You Start (One-time setup)

- [ ] Install XAMPP from https://www.apachefriends.org/
- [ ] Install Node.js from https://nodejs.org/
- [ ] Start XAMPP Control Panel
- [ ] Click "Start" for Apache & MySQL

## 📊 Setup Database (One-time)

1. [ ] Go to http://localhost/phpmyadmin
2. [ ] Click "New" → Create database: `travelix_db`
3. [ ] Copy entire content from **database_schema.sql**
4. [ ] Click SQL tab → Paste → Click "Go"
5. [ ] Wait for confirmation message

## 🚀 Run the Server (Every time)

```bash
cd d:\TravelX\public
npm install
npm start
```

Wait for this message:
```
✓ TRAVELIX Server Started!
✓ Admin Panel: http://localhost:3000/admin.html
```

## 🔐 First Login

1. Go to: **http://localhost:3000/admin.html**
2. Email: **admin@travelix.com**
3. Password: **admin123**

## 📋 What You Can Do

| Feature | Where | What |
|---------|-------|------|
| View Stats | Dashboard | Revenue, Trips, Messages |
| Manage Bookings | Bookings Tab | Approve/Cancel/Delete |
| Read Messages | Messages Tab | View & Reply |
| Edit Profile | My Profile Tab | Update Name, Phone, Address |

## 🆘 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Server won't start | Check if port 3000 is free |
| Login fails | Use exact credentials: admin@travelix.com / admin123 |
| No database | Run database_schema.sql in phpMyAdmin |
| MySQL not working | Start it in XAMPP Control Panel |

## 📁 Important Files

| File | Purpose |
|------|---------|
| admin.html | Admin Dashboard |
| server.js | Backend API Server |
| database_schema.sql | Database Setup |
| package.json | Dependencies |

## 🛠️ File Locations

```
d:\TravelX\public\
├── admin.html              ← Admin Dashboard
├── server.js               ← Run: node server.js
├── package.json            ← Run: npm install
└── database_schema.sql     ← Import in phpMyAdmin
```

---

## Test the Connection

1. Open browser → http://localhost:3000/admin.html
2. Should see login page
3. Login with: admin@travelix.com / admin123
4. Should see dashboard with data

## Database Credentials in server.js

If you customize MySQL:
```javascript
// Line 18-22 in server.js
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Change if different
    password: '',      // Add password if set
    database: 'travelix_db'  // Database name
});
```

---

## 📞 Emergency Quick Fixes

**Nothing displays on dashboard?**
- Check Console (F12) for errors
- Make sure /admin/data endpoint is working

**Can't login?**
- Type password carefully (case-sensitive)
- Check if MySQL is running
- Verify admin@travelix.com exists in admins table

**Server crashes?**
- Check Terminal for error messages
- Restart with: npm start
- Check if port 3000 is busy

---

**Status Check Command:**
```bash
curl http://localhost:3000/admin/data
```
Should return JSON with bookings and messages.

