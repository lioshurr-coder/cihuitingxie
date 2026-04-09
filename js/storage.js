// LocalStorage Management for IELTS Vocabulary Game

const STORAGE_KEY = 'ielts_vocabulary_progress';

// Default progress state
const defaultProgress = {
    currentIndex: 0,
    correctCount: 0,
    wrongCount: 0,
    masteredWords: [],
    wrongWords: [],
    completed: false,
    // Review queue: words to review with countdown (appear after 5 words)
    reviewQueue: [], // [{wordIndex: number, countdown: number}]
    // Shuffled indices for non-repeating order
    shuffledIndices: [],
    // Track shown words in current session
    shownWords: [],
    // Current position in shuffled array
    shufflePosition: 0
};

// Load progress from LocalStorage
function loadProgress() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (e) {
        console.error('Error loading progress:', e);
    }
    return { ...defaultProgress };
}

// Save progress to LocalStorage
function saveProgress(progress) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
        console.error('Error saving progress:', e);
    }
}

// Reset all progress
function resetProgress() {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
        console.error('Error resetting progress:', e);
    }
    return { ...defaultProgress };
}

// Initialize shuffled indices for a new game
function initShuffledIndices(totalWords) {
    const progress = loadProgress();
    // Create array [0, 1, 2, ..., totalWords-1]
    const indices = Array.from({length: totalWords}, (_, i) => i);
    // Fisher-Yates shuffle
    for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    progress.shuffledIndices = indices;
    progress.shufflePosition = 0;
    progress.shownWords = [];
    progress.reviewQueue = [];
    saveProgress(progress);
    return progress;
}

// Get next word index (handles review queue and shuffled order)
function getNextWordIndex() {
    const progress = loadProgress();
    
    // First, check if any words in review queue are ready (countdown <= 0)
    const readyForReview = progress.reviewQueue.filter(item => item.countdown <= 0);
    if (readyForReview.length > 0) {
        // Get the oldest one (FIFO)
        const reviewItem = readyForReview[0];
        // Remove from queue
        progress.reviewQueue = progress.reviewQueue.filter(item => item.wordIndex !== reviewItem.wordIndex);
        saveProgress(progress);
        return { index: reviewItem.wordIndex, isReview: true };
    }
    
    // Decrement countdown for all items in review queue
    progress.reviewQueue = progress.reviewQueue.map(item => ({
        ...item,
        countdown: item.countdown - 1
    }));
    
    // Get next word from shuffled indices
    if (progress.shufflePosition >= progress.shuffledIndices.length) {
        // All words shown, check if review queue has pending words
        if (progress.reviewQueue.length > 0) {
            // Get the one with lowest countdown
            const nextReview = progress.reviewQueue.reduce((min, item) => 
                item.countdown < min.countdown ? item : min
            );
            progress.reviewQueue = progress.reviewQueue.filter(item => item.wordIndex !== nextReview.wordIndex);
            saveProgress(progress);
            return { index: nextReview.wordIndex, isReview: true };
        }
        return { index: -1, isReview: false }; // Game complete
    }
    
    const wordIndex = progress.shuffledIndices[progress.shufflePosition];
    progress.shufflePosition++;
    progress.shownWords.push(wordIndex);
    saveProgress(progress);
    return { index: wordIndex, isReview: false };
}

// Add word to review queue (appears after 5 words)
function addToReviewQueue(wordIndex) {
    const progress = loadProgress();
    // Check if already in queue
    const exists = progress.reviewQueue.find(item => item.wordIndex === wordIndex);
    if (!exists) {
        progress.reviewQueue.push({
            wordIndex: wordIndex,
            countdown: 5 // Will appear after 5 other words
        });
        saveProgress(progress);
    }
}

// Record a correct answer
function recordCorrect(word) {
    const progress = loadProgress();
    progress.correctCount++;
    if (!progress.masteredWords.includes(word)) {
        progress.masteredWords.push(word);
    }
    // Remove from wrongWords if previously wrong
    const wrongIndex = progress.wrongWords.indexOf(word);
    if (wrongIndex > -1) {
        progress.wrongWords.splice(wrongIndex, 1);
    }
    saveProgress(progress);
    return progress;
}

// Record a wrong answer
function recordWrong(word) {
    const progress = loadProgress();
    progress.wrongCount++;
    if (!progress.wrongWords.includes(word)) {
        progress.wrongWords.push(word);
    }
    saveProgress(progress);
    return progress;
}

// Move to next word
function nextWord() {
    const progress = loadProgress();
    progress.currentIndex++;
    
    // Check if completed
    if (progress.currentIndex >= vocabularyData.length) {
        progress.completed = true;
    }
    
    saveProgress(progress);
    return progress;
}

// Get current word index
function getCurrentIndex() {
    const progress = loadProgress();
    return progress.currentIndex;
}

// Get statistics
function getStats() {
    const progress = loadProgress();
    return {
        currentIndex: progress.currentIndex,
        totalWords: vocabularyData.length,
        correctCount: progress.correctCount,
        wrongCount: progress.wrongCount,
        masteredWords: progress.masteredWords,
        wrongWords: progress.wrongWords,
        completed: progress.completed
    };
}

// Check if game is completed
function isCompleted() {
    const progress = loadProgress();
    return progress.completed || progress.currentIndex >= vocabularyData.length;
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        loadProgress,
        saveProgress,
        resetProgress,
        recordCorrect,
        recordWrong,
        nextWord,
        getCurrentIndex,
        getStats,
        isCompleted
    };
}
