const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// 1. Home Page (Collection)
router.get('/', async (req, res) => {
    try {
        const books = await Book.find();
        res.render('index', { books });
    } catch (err) {
        res.status(500).send("Error loading home page");
    }
});

// 2. Inventory Page (Table View)
router.get('/inventory', async (req, res) => {
    try {
        const books = await Book.find();
        res.render('inventory', { books });
    } catch (err) {
        res.status(500).send("Error loading inventory");
    }
});

// 3. Add Page (Render form)
router.get('/add', (req, res) => {
    res.render('add', { book: null });
});

// 4. Edit Page (Render form with data)
router.get('/edit/:id', async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        res.render('add', { book });
    } catch (err) {
        res.redirect('/inventory');
    }
});

// 5. Save/Update Route (Handle Form Post)
router.post('/save-book', async (req, res) => {
    try {
        const { id, title, author, category, price, quantity, description } = req.body;
        const updateData = { title, author, category, price, quantity, description };
        
        // Agar nayi image upload hui hai
        if (req.file) {
            updateData.image = req.file.filename;
        }

        if (id && id.length > 0) {
            // Edit/Update mode
            await Book.findByIdAndUpdate(id, updateData);
        } else {
            // Add new mode
            const newBook = new Book({ ...updateData, image: req.file ? req.file.filename : '' });
            await newBook.save();
        }
        res.redirect('/inventory');
    } catch (err) {
        res.status(500).send("Error saving data");
    }
});

// 6. Delete Route
router.post('/delete/:id', async (req, res) => {
    try {
        await Book.findByIdAndDelete(req.params.id);
        res.redirect('/inventory');
    } catch (err) {
        res.status(500).send("Error deleting book");
    }
});

module.exports = router;