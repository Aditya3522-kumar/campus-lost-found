const express = require('express')
const path = require('path')
const connectDB = require('./config/db')
const expressLayouts = require('express-ejs-layouts')
const session = require('express-session')
const flash = require('connect-flash')

const app = express()

// Connect to MongoDB
connectDB()

// =====================
// Middleware
// =====================
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, 'public')))

// Express session
app.use(
  session({
    secret: 'lostfoundsecret',
    resave: false,
    saveUninitialized: true,
  })
)

// Connect flash
app.use(flash())

// Global variables for flash messages
app.use((req, res, next) => {
  res.locals.success_msg = req.flash('success_msg')
  res.locals.error_msg = req.flash('error_msg')
  next()
})

// =====================
// EJS + Layout setup
// =====================
app.use(expressLayouts)
app.set('layout', 'layout') // default layout: views/layout.ejs
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

// =====================
// Routes
// =====================
app.use('/', require('./routes/index'))
app.use('/lost', require('./routes/lostRoutes'))
app.use('/found', require('./routes/foundRoutes'))

// =====================
// Optional: 404 Handler
// =====================
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page Not Found' })
})

// =====================
// Start server
// =====================
const PORT = 3000
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
)
