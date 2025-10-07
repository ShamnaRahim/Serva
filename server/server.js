// server/server.js
require ('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser')
const cors = require('cors');
const path = require('path')
const {connectDB} = require ('./config/connection')
const serviceRoutes = require('./routes/services')
const popularCardsRoutes = require('./routes/popular-service-cards')
const SignupRoutes = require('./routes/signup')
const LoginRoute = require('./routes/login')
const SetProfile = require('./routes/provider/set-profile')
const AdminLoginRoute = require('./routes/Admin/login')
const PaginationRoutes = require('./routes/Pagination')
const {verifyToken} = require('./utils/jwt')
const app = express();
const PORT = 5000;

// Middleware

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:3000', //is used to allow your frontend (React app) — which is running on localhost:3000 — to communicate with your backend (Express app), typically running on localhost:5000.
  credentials:true
}));

// Static and Routes
app.use('/api/services',serviceRoutes)
app.use('/api/popular-cards', popularCardsRoutes)
app.use('/api',SignupRoutes)
app.use('/api',LoginRoute)
app.use('/api/',SetProfile)
app.use('/api/',AdminLoginRoute)
app.use('/api/',PaginationRoutes)
app.use('/assets',express.static(path.join(__dirname,'assets')));

// Routes
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from server!' });
});

// Start server after DB connects
connectDB().then(()=> {
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
})


function authenticate(req, res, next) {
  const token = req.cookies.token;
  if (!token) return res.status(401).send("No token provided");

  try {
    const user = verifyToken(token);
    req.user = user;
    next();
  } catch (err) {
    return res.status(403).send("Invalid or expired token");
  }
}

function requireAdmin(req, res, next) {
  if (req.user?.role === 'admin') return next();
  return res.status(403).send("Admin only");
}


