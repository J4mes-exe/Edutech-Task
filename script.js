// State variables
let currentCategory = '';
let currentIndex = 0;
let currentTest = [];
let currentTestIndex = 0;
let testScore = 0;
let testType = 1;

// Load category and show learning screen
function loadCategory(category) {
    currentCategory = category;
    currentIndex = 0;
    
    // Update active button
    document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Show learning screen
    document.getElementById('homeScreen').classList.add('hidden');
    document.getElementById('learningScreen').classList.remove('hidden');
    document.getElementById('testScreen').classList.add('hidden');
    document.getElementById('scoreScreen').classList.add('hidden');
    document.getElementById('scoresPage').classList.add('hidden');

    
    displayCard();
    
    // Save progress
    saveProgress();
}

// Display current flashcard
function displayCard() {
    const data = vocabulary[currentCategory][currentIndex];
    document.getElementById('flashcardImage').src = data.image;
    document.getElementById('wordDisplay').textContent = data.word;
    document.getElementById('progress').textContent = `Word ${currentIndex + 1} of ${vocabulary[currentCategory].length}`;
    
    // Update button states
    document.getElementById('prevBtn').disabled = currentIndex === 0;
    document.getElementById('nextBtn').disabled = currentIndex === vocabulary[currentCategory].length - 1;
}

// Navigate to previous card
function previousCard() {
    if (currentIndex > 0) {
        currentIndex--;
        displayCard();
    }
}

// Navigate to next card
function nextCard() {
    if (currentIndex < vocabulary[currentCategory].length - 1) {
        currentIndex++;
        displayCard();
    }
}

// Speak the current word using Web Speech API
function speakWord() {
    const word = vocabulary[currentCategory][currentIndex].word;
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.rate = 0.8;
    utterance.pitch = 1.2;
    speechSynthesis.speak(utterance);
}

// Start test with 10 random words
function startTest() {
    // Randomly select 10 words from current category
    const allWords = [...vocabulary[currentCategory]];
    currentTest = shuffleArray(allWords).slice(0, 10);
    currentTestIndex = 0;
    testScore = 0;
    testType = Math.random() < 0.5 ? 1 : 2; // Randomly choose test type (1 or 2)
    
    // Show test screen
    document.getElementById('learningScreen').classList.add('hidden');
    document.getElementById('testScreen').classList.remove('hidden');
    document.getElementById('scoreScreen').classList.add('hidden');
    
    document.getElementById('testTitle').textContent = testType === 1 ? 'Match the Image' : 'Build a Sentence';
    
    displayTestQuestion();
}

// Display current test question
function displayTestQuestion() {
    document.getElementById('testProgress').textContent = `Question ${currentTestIndex + 1} of ${currentTest.length}`;
    
    const question = currentTest[currentTestIndex];
    const content = document.getElementById('testContent');
    
    if (testType === 1) {
        // Test Type 1: Match the image
        const options = generateOptions(question.word);
        content.innerHTML = `
            <div class="test-question">
                <div class="flashcard-image">
                    <img src="${question.image}" alt="?">
                </div>
                <div class="question-text">What word matches this picture?</div>
                <div class="options">
                    ${options.map(opt => `
                        <button class="option-btn" onclick="checkAnswer('${opt}', '${question.word}')">${opt}</button>
                    `).join('')}
                </div>
            </div>
        `;
    } else {
    // Test Type 2: Build a sentence
    const template = sentenceTemplates[currentCategory][Math.floor(Math.random() * sentenceTemplates[currentCategory].length)];
    const options = generateOptions(question.word);
    const sentenceParts = template.template.split('___');
    content.innerHTML = `
        <div class="test-question">
            <div class="question-text">Complete the sentence:</div>
            
            <!-- Add the image -->
            <div class="flashcard-image">
                <img src="${question.image}" alt="?">
            </div>
            
            <div class="sentence-builder">
                <span class="sentence-word">${sentenceParts[0]}</span>
                <span class="sentence-word" style="background: #f5576c;">___</span>
                ${sentenceParts[1] ? `<span class="sentence-word">${sentenceParts[1]}</span>` : ''}
            </div>
            <div class="options">
                ${options.map(opt => `
                    <button class="option-btn" onclick="checkAnswer('${opt}', '${question.word}')">${opt}</button>
                `).join('')}
            </div>
        </div>
    `;
}

}

