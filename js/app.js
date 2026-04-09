// IELTS Vocabulary Dictation Game - Main Application

// Game Modes
const GAME_MODES = {
    DEFINITION: 'definition',  // Show Chinese definition, type English word
    LISTEN: 'listen'           // Play audio pronunciation, type English word
};

// DOM Elements
const elements = {
    definitionContent: document.getElementById('definitionContent'),
    wordInput: document.getElementById('wordInput'),
    submitBtn: document.getElementById('submitBtn'),
    feedbackSection: document.getElementById('feedbackSection'),
    feedbackStatus: document.getElementById('feedbackStatus'),
    exampleSection: document.getElementById('exampleSection'),
    exampleEn: document.getElementById('exampleEn'),
    exampleZh: document.getElementById('exampleZh'),
    confusionSection: document.getElementById('confusionSection'),
    confusionList: document.getElementById('confusionList'),
    nextBtn: document.getElementById('nextBtn'),
    resetBtn: document.getElementById('resetBtn'),
    progressFill: document.getElementById('progressFill'),
    currentIndex: document.getElementById('currentIndex'),
    totalWords: document.getElementById('totalWords'),
    correctCount: document.getElementById('correctCount'),
    wrongCount: document.getElementById('wrongCount'),
    gameArea: document.querySelector('.game-area'),
    // Mode selection elements
    definitionModeBtn: document.getElementById('definitionModeBtn'),
    listenModeBtn: document.getElementById('listenModeBtn'),
    audioBtn: document.getElementById('audioBtn')
};

// Game state
let currentWordData = null; // { word, definitions, exampleEn, exampleZh, confusions, index }
let currentWordIndex = -1;
let isAnswered = false;
let isReviewWord = false;
let currentGameMode = GAME_MODES.DEFINITION; // Default mode
let speechSynthesis = window.speechSynthesis;

// Parse compact vocabulary format: [word, definitions, example_en, example_zh, confusions]
function parseWordData(data, index) {
    const confusions = data[4].split('；').map(c => {
        const parts = c.split(':');
        return { word: parts[0], note: parts[1] || '' };
    });
    return {
        word: data[0],
        definitions: [data[1]],
        exampleEn: data[2],
        exampleZh: data[3],
        confusions: confusions,
        index: index
    };
}

// Initialize the game
function init() {
    // Set total words count
    elements.totalWords.textContent = vocabularyData.length;
    
    // Load progress
    let progress = loadProgress();
    
    // Initialize shuffled indices if not exists or reset
    if (!progress.shuffledIndices || progress.shuffledIndices.length === 0) {
        progress = initShuffledIndices(vocabularyData.length);
    }
    
    // Check if completed
    if (isCompleted()) {
        showCompletionScreen();
    } else {
        loadNextWord();
    }
    
    updateProgressUI();
    bindEvents();
}

// Bind event listeners
function bindEvents() {
    elements.submitBtn.addEventListener('click', handleSubmit);
    elements.wordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            if (isAnswered) {
                handleNext();
            } else {
                handleSubmit();
            }
        }
    });
    elements.nextBtn.addEventListener('click', handleNext);
    elements.resetBtn.addEventListener('click', handleReset);
    
    // Mode selection events
    elements.definitionModeBtn.addEventListener('click', () => switchMode(GAME_MODES.DEFINITION));
    elements.listenModeBtn.addEventListener('click', () => switchMode(GAME_MODES.LISTEN));
    
    // Audio button event
    elements.audioBtn.addEventListener('click', () => {
        if (currentWordData) {
            speakWord(currentWordData.word);
        }
    });
}

// Switch game mode
function switchMode(mode) {
    if (currentGameMode === mode) return;
    
    currentGameMode = mode;
    
    // Update UI
    elements.definitionModeBtn.classList.toggle('active', mode === GAME_MODES.DEFINITION);
    elements.listenModeBtn.classList.toggle('active', mode === GAME_MODES.LISTEN);
    
    // Reset and reload current word with new mode
    if (currentWordData) {
        displayCurrentWord();
    }
}

// Text-to-Speech: Speak a word
function speakWord(word) {
    if (!speechSynthesis) {
        console.warn('Speech synthesis not supported');
        return;
    }
    
    // Cancel any ongoing speech
    speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    utterance.rate = 0.8; // Slightly slower for clarity
    utterance.pitch = 1;
    
    speechSynthesis.speak(utterance);
}

// Display current word based on game mode
function displayCurrentWord() {
    if (!currentWordData) return;
    
    if (currentGameMode === GAME_MODES.DEFINITION) {
        // Definition mode: show Chinese definition
        const definitionHtml = currentWordData.definitions
            .map((def, i) => `<div class="definition-item">${i + 1}. ${def}</div>`)
            .join('');
        
        elements.definitionContent.innerHTML = definitionHtml;
        elements.audioBtn.style.display = 'none';
    } else {
        // Listen mode: show hint and play audio
        elements.definitionContent.innerHTML = `
            <div class="listen-hint">
                <div class="listen-icon">🔊</div>
                <div class="listen-text">请听读音，拼写单词</div>
            </div>
        `;
        elements.audioBtn.style.display = 'flex';
        
        // Auto-play the word after a short delay
        setTimeout(() => {
            speakWord(currentWordData.word);
        }, 500);
    }
    
    // Add review badge if this is a review word
    if (isReviewWord) {
        const badgeHtml = '<div class="review-badge">复习</div>';
        elements.definitionContent.innerHTML += badgeHtml;
    }
}

