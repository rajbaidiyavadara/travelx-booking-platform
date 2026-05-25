const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 4000;

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../web')));

// --- MYSQL CONNECTION ---
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      
    password: '',      
    database: 'travelix_db'
});

let mysqlConnected = false;
db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err.message);
        console.log('⚠ Using JSON file storage for bus bookings');
    } else {
        console.log('✓ Connected to phpMyAdmin Database! (travelix_db)');
        mysqlConnected = true;
    }
});

// --- HELPER FUNCTIONS ---
const queryDB = (sql, values = []) => {
    return new Promise((resolve, reject) => {
        db.query(sql, values, (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });
};

// --- ROUTES ---

// 1. ADMIN LOGIN
app.post('/admin/login', (req, res) => {
    const { email, password } = req.body;
    const query = "SELECT id, name, phone, address, profile_image FROM admins WHERE email = ? AND password = ?";

    db.query(query, [email, password], (err, results) => {
        if (err) return res.status(500).json({ success: false, message: 'Database error' });
        
        if (results.length > 0) {
            const admin = results[0];
            res.json({ 
                success: true, 
                adminId: admin.id,
                name: admin.name,
                email: email,
                phone: admin.phone,
                address: admin.address,
                profile_image: admin.profile_image,
                token: 'secure_token_' + admin.id
            });
        } else {
            res.status(401).json({ success: false, message: 'Invalid Admin Credentials' });
        }
    });
});

// 2. GET ADMIN PROFILE
app.get('/admin/profile/:adminId', (req, res) => {
    const { adminId } = req.params;
    const query = "SELECT id, name, email, phone, address, profile_image FROM admins WHERE id = ?";

    db.query(query, [adminId], (err, results) => {
        if (err || results.length === 0) return res.status(404).json({ success: false, message: 'Admin not found' });
        res.json({ success: true, admin: results[0] });
    });
});

// 3. UPDATE ADMIN PROFILE
app.post('/admin/profile/update', (req, res) => {
    const { adminId, name, phone, address } = req.body;
    const query = "UPDATE admins SET name = ?, phone = ?, address = ? WHERE id = ?";

    db.query(query, [name, phone, address, adminId], (err, result) => {
        if (err) return res.status(500).json({ success: false, message: 'Error updating profile' });
        res.json({ success: true, message: 'Profile updated successfully' });
    });
});

// 4. USER REGISTER
app.post('/register', (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.json({ success: false, message: "All fields are required!" });
    
    const query = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    db.query(query, [name, email, password], (err, result) => {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') return res.json({ success: false, message: "Email already registered!" });
            return res.json({ success: false, message: "Registration error: " + err.message });
        }
        res.json({ 
            success: true, 
            message: "Registration Successful! You can now login.",
            userId: result.insertId,
            userName: name,
            userEmail: email
        });
    });
});

// 5. USER LOGIN
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const query = "SELECT id, name, email FROM users WHERE email = ? AND password = ?";

    db.query(query, [email, password], (err, results) => {
        if (err) return res.status(500).json({ success: false, message: 'Database error' });
        
        if (results.length > 0) {
            const user = results[0];
            res.json({ success: true, userId: user.id, user: user.name, message: "Login Successful" });
        } else {
            res.json({ success: false, message: "Invalid Email or Password" });
        }
    });
});

// 6. USER PROFILE
app.get('/user/profile/:userId', (req, res) => {
    const { userId } = req.params;
    const query = "SELECT id, name, email, phone, address FROM users WHERE id = ?";

    db.query(query, [userId], (err, results) => {
        if (err || results.length === 0) return res.status(404).json({ success: false, message: 'User not found' });
        res.json({ success: true, user: results[0] });
    });
});

// 7. BOOKING API
app.post('/book', (req, res) => {
    const { destination, checkin, checkout, guests, user_id } = req.body;
    const bookingDate = new Date().toLocaleDateString('en-IN');
    const query = "INSERT INTO bookings (destination, checkin, checkout, guests, user_id, date) VALUES (?, ?, ?, ?, ?, ?)";

    db.query(query, [destination, checkin, checkout, guests, user_id, bookingDate], (err, result) => {
        if (err) return res.status(500).json({ success: false, message: 'Booking error' });
        res.json({ success: true, message: "Booking Received!" });
    });
});

// 8. GET ALL ADMIN DATA (Dashboard)
app.get('/admin/data', (req, res) => {
    const data = {};
    db.query("SELECT * FROM bookings ORDER BY id DESC", (err, bookings) => {
        if (err) return res.status(500).json({ success: false, message: 'Error fetching bookings' });
        data.bookings = bookings;
        
        db.query("SELECT * FROM bus_seat_booking ORDER BY id DESC", (err, busBookings) => {
            if (err) data.bus_bookings = [];
            else data.bus_bookings = busBookings;
            
            db.query("SELECT * FROM messages ORDER BY id DESC", (err, messages) => {
                if (err) return res.status(500).json({ success: false, message: 'Error fetching messages' });
                data.messages = messages;
                res.json(data);
            });
        });
    });
});

// 9. UPDATE BOOKING STATUS
app.post('/admin/status', (req, res) => {
    const { id, status } = req.body;
    db.query("UPDATE bookings SET status = ? WHERE id = ?", [status, id], (err, result) => {
        if (err) return res.status(500).json({ success: false, message: 'Error updating status' });
        res.json({ success: true, message: 'Status updated', status });
    });
});

// 10. DELETE BOOKING OR MESSAGE
app.post('/admin/delete', (req, res) => {
    const { type, id } = req.body;
    if (!['bookings', 'messages'].includes(type)) return res.status(400).json({ success: false, message: 'Invalid type' });
    
    db.query(`DELETE FROM ${type} WHERE id = ?`, [id], (err, result) => {
        if (err) return res.status(500).json({ success: false, message: 'Error deleting item' });
        res.json({ success: true, message: 'Item deleted' });
    });
});

