const express = require('express')
const router = express.Router()
const FoundItem = require('../models/FoundItem')
const multer = require('multer')

// =====================
// Multer config
// =====================
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads')
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname)
  },
})
const upload = multer({ storage: storage })

// =====================
// Category selection page
// =====================
router.get('/category', (req, res) => {
  res.render('found/categoryFound')
})

// =====================
// Show report form
// =====================
router.get('/report', (req, res) => {
  const category = req.query.category || ''
  res.render('found/reportFound', { category })
})

// =====================
// GET random found items
// =====================
router.get('/random', async (req, res) => {
  try {
    const items = await FoundItem.aggregate([{ $sample: { size: 10 } }]) // 10 random items
    res.render('found/randomFoundItems', { items })
  } catch (err) {
    console.error(err)
    req.flash('error_msg', 'Error loading random items.')
    res.redirect('/')
  }
})

// =====================
// POST: Save found item
// =====================
router.post('/report', upload.single('image'), async (req, res) => {
  try {
    const {
      itemName,
      description,
      locationFound,
      dateFound,
      finderName,
      finderContact,
      category,
    } = req.body

    const newItem = new FoundItem({
      itemName,
      description,
      locationFound,
      dateFound,
      finderName,
      finderContact,
      category: category || 'others',
      imageUrl: req.file ? '/uploads/' + req.file.filename : null,
    })

    await newItem.save()

    // ✅ Flash message for success
    req.flash('success_msg', 'Found item reported successfully!')
    res.redirect('/found/random')
  } catch (err) {
    console.error(err)

    // ✅ Flash message for error
    req.flash('error_msg', 'Error saving found item. Please try again.')
    res.redirect('/found/report')
  }
})

// =====================
// GET: All found items
// =====================
router.get('/', async (req, res) => {
  try {
    const items = await FoundItem.find().sort({ createdAt: -1 })
    res.render('found/foundItems', { items, category: null })
  } catch (err) {
    console.error(err)
    req.flash('error_msg', 'Error loading found items.')
    res.redirect('/')
  }
})

// =====================
// GET: Found items by category
// =====================
router.get('/category/:cat', async (req, res) => {
  try {
    const cat = req.params.cat
    const items = await FoundItem.find({ category: cat }).sort({
      createdAt: -1,
    })
    res.render('found/foundItems', { items, category: cat })
  } catch (err) {
    console.error(err)
    req.flash('error_msg', 'Error loading category items.')
    res.redirect('/found')
  }
})

module.exports = router
