import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, Calendar, FileText, User, Building } from 'lucide-react';
import './Bookshelf.css';
import { myBooks, getSpineColor, getSpineWidth } from '../data/booksData';
import Reveal from './Reveal';
import Footer from './Footer';

const BookSpine = ({ book, index, onClick, isSelected }) => {
    const spineColor = getSpineColor(index);
    const spineWidth = getSpineWidth(index);

    return (
        <motion.div
            className="book-spine"
            style={{
                '--spine-color': spineColor,
                '--spine-width': `${spineWidth}px`,
            }}
            onClick={() => onClick(book)}
            whileHover={{
                y: -10,
                rotateY: -15,
                transition: { duration: 0.2 }
            }}
            animate={isSelected ? {
                y: -20,
                rotateY: -30,
                scale: 1.05
            } : {}}
        >
            <div className="book-spine-content">
                <span className="book-spine-title">{book.title}</span>
            </div>
            <div className="book-spine-edge"></div>
        </motion.div>
    );
};

const BookDetail = ({ book, bookData, onClose, isLoading }) => {
    const getCoverUrl = () => {
        if (book.cover) {
            return book.cover;
        }
        if (bookData?.imageLinks?.thumbnail) {
            return bookData.imageLinks.thumbnail
                .replace('http://', 'https://')
                .replace('zoom=1', 'zoom=2');
        }
        if (bookData?.imageLinks?.smallThumbnail) {
            return bookData.imageLinks.smallThumbnail.replace('http://', 'https://');
        }
        return `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`;
    };

    const coverUrl = getCoverUrl();

    return (
        <motion.div
            className="book-detail-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                className="book-detail-container"
                initial={{ scale: 0.8, opacity: 0, rotateY: -90 }}
                animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                exit={{ scale: 0.8, opacity: 0, rotateY: 90 }}
                transition={{ type: "spring", damping: 20 }}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="book-detail-cover">
                    <img
                        src={coverUrl}
                        alt={book.title}
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                        }}
                    />
                    <div className="book-cover-placeholder" style={{ display: 'none' }}>
                        <BookOpen size={48} />
                        <span>{book.title}</span>
                    </div>
                </div>

                <div className="book-detail-info">
                    <h2 className="book-detail-title">
                        {bookData?.title || book.title}
                    </h2>

                    {isLoading ? (
                        <div className="book-detail-loading">
                            <div className="loading-spinner"></div>
                            <span>Loading book details...</span>
                        </div>
                    ) : bookData ? (
                        <>
                            {bookData.authors && (
                                <div className="book-detail-meta">
                                    <User size={16} />
                                    <span>{bookData.authors.join(', ')}</span>
                                </div>
                            )}
                            {bookData.publishedDate && (
                                <div className="book-detail-meta">
                                    <Calendar size={16} />
                                    <span>{bookData.publishedDate}</span>
                                </div>
                            )}
                            {bookData.pageCount && (
                                <div className="book-detail-meta">
                                    <FileText size={16} />
                                    <span>{bookData.pageCount} pages</span>
                                </div>
                            )}
                            {bookData.publisher && (
                                <div className="book-detail-meta">
                                    <Building size={16} />
                                    <span>{bookData.publisher}</span>
                                </div>
                            )}
                            {bookData.description && (
                                <p className="book-detail-description">
                                    {bookData.description.length > 300
                                        ? bookData.description.substring(0, 300) + '...'
                                        : bookData.description}
                                </p>
                            )}
                            {bookData.categories && (
                                <div className="book-detail-subjects">
                                    {bookData.categories.slice(0, 5).map((category, i) => (
                                        <span key={i} className="subject-tag">
                                            {category}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        <p className="book-detail-description">
                            ISBN: {book.isbn}
                        </p>
                    )}

                    <button className="book-return-btn" onClick={onClose}>
                        <BookOpen size={18} />
                        Return to Shelf
                    </button>
                </div>

                <button className="book-detail-close" onClick={onClose}>
                    <X size={24} />
                </button>
            </motion.div>
        </motion.div>
    );
};

const Bookshelf = () => {
    const [selectedBook, setSelectedBook] = useState(null);
    const [bookData, setBookData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [booksPerShelf, setBooksPerShelf] = useState(30);

    useEffect(() => {
        const calculateBooksPerShelf = () => {
            const width = window.innerWidth;
            if (width < 640) {
                setBooksPerShelf(6);
            } else if (width < 1024) {
                setBooksPerShelf(18);
            } else if (width < 1280) {
                setBooksPerShelf(20);
            } else {
                setBooksPerShelf(30);
            }
        };

        calculateBooksPerShelf();
        window.addEventListener('resize', calculateBooksPerShelf);
        return () => window.removeEventListener('resize', calculateBooksPerShelf);
    }, []);

    const fetchBookData = async (isbn) => {
        setIsLoading(true);
        try {
            const response = await fetch(
                `https://www.googleapis.com/books/v1/volumes?q=isbn:${isbn}`
            );
            const data = await response.json();

            if (data.items && data.items.length > 0) {
                const volumeInfo = data.items[0].volumeInfo;
                setBookData(volumeInfo);
            } else {
                setBookData(null);
            }
        } catch (error) {
            console.error('Failed to fetch book data:', error);
            setBookData(null);
        } finally {
            setIsLoading(false);
        }
    };

    const handleBookClick = (book) => {
        setSelectedBook(book);
        fetchBookData(book.isbn);
    };

    const handleClose = () => {
        setSelectedBook(null);
        setBookData(null);
    };

    return (
        <>
            <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
                <div className="mb-12">
                    <Reveal>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">My Bookshelf</h1>
                        <p className="text-gray-400 text-lg max-w-2xl">
                            A collection of books I've read and loved. Click on any book to see its details.
                        </p>
                    </Reveal>
                </div>

                <Reveal delay={0.2}>
                    <div className="bookshelf-container">
                        {Array.from({ length: Math.ceil(myBooks.length / booksPerShelf) }, (_, shelfIndex) => {
                            const startIdx = shelfIndex * booksPerShelf;
                            const shelfBooks = myBooks.slice(startIdx, startIdx + booksPerShelf);
                            return (
                                <div key={shelfIndex} className="bookshelf">
                                    <div className="bookshelf-books">
                                        {shelfBooks.map((book, bookIndex) => (
                                            <BookSpine
                                                key={book.isbn}
                                                book={book}
                                                index={startIdx + bookIndex}
                                                onClick={handleBookClick}
                                                isSelected={selectedBook?.isbn === book.isbn}
                                            />
                                        ))}
                                    </div>
                                    <div className="bookshelf-shelf"></div>
                                </div>
                            );
                        })}
                    </div>
                </Reveal>
            </section>

            <Footer />

            <AnimatePresence>
                {selectedBook && (
                    <BookDetail
                        book={selectedBook}
                        bookData={bookData}
                        onClose={handleClose}
                        isLoading={isLoading}
                    />
                )}
            </AnimatePresence>
        </>
    );
};

export default Bookshelf;
