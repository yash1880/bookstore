const Book = require('../models/Book');

// Save ya Update handle karne ka controller
exports.saveBook = async (req, res) => {
    try {
        const { id, title, author, category, price, quantity, description } = req.body;
        
        // Data object prepare karna
        const bookData = { title, author, category, price, quantity, description };
        
        // Agar nayi image upload ki gayi hai, toh uska naam add karo
        if (req.file) {
            bookData.image = req.file.filename;
        }

        if (id && id.length > 0) {
            // EDIT/UPDATE MODE
            await Book.findByIdAndUpdate(id, bookData);
            console.log("Book updated!");
        } else {
            // ADD MODE
            // Agar image nahi hai toh default handle karein
            const newBook = new Book({ ...bookData, image: req.file ? req.file.filename : 'default.jpg' });
            await newBook.save();
            console.log("New Book Added!");
        }
        res.redirect('/');
    } catch (err) {
        console.error("Error saving book:", err);
        res.status(500).send("Server Error");
    }
};

// Form dikhane wala controller
exports.getAddBookPage = (req, res) => {
    res.render('add', { book: null });
};

exports.getEditBookPage = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        res.render('add', { book: book });
    } catch (err) {
        res.redirect('/');
    }
};