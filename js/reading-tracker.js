/* ========================================
   BITE SIZE JAPAN - READING TRACKER
   Uses localStorage to save reading progress
======================================== */

const ReadingTracker = {

    storageKey: "biteSizeJapanReading",

    // Get all saved reading information
    getAll() {

        try {
            return JSON.parse(
                localStorage.getItem(this.storageKey)
            ) || {};

        } catch (error) {

            return {};

        }

    },


    // Get information for one book
    getBook(bookId) {

        const books = this.getAll();

        return books[bookId] || {
            started: false,
            completed: false,
            currentPage: 1,
            totalPages: 0
        };

    },


    // Save reading progress
    updateProgress(bookId, currentPage, totalPages) {

        const books = this.getAll();

        const book = books[bookId] || {
            started: true,
            completed: false
        };

        book.started = true;
        book.currentPage = currentPage;
        book.totalPages = totalPages;
        book.lastRead = new Date().toISOString();

        // Automatically mark the book as completed
        if (currentPage >= totalPages) {
            book.completed = true;
            book.completedDate = new Date().toISOString();
        }

        books[bookId] = book;

        localStorage.setItem(
            this.storageKey,
            JSON.stringify(books)
        );

    },


    // Manually mark a book as completed
    markCompleted(bookId, totalPages) {

        const books = this.getAll();

        books[bookId] = {
            ...books[bookId],
            started: true,
            completed: true,
            currentPage: totalPages,
            totalPages: totalPages,
            completedDate: new Date().toISOString()
        };

        localStorage.setItem(
            this.storageKey,
            JSON.stringify(books)
        );

    },


    // Count completed books
    getCompletedCount() {

        const books = this.getAll();

        return Object.values(books).filter(
            book => book.completed
        ).length;

    }

};
