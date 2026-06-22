const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please provide a book title'],
            trim: true,
            minlength: [1, 'Title must be at least 1 character'],
            maxlength: [100, 'Title cannot exceed 100 characters']
        },
        author: {
            type: String,
            required: [true, 'Please provide an author name'],
            trim: true,
            minlength: [1, 'Author name must be at least 1 character'],
            maxlength: [50, 'Author name cannot exceed 50 characters']
        },
        category: {
            type: String,
            required: [true, 'Please provide a category'],
            trim: true,
            minlength: [1, 'Category must be at least 1 character'],
            maxlength: [30, 'Category cannot exceed 30 characters']
        },
        price: {
            type: Number,
            required: [true, 'Please provide a price'],
            min: [0, 'Price cannot be negative'],
            max: [999999.99, 'Price cannot exceed 999,999.99'],
            set: (val) => Math.round(val * 100) / 100
        },
        quantity: {
            type: Number,
            required: [true, 'Please provide a quantity'],
            min: [0, 'Quantity cannot be negative'],
            default: 0
        },
        description: {
            type: String,
            trim: true,
            maxlength: [500, 'Description cannot exceed 500 characters'],
            default: ''
        },
        image: {
            type: String,
            required: [true, 'Book cover image is required']
        }
    },
    {
        timestamps: true
    }
);

// Index for faster queries
BookSchema.index({ title: 'text', author: 'text', category: 'text' });

module.exports = mongoose.model('Book', BookSchema);