// Load next word (handles shuffled order and review queue)
function loadNextWord() {
    const result = getNextWordIndex();
    
    if (result.index === -1) {
        showCompletionScreen();
        return;
    }
    
    currentWordIndex = result.index;
    isReviewWord = result.isReview;
    currentWordData = parseWordData(vocabularyData[currentWordIndex], currentWordIndex);
    isAnswered = false;
    
    // Display word based on current game mode
    displayCurrentWord();
    
    // Reset input and feedback
    elements.wordInput.value = '';
    elements.wordInput.className = 'word-input';
    elements.wordInput.disabled = false;
    elements.wordInput.focus();
    elements.feedbackSection.style.display = 'none';
    elements.submitBtn.style.display = 'inline-block';
}

// Handle submit answer
function handleSubmit() {
    if (isAnswered) return;
    
    const userAnswer = elements.wordInput.value.trim().toLowerCase();
    
    if (!userAnswer) {
        shakeInput();
        return;
    }
    
    isAnswered = true;
    elements.wordInput.disabled = true;
    
    const correctWord = currentWordData.word.toLowerCase();
    const isCorrect = userAnswer === correctWord;
    
    if (isCorrect) {
        handleCorrectAnswer();
    } else {
        handleWrongAnswer(userAnswer);
    }
    
    updateProgressUI();
}

// Handle correct answer
function handleCorrectAnswer() {
    elements.wordInput.classList.add('correct');
    recordCorrect(currentWordData.word);
    
    // Show feedback
    elements.feedbackStatus.className = 'feedback-status correct';
    elements.feedbackStatus.innerHTML = `正确：<strong>${currentWordData.word}</strong>`;
    
    showFeedback();
}

// Handle wrong answer
function handleWrongAnswer(userAnswer) {
    elements.wordInput.classList.add('wrong');
    recordWrong(currentWordData.word);
    
    // Add to review queue (will appear after 5 words)
    addToReviewQueue(currentWordIndex);
    
    // Show feedback with explanation
    elements.feedbackStatus.className = 'feedback-status wrong';
    elements.feedbackStatus.innerHTML = `
        错误，你的答案 "<strong>${userAnswer}</strong>" 不正确。<br>
        正确答案是：<strong>${currentWordData.word}</strong><br>
        <small>此单词将在5个单词后再次出现复习</small>
    `;
    
    showFeedback();
}

// Show feedback section with example and confusions
function showFeedback() {
    // Show example
    if (currentWordData.exampleEn && currentWordData.exampleZh) {
        elements.exampleEn.textContent = currentWordData.exampleEn;
        elements.exampleZh.textContent = currentWordData.exampleZh;
        elements.exampleSection.style.display = 'block';
    } else {
        elements.exampleSection.style.display = 'none';
    }
    
    // Show confusion words
    if (currentWordData.confusions && currentWordData.confusions.length > 0) {
        const confusionHtml = currentWordData.confusions
            .map(conf => `
                <div class="confusion-item">
                    <div class="confusion-word">${conf.word}</div>
                    <div class="confusion-note">${conf.note}</div>
                </div>
            `)
            .join('');
        elements.confusionList.innerHTML = confusionHtml;
        elements.confusionSection.style.display = 'block';
    } else {
        elements.confusionSection.style.display = 'none';
    }
    
    // Show feedback section and hide submit button
    elements.feedbackSection.style.display = 'block';
    elements.submitBtn.style.display = 'none';
    
    // Focus on next button for easy keyboard navigation
    elements.nextBtn.focus();
}

// Handle next word
function handleNext() {
    loadNextWord();
    updateProgressUI();
}

// Update progress UI
function updateProgressUI() {
    const stats = getStats();
    const progress = loadProgress();
    
    // Update progress bar based on shown words + review queue
    const totalProgress = progress.shownWords.length + progress.reviewQueue.length;
    const progressPercent = Math.min((totalProgress / vocabularyData.length) * 100, 100);
    elements.progressFill.style.width = `${progressPercent}%`;
    
    // Update counters
    elements.currentIndex.textContent = progress.shownWords.length;
    elements.correctCount.textContent = stats.correctCount;
    elements.wrongCount.textContent = stats.wrongCount;
}

// Show completion screen
function showCompletionScreen() {
    const stats = getStats();
    const accuracy = stats.correctCount + stats.wrongCount > 0 
        ? Math.round((stats.correctCount / (stats.correctCount + stats.wrongCount)) * 100) 
        : 0;
    
    elements.gameArea.innerHTML = `
        <div class="completion-message">
            <h2>恭喜完成！</h2>
            <div class="completion-stats">
                <p>总词汇量：${stats.totalWords}</p>
                <p>正确：${stats.correctCount}</p>
                <p>错误：${stats.wrongCount}</p>
                <p>正确率：${accuracy}%</p>
            </div>
            <button class="restart-btn" onclick="restartGame()">重新开始</button>
        </div>
    `;
    
    elements.progressFill.style.width = '100%';
    elements.currentIndex.textContent = stats.totalWords;
}

// Restart the game
function restartGame() {
    resetProgress();
    // Re-initialize shuffled indices
    initShuffledIndices(vocabularyData.length);
    location.reload();
}

// Handle reset button
function handleReset() {
    if (confirm('确定要重置所有进度吗？')) {
        resetProgress();
        location.reload();
    }
}

// Shake input animation for empty input
function shakeInput() {
    elements.wordInput.style.animation = 'shake 0.5s';
    setTimeout(() => {
        elements.wordInput.style.animation = '';
    }, 500);
}

// Add shake animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Initialize game when DOM is ready
document.addEventListener('DOMContentLoaded', init);
