/* ========================================
   BITE SIZE JAPAN - READING TRACKER
======================================== */

const ReadingTracker = {

    storageKey: "biteSizeJapanReading",

    getAll() {
        try {
            return JSON.parse(
                localStorage.getItem(this.storageKey)
            ) || {};
        } catch (error) {
            return {};
        }
    },

    getBook(bookId) {
        const books = this.getAll();

        return books[bookId] || {
            started: false,
            completed: false,
            currentPage: 1,
            totalPages: 0
        };
    },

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

        if (currentPage >= totalPages) {
            book.completed = true;
            book.completedDate =
                book.completedDate || new Date().toISOString();
        }

        books[bookId] = book;

        localStorage.setItem(
            this.storageKey,
            JSON.stringify(books)
        );
    },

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

    getCompletedCount() {
        const books = this.getAll();

        return Object.values(books).filter(
            book => book.completed
        ).length;
    }

};
