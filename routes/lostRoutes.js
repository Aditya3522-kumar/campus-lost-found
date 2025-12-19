const express = require('express')
const router = express.Router()
const LostItem = require('../models/LostItem')

// =====================
// Category selection page
// =====================
router.get('/category', (req, res) => {
  res.render('lost/categoryLost') // existing category page
})

// =====================
// Show Report Lost Form
// =====================
router.get('/report', (req, res) => {
  const category = req.query.category || ''
  res.render('lost/reportLost', { category })
})

// =====================
// POST: Save Lost Item to DB
// =====================
router.post('/report', async (req, res) => {
  console.log('RAW BODY:', req.body)
  try {
    const {
      itemName,
      category,
      description,
      dateLost,
      location,
      reporterName,
      reporterContact,
      contact, // in case your input used name "contact"
    } = req.body

    const newItem = new LostItem({
      itemName: itemName || '',
      category: category || req.body.category || 'others',
      description: description || '',
      locationLost: location || req.body.location || '',
      dateLost: dateLost || new Date(),
      reporterName:
        reporterName || req.body.reporterName || req.body.name || 'Anonymous',
      reporterContact:
        reporterContact || req.body.reporterContact || contact || '',
    })

    await newItem.save()
    console.log('Saved LostItem:', newItem)

    // ✅ Flash message for success
    req.flash('success_msg', 'Lost item reported successfully!')
    res.redirect('/lost')
  } catch (err) {
    console.error(err)

    // ✅ Flash message for error
    req.flash('error_msg', 'Error saving lost item. Please try again.')
    res.redirect('/lost/report')
  }
})

// =====================
// GET: List all Lost Items
// =====================
router.get('/', async (req, res) => {
  try {
    const items = await LostItem.find().sort({ createdAt: -1 })
    res.render('lost/lostItems', { items, category: null })
  } catch (err) {
    console.error(err)
    req.flash('error_msg', 'Error loading lost items.')
    res.redirect('/')
  }
})

// =====================
// GET: List Lost Items by Category
// =====================
router.get('/category/:cat', async (req, res) => {
  try {
    const cat = req.params.cat
    const items = await LostItem.find({ category: cat }).sort({ createdAt: -1 })
    res.render('lost/lostItems', { items, category: cat })
  } catch (err) {
    console.error(err)
    req.flash('error_msg', 'Error loading category items.')
    res.redirect('/lost')
  }
})

// =====================
// Claim Item Routes
// =====================
router.get('/claim/:id', async (req, res) => {
  try {
    const item = await LostItem.findById(req.params.id)
    res.render('lost/claimItem', { item })
  } catch (err) {
    console.error(err)
    req.flash('error_msg', 'Error fetching item for claim.')
    res.redirect('/lost')
  }
})

router.post('/claim/:id', async (req, res) => {
  try {
    await LostItem.findByIdAndUpdate(req.params.id, { claimed: true })
    req.flash('success_msg', 'Item claimed successfully!')
    res.redirect('/lost')
  } catch (err) {
    console.error(err)
    req.flash('error_msg', 'Error claiming the item.')
    res.redirect('/lost')
  }
})

module.exports = router