// 10.5. BUS BOOKING STATUS UPDATE (From Admin Panel)
app.post('/bus-book/status', (req, res) => {
    const { booking_id, status } = req.body;
    if (mysqlConnected) {
        db.query("UPDATE bus_seat_booking SET status = ? WHERE booking_id = ?", [status, booking_id], (err, result) => {
            if (err) return res.status(500).json({ success: false, message: 'Error updating status' });
            res.json({ success: true, message: 'Bus booking status updated', status });
        });
    }
});

// 10.6. BUS BOOKING DELETE
app.post('/bus-book/delete', (req, res) => {
    const { booking_id } = req.body;
    if (mysqlConnected) {
        db.query("DELETE FROM bus_seat_booking WHERE booking_id = ?", [booking_id], (err, result) => {
            if (err) return res.status(500).json({ success: false, message: 'Error deleting booking' });
            res.json({ success: true, message: 'Bus booking deleted' });
        });
    }
});

// 12. CONTACT FORM SUBMISSION
app.post('/contact', (req, res) => {
    const { name, email, subject, message } = req.body;
    const date = new Date().toLocaleDateString('en-IN');
    db.query("INSERT INTO messages (name, email, subject, message, date) VALUES (?, ?, ?, ?, ?)", [name, email, subject, message, date], (err, result) => {
        if (err) return res.status(500).json({ success: false, message: 'Error sending message' });
        res.json({ success: true, message: 'Message received successfully!' });
    });
});

// ==========================================
// SEAT SELECTION API LOGIC
// ==========================================

// 13. Fetch occupied seats
app.get('/api/occupied-seats', async (req, res) => {
    const { date, route } = req.query;
    
    try {
        const rows = await queryDB(
            'SELECT seat_number FROM bus_seat_booking WHERE travel_date = ? AND route = ? AND status = "Confirmed"',
            [date, route]
        );
        
        let occupiedSeats = [];
        
        rows.forEach(row => {
            if (row.seat_number) {
                const seatsArray = row.seat_number.toString().split(',').map(s => parseInt(s.trim()));
                occupiedSeats = occupiedSeats.concat(seatsArray);
            }
        });

        res.json({ success: true, occupiedSeats });
    } catch (error) {
        console.error("Occupied Seats Error:", error);
        res.status(500).json({ success: false, message: 'Database error fetching seats' });
    }
});

// 14. Book selected seats (UPDATED WITH BUS TIME)
app.post('/api/book-seats', async (req, res) => {
    // Destructuring me busTime add kar diya gaya hai
    const { passengerName, email, phone, route, travelDate, checkoutDate, totalDays, busType, busTime, paymentMethod, seats, upiId, totalFare } = req.body;

    if (!seats || seats.length === 0) {
        return res.status(400).json({ success: false, message: 'No seats selected' });
    }

    const bookingId = 'QB-' + Math.floor(10000 + Math.random() * 90000);
    const combinedSeats = seats.join(', ');

    try {
        // Query me bus_time column add kiya hai
        await queryDB(
            `INSERT INTO bus_seat_booking 
            (booking_id, passenger_name, email, phone, route, travel_date, checkout_date, total_days, bus_type, bus_time, payment_method, upi_id, seat_number, fare, status) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [bookingId, passengerName, email, phone, route, travelDate, checkoutDate || null, totalDays || 1, busType, busTime, paymentMethod, upiId || null, combinedSeats, totalFare, 'Confirmed']
        );
        
        res.json({ success: true, message: 'Booking completely saved to Database!', bookingId: bookingId });
    } catch (error) {
        console.error("MySQL Error Details:", error);
        res.status(500).json({ success: false, message: 'DB Error: ' + error.message }); 
    }
});

// ==========================================
// REFUND & CANCELLATION API LOGIC 
// ==========================================

// 15. Fetch ticket details for Cancellation Page
app.get('/api/fetch-booking', async (req, res) => {
    const { bookingId, phone } = req.query;
    try {
        const rows = await queryDB(
            'SELECT * FROM bus_seat_booking WHERE booking_id = ? AND phone = ?',
            [bookingId, phone]
        );
        
        if (rows.length > 0) {
            res.json({ success: true, booking: rows[0] });
        } else {
            res.json({ success: false, message: 'Invalid PNR or Phone Number. No booking found.' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Database error' });
    }
});

// 16. Process Ticket Cancellation & Refund Calculation
app.post('/api/cancel-booking', async (req, res) => {
    const { bookingId } = req.body;
    try {
        const check = await queryDB('SELECT status, fare FROM bus_seat_booking WHERE booking_id = ?', [bookingId]);
        
        if(check.length === 0) return res.json({ success: false, message: 'Booking not found.' });
        if(check[0].status === 'Cancelled') return res.json({ success: false, message: 'Ticket is already cancelled.' });

        // Update database to Cancelled
        await queryDB('UPDATE bus_seat_booking SET status = "Cancelled" WHERE booking_id = ?', [bookingId]);

        // Calculate 75% refund amount
        const refundAmount = Math.round(check[0].fare * 0.75);

        res.json({ 
            success: true, 
            message: `Success! Ticket Cancelled.\n\nA refund of ₹${refundAmount} (75% of fare) has been initiated and will reflect in your account in 3-5 business days.` 
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Failed to process cancellation' });
    }
});

// --- SERVER START ---
app.listen(PORT, () => {
    console.log(`\n✓ TRAVELIX Server Started!`);
    console.log(`✓ Server URL: http://localhost:${PORT}`);
    console.log(`✓ Admin Panel: http://localhost:${PORT}/admin.html\n`);
});