// Generate 4 multiple choice options (1 correct + 3 wrong)
function generateOptions(correctAnswer) {
    const allWords = vocabulary[currentCategory].map(item => item.word);
    const options = [correctAnswer];
    
    while (options.length < 4) {
        const randomWord = allWords[Math.floor(Math.random() * allWords.length)];
        if (!options.includes(randomWord)) {
            options.push(randomWord);
        }
    }
    
    return shuffleArray(options);
}

// Check if answer is correct
function checkAnswer(selected, correct) {
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === correct) {
            btn.classList.add('correct');
        }
        if (btn.textContent === selected && selected !== correct) {
            btn.classList.add('incorrect');
        }
    });
    
    if (selected === correct) {
        testScore++;
    }
    
    // Show next button
    const content = document.getElementById('testContent');
    const nextBtn = document.createElement('button');
    nextBtn.className = 'next-question-btn';
    nextBtn.textContent = currentTestIndex < currentTest.length - 1 ? 'Next Question' : 'See Results';
    nextBtn.onclick = nextTestQuestion;
    content.appendChild(nextBtn);
}

// Move to next test question or show results
function nextTestQuestion() {
    currentTestIndex++;
    if (currentTestIndex < currentTest.length) {
        displayTestQuestion();
    } else {
        showScore();
    }
}

// Display score screen with results
function showScore() {
    document.getElementById('testScreen').classList.add('hidden');
    document.getElementById('scoreScreen').classList.remove('hidden');
    
    const percentage = (testScore / currentTest.length) * 100;
    let emoji, message;
    
    if (percentage >= 90) {
        emoji = '⭐🌟✨';
        message = "Excellent! You're a star!";
    } else if (percentage >= 70) {
        emoji = '👏🎉';
        message = "Great job! Keep it up!";
    } else if (percentage >= 50) {
        emoji = '💪😊';
        message = "Good try! Practice makes perfect!";
    } else {
        emoji = '🌟📚';
        message = "Don't give up! Try again!";
    }
    
    document.getElementById('scoreEmoji').textContent = emoji;
    document.getElementById('scoreDisplay').textContent = `${testScore} out of ${currentTest.length}`;
    document.getElementById('scoreMessage').textContent = message;
    
    // Save test result to localStorage
    saveTestResult(testScore, currentTest.length);
}

// Return to learning screen from score screen
function backToLearning() {
    document.getElementById('scoreScreen').classList.add('hidden');
    document.getElementById('learningScreen').classList.remove('hidden');
}

// Shuffle array (Fisher-Yates algorithm)
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Save progress to localStorage
function saveProgress() {
    const progress = {
        category: currentCategory,
        index: currentIndex,
        lastAccessed: new Date().toISOString()
    };
    localStorage.setItem('englishLearningProgress', JSON.stringify(progress));
}

// Save test result to localStorage
function saveTestResult(score, total) {
    const results = JSON.parse(localStorage.getItem('testResults') || '[]');
    results.push({
        category: currentCategory,
        score: score,
        total: total,
        date: new Date().toISOString()
    });
    localStorage.setItem('testResults', JSON.stringify(results));
}

// Load saved progress from localStorage
function loadProgress() {
    const saved = localStorage.getItem('englishLearningProgress');
    if (saved) {
        const progress = JSON.parse(saved);
        if (vocabulary[progress.category]) {
            currentCategory = progress.category;
            currentIndex = progress.index;
        }
    }
}

function showScoresPage() {
    document.getElementById('homeScreen').classList.add('hidden');
    document.getElementById('learningScreen').classList.add('hidden');
    document.getElementById('testScreen').classList.add('hidden');
    document.getElementById('scoreScreen').classList.add('hidden');
    document.getElementById('scoresPage').classList.remove('hidden');

    loadScores();
}

function loadScores() {
    const results = JSON.parse(localStorage.getItem('testResults') || '[]');
    const container = document.getElementById('scoresList');

    if (results.length === 0) {
        container.innerHTML = "<p>No tests taken yet.</p>";
        return;
    }

    container.innerHTML = results.map(r => `
        <div class="score-entry">
            <div><strong>${r.category.toUpperCase()}</strong></div>
            <div>${r.score}/${r.total}</div>
            <div>${new Date(r.date).toLocaleString()}</div>
        </div>
    `).join('');
}
function backToHome() {
    document.getElementById('scoresPage').classList.add('hidden');
    document.getElementById('homeScreen').classList.remove('hidden');
}




// Load progress when page loads
window.addEventListener('load', loadProgress);