// AI Code Reviewer - Frontend JavaScript

// Animated Particles
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 100;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 1;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(88, 166, 255, ${this.opacity})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        // Draw connections
        particles.forEach((p1, i) => {
            particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(88, 166, 255, ${0.2 * (1 - distance / 100)})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Initialize particles on page load
// Code Matrix Background
function initCodeMatrix() {
    const codeMatrix = document.querySelector('.code-matrix');
    if (!codeMatrix) return;

    const codeSnippets = [
        'function analyze(code) {',
        '  const issues = [];',
        '  if (hasVulnerability()) {',
        '    issues.push(security);',
        '  }',
        '  return issues;',
        '}',
        '',
        'class CodeReviewer {',
        '  constructor() {',
        '    this.ai = new GPT4();',
        '  }',
        '',
        '  async review(code) {',
        '    const result = await',
        '      this.ai.analyze(code);',
        '    return result;',
        '  }',
        '}',
        '',
        'const security = {',
        '  level: "high",',
        '  type: "XSS",',
        '  fix: "sanitize input"',
        '};',
        '',
    ];

    let matrixContent = '';
    for (let i = 0; i < 100; i++) {
        matrixContent += codeSnippets.join('\n') + '\n';
    }

    codeMatrix.textContent = matrixContent;
}

// Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    // Play sound effect (будет добавлено позже)
    playSound('toggle');
}

// Sound Effects using Web Audio API
const audioContext = new (window.AudioContext || window.webkitAudioContext)();
let soundEnabled = localStorage.getItem('soundEnabled') !== 'false';

function playSound(type) {
    if (!soundEnabled) return;

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    switch(type) {
        case 'toggle':
            oscillator.frequency.value = 800;
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
            break;

        case 'click':
            oscillator.frequency.value = 600;
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.05);
            break;

        case 'success':
            // Успешный звук (три ноты вверх)
            const notes = [523.25, 659.25, 783.99]; // C, E, G
            notes.forEach((freq, index) => {
                const osc = audioContext.createOscillator();
                const gain = audioContext.createGain();
                osc.connect(gain);
                gain.connect(audioContext.destination);
                osc.frequency.value = freq;
                gain.gain.setValueAtTime(0.15, audioContext.currentTime + index * 0.1);
                gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + index * 0.1 + 0.2);
                osc.start(audioContext.currentTime + index * 0.1);
                osc.stop(audioContext.currentTime + index * 0.1 + 0.2);
            });
            break;

        case 'error':
            oscillator.frequency.value = 200;
            gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
            break;

        case 'analyzing':
            // Звук анализа (пульсирующий)
            oscillator.frequency.value = 440;
            gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
            for (let i = 0; i < 3; i++) {
                gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + i * 0.2 + 0.1);
                gainNode.gain.linearRampToValueAtTime(0.05, audioContext.currentTime + i * 0.2 + 0.2);
            }
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.8);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.8);
            break;
    }
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    localStorage.setItem('soundEnabled', soundEnabled);
    playSound('toggle');
    return soundEnabled;
}

window.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initCodeMatrix();
    initTheme();

    // Theme toggle handler
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }

    // Sound toggle handler
    const soundToggleBtn = document.getElementById('sound-toggle-btn');
    const soundIconOn = document.querySelector('.sound-icon-on');
    const soundIconOff = document.querySelector('.sound-icon-off');

    if (soundToggleBtn) {
        // Set initial state
        if (!soundEnabled) {
            soundIconOn.classList.add('hidden');
            soundIconOff.classList.remove('hidden');
        }

        soundToggleBtn.addEventListener('click', () => {
            const enabled = toggleSound();
            if (enabled) {
                soundIconOn.classList.remove('hidden');
                soundIconOff.classList.add('hidden');
            } else {
                soundIconOn.classList.add('hidden');
                soundIconOff.classList.remove('hidden');
            }
        });
    }
});

const API_URL = '/api';

// DOM Elements
const codeInput = document.getElementById('code-input');
const languageSelect = document.getElementById('language');
const severitySelect = document.getElementById('severity');
const reviewBtn = document.getElementById('review-btn');
const clearCodeBtn = document.getElementById('clear-code-btn');
const charCount = document.getElementById('char-count');
const resultsSection = document.getElementById('results-section');
const errorSection = document.getElementById('error-section');
const errorMessage = document.getElementById('error-message');
const retryBtn = document.getElementById('retry-btn');

// Result elements
const scoreCircle = document.getElementById('score-circle');
const scoreValue = document.getElementById('score-value');
const scoreTitle = document.getElementById('score-title');
const summaryEl = document.getElementById('summary');
const securityIssues = document.getElementById('security-issues');
const performanceIssues = document.getElementById('performance-issues');
const qualityIssues = document.getElementById('quality-issues');
const suggestionsList = document.getElementById('suggestions-list');
const refactoredSection = document.getElementById('refactored-section');
const refactoredCode = document.getElementById('refactored-code');
const copyRefactoredBtn = document.getElementById('copy-refactored');
const toggleDiffBtn = document.getElementById('toggle-diff-btn');
const codeView = document.getElementById('code-view');
const diffView = document.getElementById('diff-view');
const originalCodeDiff = document.getElementById('original-code-diff');
const refactoredCodeDiff = document.getElementById('refactored-code-diff');

let originalCodeForDiff = '';
let currentReviewResult = null; // Store current review for export
let currentFile = null; // Store current uploaded file

// File upload elements
const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const uploadBtn = document.getElementById('upload-btn');
const fileInfo = document.getElementById('file-info');
const fileNameSpan = document.getElementById('file-name');
const fileSizeSpan = document.getElementById('file-size');
const removeFileBtn = document.getElementById('remove-file-btn');

// Export buttons
const exportJsonBtn = document.getElementById('export-json-btn');
const exportMdBtn = document.getElementById('export-md-btn');
const exportPdfBtn = document.getElementById('export-pdf-btn');

// Badges
const securityCount = document.getElementById('security-count');
const performanceCount = document.getElementById('performance-count');
const qualityCount = document.getElementById('quality-count');
const suggestionsCount = document.getElementById('suggestions-count');

// Metadata
const modelInfo = document.getElementById('model-info');
const tokensInfo = document.getElementById('tokens-info');
const timeInfo = document.getElementById('time-info');

// Tabs
const tabs = document.querySelectorAll('.tab');
const tabPanels = document.querySelectorAll('.tab-panel');

// History elements
const historySidebar = document.getElementById('history-sidebar');
const historyToggleBtn = document.getElementById('history-toggle-btn');
const historyCloseBtn = document.getElementById('history-close-btn');
const clearHistoryBtn = document.getElementById('clear-history-btn');
const historyList = document.getElementById('history-list');

// Auth elements
const signInBtn = document.getElementById('sign-in-btn');
const userInfo = document.getElementById('user-info');
const userName = document.getElementById('user-name');
const logoutBtn = document.getElementById('logout-btn');
const loginModal = document.getElementById('login-modal');
const registerModal = document.getElementById('register-modal');

// Event Listeners
codeInput.addEventListener('input', updateCharCount);
reviewBtn.addEventListener('click', reviewCode);
clearCodeBtn.addEventListener('click', clearCode);
retryBtn.addEventListener('click', () => {
    errorSection.classList.add('hidden');
    codeInput.focus();
});
copyRefactoredBtn.addEventListener('click', copyRefactoredCode);
toggleDiffBtn.addEventListener('click', toggleDiffView);

tabs.forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
});

historyToggleBtn.addEventListener('click', toggleHistory);
historyCloseBtn.addEventListener('click', () => historySidebar.classList.add('hidden'));
clearHistoryBtn.addEventListener('click', clearAllHistory);

signInBtn.addEventListener('click', openLoginModal);
logoutBtn.addEventListener('click', logout);

// Close modals on overlay click
loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) closeLoginModal();
});
registerModal.addEventListener('click', (e) => {
    if (e.target === registerModal) closeRegisterModal();
});

// Initialize
updateCharCount();
loadHistory();
loadUser();

// Functions
function updateCharCount() {
    const count = codeInput.value.length;
    charCount.textContent = `${count.toLocaleString()} characters`;
}

function clearCode() {
    playSound('click');
    codeInput.value = '';
    updateCharCount();
    resultsSection.classList.add('hidden');
    errorSection.classList.add('hidden');

    // Also remove uploaded file if any
    if (currentFile) {
        removeFile();
    } else {
        dropZone.classList.remove('hidden');
    }

    codeInput.focus();
}

// Progress tracking
const progressStages = [
    { progress: 10, message: '🔍 Analyzing code structure...' },
    { progress: 25, message: '🔐 Checking for security vulnerabilities...' },
    { progress: 45, message: '⚡ Evaluating performance...' },
    { progress: 65, message: '✨ Assessing code quality...' },
    { progress: 85, message: '💡 Generating suggestions...' },
    { progress: 95, message: '📝 Preparing refactored code...' },
    { progress: 100, message: '✅ Complete!' }
];

function showProgress() {
    const progressContainer = document.getElementById('progress-container');
    const progressFill = document.getElementById('progress-fill');
    const progressStage = document.getElementById('progress-stage');

    progressContainer.classList.remove('hidden');
    progressFill.style.width = '0%';
    progressStage.textContent = 'Initializing...';
}

function updateProgress(stageIndex) {
    const progressFill = document.getElementById('progress-fill');
    const progressStage = document.getElementById('progress-stage');

    if (stageIndex < progressStages.length) {
        const stage = progressStages[stageIndex];
        progressFill.style.width = stage.progress + '%';
        progressStage.textContent = stage.message;
    }
}

function hideProgress() {
    const progressContainer = document.getElementById('progress-container');
    progressContainer.classList.add('hidden');
}

// Toggle Diff View
function toggleDiffView() {
    playSound('click');
    const diffIconOff = toggleDiffBtn.querySelector('.diff-icon-off');
    const diffIconOn = toggleDiffBtn.querySelector('.diff-icon-on');

    if (diffView.classList.contains('hidden')) {
        // Show diff view
        codeView.classList.add('hidden');
        diffView.classList.remove('hidden');
        diffIconOff.classList.add('hidden');
        diffIconOn.classList.remove('hidden');
    } else {
        // Show code view
        diffView.classList.add('hidden');
        codeView.classList.remove('hidden');
        diffIconOn.classList.add('hidden');
        diffIconOff.classList.remove('hidden');
    }
}

async function reviewCode() {
    const code = codeInput.value.trim();
    const language = languageSelect.value;

    // Store original code for diff
    originalCodeForDiff = code;

    // Validation
    if (code.length < 10) {
        showError('Please enter at least 10 characters of code.');
        return;
    }

    if (code.length > 50000) {
        showError('Code is too long. Maximum 50,000 characters.');
        return;
    }

    // Process ignore rules
    const { processedCode, stats } = processIgnoreRules(code);
    if (stats) {
        updateIgnoreStats(stats);
        console.log('Ignore rules applied:', stats);
    }

    // Use processed code for review
    const codeToReview = processedCode;

    // UI: Loading state
    playSound('analyzing');
    setLoading(true);
    hideError();
    resultsSection.classList.add('hidden');
    showProgress();

    // Simulate progress stages
    let stageIndex = 0;
    const progressInterval = setInterval(() => {
        updateProgress(stageIndex);
        stageIndex++;
        if (stageIndex >= progressStages.length) {
            clearInterval(progressInterval);
        }
    }, 800);

    try {
        const severity = severitySelect.value;

        // Prepare headers with optional custom API key
        const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getToken()}`
        };

        const customApiKey = getCustomApiKey();
        if (customApiKey) {
            headers['X-OpenAI-Key'] = customApiKey;
        }

        const response = await fetch(`${API_URL}/review`, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify({ code: codeToReview, language, severity }),
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.error || 'Failed to review code');
        }

        // Complete all stages quickly
        clearInterval(progressInterval);
        for (let i = stageIndex; i < progressStages.length; i++) {
            updateProgress(i);
            await new Promise(resolve => setTimeout(resolve, 100));
        }

        playSound('success');
        displayResults(data.data);
        loadHistory(); // Reload history after successful review

    } catch (error) {
        clearInterval(progressInterval);
        playSound('error');
        showError(error.message);
    } finally {
        setLoading(false);
        setTimeout(hideProgress, 1000);
    }
}

function displayResults(result) {
    // Store result for export
    currentReviewResult = result;

    // Show results section
    resultsSection.classList.remove('hidden');

    // Score
    const score = result.score || 0;
    scoreValue.textContent = score;
    scoreCircle.className = 'score-circle';
    
    if (score >= 8) {
        scoreCircle.classList.add('score-high');
        scoreTitle.textContent = '🎉 Excellent Code!';
    } else if (score >= 5) {
        scoreCircle.classList.add('score-medium');
        scoreTitle.textContent = '👍 Good, but room for improvement';
    } else {
        scoreCircle.classList.add('score-low');
        scoreTitle.textContent = '⚠️ Needs Attention';
    }

    // Summary
    summaryEl.textContent = result.summary || 'Review complete.';

    // Security Issues
    const securityItems = result.security_issues || [];
    securityCount.textContent = securityItems.length;
    securityIssues.innerHTML = securityItems.length 
        ? securityItems.map(renderIssue).join('')
        : renderNoIssues('✅', 'No security issues found');

    // Performance Issues
    const perfItems = result.performance_issues || [];
    performanceCount.textContent = perfItems.length;
    performanceIssues.innerHTML = perfItems.length
        ? perfItems.map(renderIssue).join('')
        : renderNoIssues('⚡', 'No performance issues found');

    // Code Quality
    const qualityItems = result.code_quality || [];
    qualityCount.textContent = qualityItems.length;
    qualityIssues.innerHTML = qualityItems.length
        ? qualityItems.map(renderQualityIssue).join('')
        : renderNoIssues('✨', 'Code quality looks good');

    // Suggestions
    const suggestions = result.suggestions || [];
    suggestionsCount.textContent = suggestions.length;
    suggestionsList.innerHTML = suggestions.length
        ? suggestions.map(renderSuggestion).join('')
        : renderNoIssues('💡', 'No additional suggestions');

    // Refactored Code
    if (result.refactored_code) {
        refactoredSection.classList.remove('hidden');
        refactoredCode.textContent = result.refactored_code;

        // Set up diff view
        originalCodeDiff.textContent = originalCodeForDiff;
        refactoredCodeDiff.textContent = result.refactored_code;

        // Reset to code view
        codeView.classList.remove('hidden');
        diffView.classList.add('hidden');
        const diffIconOff = toggleDiffBtn.querySelector('.diff-icon-off');
        const diffIconOn = toggleDiffBtn.querySelector('.diff-icon-on');
        diffIconOff.classList.remove('hidden');
        diffIconOn.classList.add('hidden');
    } else {
        refactoredSection.classList.add('hidden');
    }

    // Metadata
    modelInfo.textContent = `Model: ${result.model || 'N/A'}`;
    tokensInfo.textContent = `Tokens: ${result.tokens_used?.toLocaleString() || 'N/A'}`;
    timeInfo.textContent = `Reviewed: ${formatTime(result.reviewed_at)}`;

    // Switch to first tab with issues
    if (securityItems.length > 0) {
        switchTab('security');
    } else if (perfItems.length > 0) {
        switchTab('performance');
    } else if (qualityItems.length > 0) {
        switchTab('quality');
    } else {
        switchTab('suggestions');
    }

    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderIssue(issue) {
    const severity = issue.severity || 'medium';
    const line = issue.line ? `Line ${issue.line}` : '';
    
    return `
        <div class="issue-card">
            <div class="issue-header">
                <span class="severity-badge severity-${severity}">${severity}</span>
                ${line ? `<span class="issue-line">${line}</span>` : ''}
            </div>
            <p class="issue-description">${escapeHtml(issue.description)}</p>
            ${issue.suggestion ? `<p class="issue-suggestion">💡 ${escapeHtml(issue.suggestion)}</p>` : ''}
        </div>
    `;
}

function renderQualityIssue(issue) {
    const typeIcons = {
        readability: '📖',
        maintainability: '🔧',
        best_practice: '⭐'
    };
    const icon = typeIcons[issue.type] || '📝';
    
    return `
        <div class="issue-card">
            <div class="issue-header">
                <span>${icon} ${formatType(issue.type)}</span>
            </div>
            <p class="issue-description">${escapeHtml(issue.description)}</p>
            ${issue.suggestion ? `<p class="issue-suggestion">💡 ${escapeHtml(issue.suggestion)}</p>` : ''}
        </div>
    `;
}

function renderSuggestion(suggestion) {
    return `
        <div class="suggestion-card">
            <span class="suggestion-icon">💡</span>
            <p class="suggestion-text">${escapeHtml(suggestion)}</p>
        </div>
    `;
}

function renderNoIssues(icon, message) {
    return `
        <div class="no-issues">
            <div class="no-issues-icon">${icon}</div>
            <p>${message}</p>
        </div>
    `;
}

function switchTab(tabName) {
    tabs.forEach(tab => {
        tab.classList.toggle('active', tab.dataset.tab === tabName);
    });
    
    tabPanels.forEach(panel => {
        panel.classList.toggle('active', panel.id === `${tabName}-tab`);
    });
}

function setLoading(loading) {
    reviewBtn.disabled = loading;
    reviewBtn.classList.toggle('loading', loading);
}

function showError(message) {
    errorMessage.textContent = message;
    errorSection.classList.remove('hidden');
    resultsSection.classList.add('hidden');
}

function hideError() {
    errorSection.classList.add('hidden');
}

function copyRefactoredCode() {
    const code = refactoredCode.textContent;
    navigator.clipboard.writeText(code).then(() => {
        const originalText = copyRefactoredBtn.textContent;
        copyRefactoredBtn.textContent = 'Copied!';
        setTimeout(() => {
            copyRefactoredBtn.textContent = originalText;
        }, 2000);
    });
}

// Helpers
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatType(type) {
    return type
        .split('_')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

function formatTime(isoString) {
    if (!isoString) return 'N/A';
    try {
        return new Date(isoString).toLocaleTimeString();
    } catch {
        return 'N/A';
    }
}

// History Functions
async function loadHistory() {
    try {
        const response = await fetch(`${API_URL}/review/history`);
        const data = await response.json();

        if (data.success && data.data) {
            renderHistory(data.data);
        }
    } catch (error) {
        console.error('Failed to load history:', error);
    }
}

function renderHistory(items) {
    if (!items || items.length === 0) {
        historyList.innerHTML = '<div class="history-empty">No reviews yet</div>';
        return;
    }

    historyList.innerHTML = items.map(item => `
        <div class="history-item" data-id="${item.id}">
            <div class="history-item-header">
                <span class="history-language">${escapeHtml(item.language)}</span>
                <span class="history-score ${getScoreClass(item.score)}">${item.score}/10</span>
            </div>
            <p class="history-summary">${escapeHtml(item.summary)}</p>
            <div class="history-code">${escapeHtml(item.code)}</div>
            <div class="history-item-footer">
                <span class="history-time">${formatHistoryTime(item.timestamp)}</span>
                <button class="btn-delete" onclick="deleteHistoryItem('${item.id}')">Delete</button>
            </div>
        </div>
    `).join('');
}

function toggleHistory() {
    historySidebar.classList.toggle('hidden');
    if (!historySidebar.classList.contains('hidden')) {
        loadHistory();
    }
}

async function deleteHistoryItem(id) {
    if (!confirm('Delete this review from history?')) return;

    try {
        const response = await fetch(`${API_URL}/review/history/${id}`, {
            method: 'DELETE',
        });

        const data = await response.json();

        if (data.success) {
            loadHistory();
        }
    } catch (error) {
        console.error('Failed to delete history item:', error);
    }
}

async function clearAllHistory() {
    if (!confirm('Clear all review history? This cannot be undone.')) return;

    try {
        const response = await fetch(`${API_URL}/review/history`, {
            method: 'DELETE',
        });

        const data = await response.json();

        if (data.success) {
            loadHistory();
        }
    } catch (error) {
        console.error('Failed to clear history:', error);
    }
}

function getScoreClass(score) {
    if (score >= 8) return 'score-high';
    if (score >= 5) return 'score-medium';
    return 'score-low';
}

function formatHistoryTime(isoString) {
    if (!isoString) return 'N/A';
    try {
        const date = new Date(isoString);
        const now = new Date();
        const diff = now - date;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        if (days < 7) return `${days}d ago`;
        return date.toLocaleDateString();
    } catch {
        return 'N/A';
    }
}

// Authentication Functions
function loadUser() {
    const token = localStorage.getItem('auth_token');
    const user = localStorage.getItem('user');
    
    if (token && user) {
        try {
            const userData = JSON.parse(user);
            updateAuthUI(userData);
        } catch (error) {
            console.error('Failed to parse user data:', error);
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user');
        }
    }
}

function updateAuthUI(user = null) {
    console.log('updateAuthUI called with user:', user);

    const mainContent = document.getElementById('main-content');
    const welcomeMessage = document.getElementById('welcome-message');
    const historyToggleBtn = document.getElementById('history-toggle-btn');

    if (user) {
        // User is authenticated - show app functionality
        if (signInBtn) signInBtn.classList.add('hidden');
        if (userInfo) userInfo.classList.remove('hidden');
        if (userName) userName.textContent = user.name;
        if (mainContent) mainContent.classList.remove('hidden');
        if (welcomeMessage) welcomeMessage.classList.add('hidden');
        if (historyToggleBtn) historyToggleBtn.classList.remove('hidden');
    } else {
        // User is not authenticated - show welcome screen
        if (signInBtn) signInBtn.classList.remove('hidden');
        if (userInfo) userInfo.classList.add('hidden');
        if (userName) userName.textContent = '';
        if (mainContent) mainContent.classList.add('hidden');
        if (welcomeMessage) welcomeMessage.classList.remove('hidden');
        if (historyToggleBtn) historyToggleBtn.classList.add('hidden');
    }
}

function openLoginModal() {
    loginModal.classList.remove('hidden');
    document.getElementById('login-email').focus();
}

function closeLoginModal() {
    loginModal.classList.add('hidden');
    document.getElementById('login-form').reset();
    document.getElementById('login-error').classList.add('hidden');
}

function openRegisterModal() {
    registerModal.classList.remove('hidden');
    document.getElementById('register-name').focus();
}

function closeRegisterModal() {
    registerModal.classList.add('hidden');
    document.getElementById('register-form').reset();
    document.getElementById('register-error').classList.add('hidden');
}

function switchToRegister(event) {
    event.preventDefault();
    closeLoginModal();
    openRegisterModal();
}

function switchToLogin(event) {
    event.preventDefault();
    closeRegisterModal();
    openLoginModal();
}

async function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const errorEl = document.getElementById('login-error');
    const submitBtn = document.getElementById('login-submit-btn');
    
    errorEl.classList.add('hidden');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in...';
    
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            localStorage.setItem('auth_token', data.data.token);
            localStorage.setItem('user', JSON.stringify(data.data.user));
            updateAuthUI(data.data.user);
            closeLoginModal();
        } else {
            errorEl.textContent = data.error || 'Login failed';
            errorEl.classList.remove('hidden');
        }
    } catch (error) {
        errorEl.textContent = 'Network error. Please try again.';
        errorEl.classList.remove('hidden');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Sign In';
    }
}

async function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const errorEl = document.getElementById('register-error');
    const submitBtn = document.getElementById('register-submit-btn');
    
    errorEl.classList.add('hidden');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Creating account...';
    
    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, name })
        });
        
        const data = await response.json();
        
        if (data.success) {
            localStorage.setItem('auth_token', data.data.token);
            localStorage.setItem('user', JSON.stringify(data.data.user));
            updateAuthUI(data.data.user);
            closeRegisterModal();
        } else {
            errorEl.textContent = data.error || 'Registration failed';
            errorEl.classList.remove('hidden');
        }
    } catch (error) {
        errorEl.textContent = 'Network error. Please try again.';
        errorEl.classList.remove('hidden');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Create Account';
    }
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
        updateAuthUI(null);
    }
}

// ===== EXPORT FUNCTIONS =====

// Export as JSON
function exportAsJSON() {
    if (!currentReviewResult) {
        alert("No review results to export");
        return;
    }

    playSound("click");
    
    const exportData = {
        timestamp: new Date().toISOString(),
        language: languageSelect.value,
        score: currentReviewResult.score,
        summary: currentReviewResult.summary,
        security_issues: currentReviewResult.security_issues,
        performance_issues: currentReviewResult.performance_issues,
        quality_issues: currentReviewResult.quality_issues,
        suggestions: currentReviewResult.suggestions,
        refactored_code: currentReviewResult.refactored_code
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `code-review-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

// Export as Markdown
function exportAsMarkdown() {
    if (!currentReviewResult) {
        alert("No review results to export");
        return;
    }

    playSound("click");

    const result = currentReviewResult;
    let markdown = `# AI Code Review Report

`;
    markdown += `**Date:** ${new Date().toLocaleString()}
`;
    markdown += `**Language:** ${languageSelect.value}
`;
    markdown += `**Score:** ${result.score}/10

`;
    markdown += `## Summary
${result.summary}

`;

    if (result.security_issues?.length) {
        markdown += `## 🔒 Security Issues (${result.security_issues.length})

`;
        result.security_issues.forEach((issue, i) => {
            markdown += `### ${i + 1}. ${issue.title}
`;
            markdown += `**Severity:** ${issue.severity}
`;
            if (issue.line) markdown += `**Line:** ${issue.line}
`;
            markdown += `${issue.description}

`;
        });
    }

    if (result.performance_issues?.length) {
        markdown += `## ⚡ Performance Issues (${result.performance_issues.length})

`;
        result.performance_issues.forEach((issue, i) => {
            markdown += `### ${i + 1}. ${issue.title}
`;
            markdown += `${issue.description}

`;
        });
    }

    if (result.quality_issues?.length) {
        markdown += `## ✨ Quality Issues (${result.quality_issues.length})

`;
        result.quality_issues.forEach((issue, i) => {
            markdown += `### ${i + 1}. ${issue.title}
`;
            markdown += `${issue.description}

`;
        });
    }

    if (result.suggestions?.length) {
        markdown += `## 💡 Suggestions (${result.suggestions.length})

`;
        result.suggestions.forEach((suggestion, i) => {
            markdown += `${i + 1}. ${suggestion}
`;
        });
        markdown += `
`;
    }

    if (result.refactored_code) {
        markdown += `## 📝 Refactored Code

\`\`\`${languageSelect.value}
${result.refactored_code}
\`\`\`
`;
    }

    const blob = new Blob([markdown], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `code-review-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
}

// Export as PDF (simple HTML to PDF)
function exportAsPDF() {
    if (!currentReviewResult) {
        alert("No review results to export");
        return;
    }

    playSound("click");

    // Create HTML content for PDF
    const result = currentReviewResult;
    let html = `<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Code Review Report</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; max-width: 800px; margin: 0 auto; }
        h1 { color: #0969da; }
        h2 { color: #0969da; border-bottom: 2px solid #0969da; padding-bottom: 5px; }
        .badge { display: inline-block; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: bold; }
        .badge-high { background: #ffebe9; color: #cf222e; }
        .badge-medium { background: #fff8c5; color: #bf8700; }
        .badge-low { background: #dafbe1; color: #1a7f37; }
        .score { font-size: 48px; font-weight: bold; color: #0969da; }
        pre { background: #f6f8fa; padding: 16px; border-radius: 6px; overflow-x: auto; }
        code { font-family: monospace; }
    </style>
</head>
<body>
    <h1>AI Code Review Report</h1>
    <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
    <p><strong>Language:</strong> ${languageSelect.value}</p>
    <p><strong>Score:</strong> <span class="score">${result.score}/10</span></p>
    
    <h2>Summary</h2>
    <p>${result.summary}</p>`;

    if (result.security_issues?.length) {
        html += `<h2>🔒 Security Issues (${result.security_issues.length})</h2>`;
        result.security_issues.forEach((issue, i) => {
            const badgeClass = issue.severity === "high" ? "badge-high" : issue.severity === "medium" ? "badge-medium" : "badge-low";
            html += `<h3>${i + 1}. ${issue.title} <span class="badge ${badgeClass}">${issue.severity}</span></h3>`;
            if (issue.line) html += `<p><strong>Line:</strong> ${issue.line}</p>`;
            html += `<p>${issue.description}</p>`;
        });
    }

    if (result.refactored_code) {
        html += `<h2>📝 Refactored Code</h2><pre><code>${result.refactored_code}</code></pre>`;
    }

    html += `</body></html>`;

    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `code-review-${Date.now()}.html`;
    a.click();
    URL.revokeObjectURL(url);
    
    alert("HTML file downloaded! Open it in a browser and use Print > Save as PDF to create a PDF.");
}

// Event listeners for export buttons
exportJsonBtn.addEventListener("click", exportAsJSON);
exportMdBtn.addEventListener("click", exportAsMarkdown);
exportPdfBtn.addEventListener("click", exportAsPDF);

// ============================================
// File Upload & Drag & Drop
// ============================================

// Language detection from file extension
const languageMap = {
    'js': 'javascript',
    'jsx': 'javascript',
    'ts': 'typescript',
    'tsx': 'typescript',
    'py': 'python',
    'rb': 'ruby',
    'go': 'go',
    'rs': 'rust',
    'java': 'java',
    'cs': 'csharp',
    'php': 'php',
    'cpp': 'cpp',
    'c': 'c',
    'sql': 'sql',
    'html': 'html',
    'css': 'css',
    'json': 'javascript',
    'xml': 'other',
    'yaml': 'other',
    'yml': 'other'
};

// Upload button click
uploadBtn.addEventListener('click', () => {
    playSound('click');
    fileInput.click();
});

// File input change
fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        handleFile(file);
    }
});

// Drag & Drop events
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropZone.classList.add('drag-over');
});

dropZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropZone.classList.remove('drag-over');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropZone.classList.remove('drag-over');

    const file = e.dataTransfer.files[0];
    if (file) {
        handleFile(file);
    }
});

// Handle file upload
function handleFile(file) {
    playSound('click');
    currentFile = file;

    // Show file info
    fileNameSpan.textContent = file.name;
    fileSizeSpan.textContent = formatFileSize(file.size);
    fileInfo.classList.remove('hidden');

    // Hide drop zone
    dropZone.classList.add('hidden');

    // Read file content
    const reader = new FileReader();
    reader.onload = (e) => {
        const content = e.target.result;
        codeInput.value = content;
        updateCharCount();

        // Auto-detect language from file extension
        const extension = file.name.split('.').pop().toLowerCase();
        const detectedLanguage = languageMap[extension] || 'other';
        languageSelect.value = detectedLanguage;

        playSound('success');
    };

    reader.onerror = () => {
        playSound('error');
        showError('Failed to read file. Please try again.');
        removeFile();
    };

    reader.readAsText(file);
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Remove file
removeFileBtn.addEventListener('click', () => {
    playSound('click');
    removeFile();
});

function removeFile() {
    currentFile = null;
    fileInfo.classList.add('hidden');
    dropZone.classList.remove('hidden');
    fileInput.value = '';
    codeInput.value = '';
    updateCharCount();
}

// Show drop zone when textarea is cleared
codeInput.addEventListener('input', () => {
    if (codeInput.value.trim() === '' && !currentFile) {
        dropZone.classList.remove('hidden');
    } else if (codeInput.value.trim() !== '') {
        dropZone.classList.add('hidden');
    }
});

// Initialize: show drop zone if textarea is empty
if (codeInput.value.trim() === '') {
    dropZone.classList.remove('hidden');
}

// ============================================
// Version Comparison
// ============================================

const versionSection = document.getElementById('version-section');
const saveVersionBtn = document.getElementById('save-version-btn');
const versionsList = document.getElementById('versions-list');
const versionCompare = document.getElementById('version-compare');
const closeCompareBtn = document.getElementById('close-compare-btn');
const versionAName = document.getElementById('version-a-name');
const versionBName = document.getElementById('version-b-name');
const versionAContent = document.getElementById('version-a-content');
const versionBContent = document.getElementById('version-b-content');

let savedVersions = [];
let selectedVersions = [];

// Load saved versions from localStorage
function loadVersions() {
    const saved = localStorage.getItem('savedVersions');
    if (saved) {
        savedVersions = JSON.parse(saved);
        renderVersionsList();
    }
}

// Save versions to localStorage
function saveVersionsToStorage() {
    localStorage.setItem('savedVersions', JSON.stringify(savedVersions));
}

// Save current review as a version
saveVersionBtn.addEventListener('click', () => {
    playSound('click');

    if (!currentReviewResult) {
        alert('No review to save. Please review some code first.');
        return;
    }

    const version = {
        id: Date.now(),
        name: 'Version ' + (savedVersions.length + 1),
        timestamp: new Date().toISOString(),
        code: codeInput.value.substring(0, 500),
        language: languageSelect.value,
        score: currentReviewResult.score,
        summary: currentReviewResult.summary,
        security_count: currentReviewResult.security_issues ? currentReviewResult.security_issues.length : 0,
        performance_count: currentReviewResult.performance_issues ? currentReviewResult.performance_issues.length : 0,
        quality_count: currentReviewResult.quality_issues ? currentReviewResult.quality_issues.length : 0,
        result: currentReviewResult
    };

    savedVersions.push(version);
    saveVersionsToStorage();
    renderVersionsList();
    playSound('success');
});

// Render versions list
function renderVersionsList() {
    if (savedVersions.length === 0) {
        versionsList.innerHTML = '<div class="versions-empty">No saved versions yet. Click "Save Version" to save this review.</div>';
        return;
    }

    const html = savedVersions.map(version => {
        const totalIssues = version.security_count + version.performance_count + version.quality_count;
        const isSelected = selectedVersions.includes(version.id);
        return '<div class="version-item ' + (isSelected ? 'selected' : '') + '" data-id="' + version.id + '">' +
            '<span class="version-icon">📊</span>' +
            '<div class="version-info">' +
                '<span class="version-name">' + version.name + '</span>' +
                '<span class="version-meta">' +
                    new Date(version.timestamp).toLocaleDateString() + ' • ' +
                    version.language + ' • ' +
                    totalIssues + ' issues' +
                '</span>' +
            '</div>' +
            '<span class="version-score">' + version.score + '/10</span>' +
            '<div class="version-actions">' +
                '<button class="btn-icon compare-btn" data-id="' + version.id + '" title="Select for comparison">⚖️</button>' +
                '<button class="btn-icon delete-version-btn" data-id="' + version.id + '" title="Delete version">🗑️</button>' +
            '</div>' +
        '</div>';
    }).join('');

    versionsList.innerHTML = html;

    // Add event listeners
    document.querySelectorAll('.compare-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleVersionSelection(parseInt(btn.dataset.id));
        });
    });

    document.querySelectorAll('.delete-version-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteVersion(parseInt(btn.dataset.id));
        });
    });
}

// Toggle version selection for comparison
function toggleVersionSelection(versionId) {
    playSound('click');

    const index = selectedVersions.indexOf(versionId);
    if (index > -1) {
        selectedVersions.splice(index, 1);
    } else {
        if (selectedVersions.length >= 2) {
            selectedVersions.shift();
        }
        selectedVersions.push(versionId);
    }

    renderVersionsList();

    if (selectedVersions.length === 2) {
        showComparison();
    } else {
        versionCompare.classList.add('hidden');
    }
}

// Show version comparison
function showComparison() {
    const versionA = savedVersions.find(v => v.id === selectedVersions[0]);
    const versionB = savedVersions.find(v => v.id === selectedVersions[1]);

    if (!versionA || !versionB) return;

    versionAName.textContent = versionA.name;
    versionBName.textContent = versionB.name;

    versionAContent.innerHTML = generateVersionSummary(versionA);
    versionBContent.innerHTML = generateVersionSummary(versionB);

    versionCompare.classList.remove('hidden');
    versionCompare.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Generate version summary HTML
function generateVersionSummary(version) {
    const result = version.result;
    let html = '<div class="compare-score">' + version.score + '/10</div>';
    html += '<p><strong>Summary:</strong> ' + version.summary + '</p>';
    html += '<div class="compare-issues">';

    html += '<h6>🔒 Security Issues (' + (result.security_issues ? result.security_issues.length : 0) + ')</h6>';
    if (result.security_issues && result.security_issues.length > 0) {
        html += '<ul>';
        result.security_issues.slice(0, 3).forEach(issue => {
            html += '<li>' + issue.title + '</li>';
        });
        if (result.security_issues.length > 3) {
            html += '<li>... and ' + (result.security_issues.length - 3) + ' more</li>';
        }
        html += '</ul>';
    } else {
        html += '<p>No security issues found</p>';
    }

    html += '<h6>⚡ Performance Issues (' + (result.performance_issues ? result.performance_issues.length : 0) + ')</h6>';
    if (result.performance_issues && result.performance_issues.length > 0) {
        html += '<ul>';
        result.performance_issues.slice(0, 3).forEach(issue => {
            html += '<li>' + issue.title + '</li>';
        });
        if (result.performance_issues.length > 3) {
            html += '<li>... and ' + (result.performance_issues.length - 3) + ' more</li>';
        }
        html += '</ul>';
    } else {
        html += '<p>No performance issues found</p>';
    }

    html += '<h6>✨ Quality Issues (' + (result.quality_issues ? result.quality_issues.length : 0) + ')</h6>';
    if (result.quality_issues && result.quality_issues.length > 0) {
        html += '<ul>';
        result.quality_issues.slice(0, 3).forEach(issue => {
            html += '<li>' + issue.title + '</li>';
        });
        if (result.quality_issues.length > 3) {
            html += '<li>... and ' + (result.quality_issues.length - 3) + ' more</li>';
        }
        html += '</ul>';
    } else {
        html += '<p>No quality issues found</p>';
    }

    html += '</div>';
    return html;
}

// Delete version
function deleteVersion(versionId) {
    playSound('click');
    if (confirm('Are you sure you want to delete this version?')) {
        savedVersions = savedVersions.filter(v => v.id !== versionId);
        selectedVersions = selectedVersions.filter(id => id !== versionId);
        saveVersionsToStorage();
        renderVersionsList();

        if (selectedVersions.length < 2) {
            versionCompare.classList.add('hidden');
        }
    }
}

// Close comparison
closeCompareBtn.addEventListener('click', () => {
    playSound('click');
    versionCompare.classList.add('hidden');
    selectedVersions = [];
    renderVersionsList();
});

// Initialize versions on load
loadVersions();

// ============================================
// Result Sharing
// ============================================

const shareResultBtn = document.getElementById('share-result-btn');
const shareLinkContainer = document.getElementById('share-link-container');
const shareLinkInput = document.getElementById('share-link-input');
const copyShareLinkBtn = document.getElementById('copy-share-link-btn');

// Generate share link
shareResultBtn.addEventListener('click', () => {
    playSound('click');

    if (!currentReviewResult) {
        alert('No review to share. Please review some code first.');
        return;
    }

    // Generate unique ID
    const shareId = 'share_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);

    // Store shared result in localStorage
    const sharedData = {
        id: shareId,
        timestamp: new Date().toISOString(),
        language: languageSelect.value,
        severity: severitySelect.value,
        code: codeInput.value.substring(0, 1000), // First 1000 chars
        result: currentReviewResult
    };

    localStorage.setItem(shareId, JSON.stringify(sharedData));

    // Generate share URL
    const shareUrl = window.location.origin + window.location.pathname + '?share=' + shareId;
    shareLinkInput.value = shareUrl;
    shareLinkContainer.classList.remove('hidden');

    playSound('success');
});

// Copy share link
copyShareLinkBtn.addEventListener('click', () => {
    playSound('click');
    shareLinkInput.select();
    document.execCommand('copy');

    // Visual feedback
    const originalText = copyShareLinkBtn.innerHTML;
    copyShareLinkBtn.innerHTML = '✅ Copied!';
    copyShareLinkBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

    setTimeout(() => {
        copyShareLinkBtn.innerHTML = originalText;
        copyShareLinkBtn.style.background = '';
    }, 2000);
});

// Load shared result from URL
function loadSharedResult() {
    const urlParams = new URLSearchParams(window.location.search);
    const shareId = urlParams.get('share');

    if (shareId) {
        const sharedDataStr = localStorage.getItem(shareId);

        if (sharedDataStr) {
            try {
                const sharedData = JSON.parse(sharedDataStr);

                // Display shared result
                codeInput.value = sharedData.code;
                languageSelect.value = sharedData.language;
                severitySelect.value = sharedData.severity || 'normal';
                updateCharCount();

                displayResults(sharedData.result);

                // Show info message
                const infoMsg = document.createElement('div');
                infoMsg.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 10000; padding: 1rem 1.5rem; background: linear-gradient(135deg, rgba(88, 166, 255, 0.95), rgba(163, 113, 247, 0.95)); border-radius: 8px; color: white; font-weight: 600; box-shadow: 0 4px 12px rgba(88, 166, 255, 0.4); animation: slideIn 0.3s ease;';
                infoMsg.textContent = '🔗 Viewing shared review result';
                document.body.appendChild(infoMsg);

                setTimeout(() => {
                    infoMsg.style.animation = 'slideOut 0.3s ease';
                    setTimeout(() => infoMsg.remove(), 300);
                }, 5000);

            } catch (error) {
                console.error('Failed to load shared result:', error);
            }
        } else {
            alert('Share link expired or invalid.');
        }
    }
}

// Load shared result on page load
loadSharedResult();

// ============================================
// User Statistics
// ============================================

const statsToggleBtn = document.getElementById('stats-toggle-btn');
const statsModal = document.getElementById('stats-modal');
const closeStatsBtn = document.getElementById('close-stats-btn');

// Open stats modal
statsToggleBtn.addEventListener('click', () => {
    playSound('click');
    calculateAndDisplayStats();
    statsModal.classList.remove('hidden');
});

// Close stats modal
closeStatsBtn.addEventListener('click', () => {
    playSound('click');
    statsModal.classList.add('hidden');
});

// Close on overlay click
statsModal.addEventListener('click', (e) => {
    if (e.target === statsModal) {
        playSound('click');
        statsModal.classList.add('hidden');
    }
});

// Calculate and display statistics
function calculateAndDisplayStats() {
    // Get all reviews from history
    const history = JSON.parse(localStorage.getItem('reviewHistory') || '[]');

    // Calculate total reviews
    const totalReviews = history.length;
    document.getElementById('stat-total-reviews').textContent = totalReviews;

    if (totalReviews === 0) {
        document.getElementById('stat-avg-score').textContent = '0.0';
        document.getElementById('stat-security-issues').textContent = '0';
        document.getElementById('stat-perf-issues').textContent = '0';
        return;
    }

    // Calculate average score
    const avgScore = history.reduce((sum, item) => sum + item.score, 0) / totalReviews;
    document.getElementById('stat-avg-score').textContent = avgScore.toFixed(1);

    // Count total issues
    let totalSecurity = 0;
    let totalPerf = 0;

    history.forEach(item => {
        if (item.result && item.result.security_issues) {
            totalSecurity += item.result.security_issues.length;
        }
        if (item.result && item.result.performance_issues) {
            totalPerf += item.result.performance_issues.length;
        }
    });

    document.getElementById('stat-security-issues').textContent = totalSecurity;
    document.getElementById('stat-perf-issues').textContent = totalPerf;

    // Language breakdown
    const languageCounts = {};
    history.forEach(item => {
        const lang = item.language || 'unknown';
        languageCounts[lang] = (languageCounts[lang] || 0) + 1;
    });

    const languageBreakdown = document.getElementById('language-breakdown');
    if (Object.keys(languageCounts).length === 0) {
        languageBreakdown.innerHTML = '<p class="stats-empty">No reviews yet</p>';
    } else {
        const langItems = Object.entries(languageCounts)
            .sort((a, b) => b[1] - a[1])
            .map(([lang, count]) => {
                const emoji = getLanguageEmoji(lang);
                return '<div class="language-item">' +
                    '<span class="language-name">' + emoji + ' ' + lang + '</span>' +
                    '<span class="language-count">' + count + '</span>' +
                '</div>';
            }).join('');
        languageBreakdown.innerHTML = langItems;
    }

    // Recent activity (last 5 reviews)
    const recentActivity = document.getElementById('recent-activity');
    const recent = history.slice(-5).reverse();

    if (recent.length === 0) {
        recentActivity.innerHTML = '<p class="stats-empty">No recent activity</p>';
    } else {
        const activityItems = recent.map(item => {
            const date = new Date(item.timestamp || Date.now());
            const timeAgo = getTimeAgo(date);
            const emoji = getLanguageEmoji(item.language);

            return '<div class="activity-item">' +
                '<div class="activity-info">' +
                    '<span class="activity-lang">' + emoji + ' ' + item.language + '</span>' +
                    '<span class="activity-time">' + timeAgo + '</span>' +
                '</div>' +
                '<span class="activity-score">' + item.score + '/10</span>' +
            '</div>';
        }).join('');
        recentActivity.innerHTML = activityItems;
    }

    // Badges & Achievements
    calculateAndDisplayBadges(history, totalSecurity, totalPerf, languageCounts, avgScore);
}

// Calculate and display badges
function calculateAndDisplayBadges(history, totalSecurity, totalPerf, languageCounts, avgScore) {
    const badges = [
        {
            id: 'first-review',
            icon: '🎯',
            name: 'First Review',
            desc: 'Complete your first code review',
            unlocked: history.length >= 1
        },
        {
            id: 'code-master',
            icon: '👨‍💻',
            name: 'Code Master',
            desc: 'Complete 10 code reviews',
            unlocked: history.length >= 10
        },
        {
            id: 'veteran',
            icon: '🏅',
            name: 'Veteran',
            desc: 'Complete 50 code reviews',
            unlocked: history.length >= 50
        },
        {
            id: 'perfectionist',
            icon: '⭐',
            name: 'Perfectionist',
            desc: 'Get a score of 10/10',
            unlocked: history.some(item => item.score === 10)
        },
        {
            id: 'security-expert',
            icon: '🔒',
            name: 'Security Expert',
            desc: 'Find 20+ security issues',
            unlocked: totalSecurity >= 20
        },
        {
            id: 'performance-guru',
            icon: '⚡',
            name: 'Performance Guru',
            desc: 'Find 20+ performance issues',
            unlocked: totalPerf >= 20
        },
        {
            id: 'polyglot',
            icon: '🌍',
            name: 'Polyglot',
            desc: 'Review code in 5+ languages',
            unlocked: Object.keys(languageCounts).length >= 5
        },
        {
            id: 'quality-champion',
            icon: '💎',
            name: 'Quality Champion',
            desc: 'Maintain average score above 8.0',
            unlocked: avgScore >= 8.0 && history.length >= 5
        }
    ];

    const badgesContainer = document.getElementById('badges-container');

    if (badges.filter(b => b.unlocked).length === 0) {
        badgesContainer.innerHTML = '<p class="stats-empty">Complete reviews to unlock badges!</p>';
        return;
    }

    const badgesHtml = badges.map(badge => {
        const status = badge.unlocked ? 'unlocked' : 'locked';
        return '<div class="badge ' + status + '">' +
            '<span class="badge-icon">' + badge.icon + '</span>' +
            '<span class="badge-name">' + badge.name + '</span>' +
            '<span class="badge-desc">' + badge.desc + '</span>' +
        '</div>';
    }).join('');

    badgesContainer.innerHTML = badgesHtml;
}

// Helper: Get language emoji
function getLanguageEmoji(lang) {
    const emojis = {
        javascript: '🟨',
        typescript: '🔷',
        python: '🐍',
        ruby: '💎',
        go: '🔵',
        rust: '🦀',
        java: '☕',
        csharp: '🎯',
        php: '🐘',
        sql: '🗄️',
        html: '🌐',
        css: '🎨'
    };
    return emojis[lang] || '📝';
}

// Helper: Get time ago string
function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);

    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return Math.floor(seconds / 60) + ' minutes ago';
    if (seconds < 86400) return Math.floor(seconds / 3600) + ' hours ago';
    if (seconds < 604800) return Math.floor(seconds / 86400) + ' days ago';

    return date.toLocaleDateString();
}

// Track reviews in history for stats
function addToReviewHistory(reviewData) {
    const history = JSON.parse(localStorage.getItem('reviewHistory') || '[]');
    history.push({
        timestamp: new Date().toISOString(),
        language: languageSelect.value,
        score: reviewData.score,
        result: reviewData
    });

    // Keep only last 100 reviews
    if (history.length > 100) {
        history.shift();
    }

    localStorage.setItem('reviewHistory', JSON.stringify(history));
}

// Update displayResults to track in history
const originalDisplayResults = displayResults;
displayResults = function(result) {
    originalDisplayResults(result);
    addToReviewHistory(result);
};

// ============================================
// Auto-delete History
// ============================================

const autoDeleteSelect = document.getElementById('auto-delete-select');

// Load auto-delete setting
function loadAutoDeleteSetting() {
    const setting = localStorage.getItem('autoDeleteDays') || '30';
    autoDeleteSelect.value = setting;
    cleanOldHistory();
}

// Save auto-delete setting
autoDeleteSelect.addEventListener('change', () => {
    playSound('click');
    localStorage.setItem('autoDeleteDays', autoDeleteSelect.value);
    cleanOldHistory();

    // Show notification
    const notification = document.createElement('div');
    notification.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 10000; padding: 1rem 1.5rem; background: linear-gradient(135deg, rgba(88, 166, 255, 0.95), rgba(163, 113, 247, 0.95)); border-radius: 8px; color: white; font-weight: 600; box-shadow: 0 4px 12px rgba(88, 166, 255, 0.4); animation: slideIn 0.3s ease;';

    if (autoDeleteSelect.value === 'never') {
        notification.textContent = '🗑️ Auto-delete disabled';
    } else {
        notification.textContent = '🗑️ Auto-delete set to ' + autoDeleteSelect.value + ' days';
    }

    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
});

// Clean old history based on auto-delete setting
function cleanOldHistory() {
    const days = autoDeleteSelect.value;
    if (days === 'never') return;

    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - parseInt(days));

    // Clean review history
    const history = JSON.parse(localStorage.getItem('reviewHistory') || '[]');
    const filtered = history.filter(item => {
        const itemDate = new Date(item.timestamp || 0);
        return itemDate > cutoffDate;
    });

    if (filtered.length !== history.length) {
        localStorage.setItem('reviewHistory', JSON.stringify(filtered));
        console.log('Auto-deleted ' + (history.length - filtered.length) + ' old review(s)');
    }

    // Clean saved versions
    const versions = JSON.parse(localStorage.getItem('savedVersions') || '[]');
    const filteredVersions = versions.filter(item => {
        const itemDate = new Date(item.timestamp || 0);
        return itemDate > cutoffDate;
    });

    if (filteredVersions.length !== versions.length) {
        localStorage.setItem('savedVersions', JSON.stringify(filteredVersions));
        console.log('Auto-deleted ' + (versions.length - filteredVersions.length) + ' old version(s)');
    }

    // Clean shared results
    const allKeys = Object.keys(localStorage);
    const shareKeys = allKeys.filter(key => key.startsWith('share_'));

    shareKeys.forEach(key => {
        try {
            const data = JSON.parse(localStorage.getItem(key));
            const itemDate = new Date(data.timestamp || 0);
            if (itemDate < cutoffDate) {
                localStorage.removeItem(key);
                console.log('Auto-deleted old shared result:', key);
            }
        } catch (e) {
            // Invalid data, remove it
            localStorage.removeItem(key);
        }
    });
}

// Initialize auto-delete on load
loadAutoDeleteSetting();

// Run cleanup periodically (every 5 minutes)
setInterval(cleanOldHistory, 5 * 60 * 1000);

// ============================================
// Settings & Custom API Keys
// ============================================

const settingsToggleBtn = document.getElementById('settings-toggle-btn');
const settingsModal = document.getElementById('settings-modal');
const closeSettingsBtn = document.getElementById('close-settings-btn');
const apiKeyInput = document.getElementById('api-key-input');
const saveApiKeyBtn = document.getElementById('save-api-key-btn');
const clearApiKeyBtn = document.getElementById('clear-api-key-btn');
const apiKeyStatus = document.getElementById('api-key-status');

// Open settings modal
settingsToggleBtn.addEventListener('click', () => {
    playSound('click');
    loadSettings();
    settingsModal.classList.remove('hidden');
});

// Close settings modal
closeSettingsBtn.addEventListener('click', () => {
    playSound('click');
    settingsModal.classList.add('hidden');
});

// Close on overlay click
settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) {
        playSound('click');
        settingsModal.classList.add('hidden');
    }
});

// Load settings
function loadSettings() {
    // Load API key (show masked)
    const apiKey = getCustomApiKey();
    if (apiKey) {
        apiKeyInput.value = '••••••••••••••••';
        apiKeyInput.placeholder = 'API key is set';
    } else {
        apiKeyInput.value = '';
        apiKeyInput.placeholder = 'sk-...';
    }

    // Load preferences
    document.getElementById('show-line-numbers').checked =
        localStorage.getItem('showLineNumbers') !== 'false';
    document.getElementById('auto-save-reviews').checked =
        localStorage.getItem('autoSaveReviews') !== 'false';
}

// Save API key
saveApiKeyBtn.addEventListener('click', () => {
    playSound('click');

    const apiKey = apiKeyInput.value.trim();

    if (!apiKey) {
        alert('Please enter an API key');
        return;
    }

    // Don't save if it's the masked value
    if (apiKey === '••••••••••••••••') {
        apiKeyStatus.classList.remove('hidden');
        setTimeout(() => apiKeyStatus.classList.add('hidden'), 3000);
        return;
    }

    // Basic validation
    if (!apiKey.startsWith('sk-')) {
        alert('Invalid API key format. OpenAI keys start with "sk-"');
        return;
    }

    // Encode and save
    const encoded = btoa(apiKey);
    localStorage.setItem('customApiKey', encoded);

    // Show success
    apiKeyStatus.classList.remove('hidden');
    apiKeyInput.value = '••••••••••••••••';
    apiKeyInput.placeholder = 'API key is set';

    playSound('success');

    setTimeout(() => apiKeyStatus.classList.add('hidden'), 3000);
});

// Clear API key
clearApiKeyBtn.addEventListener('click', () => {
    playSound('click');

    if (confirm('Are you sure you want to remove your custom API key?')) {
        localStorage.removeItem('customApiKey');
        apiKeyInput.value = '';
        apiKeyInput.placeholder = 'sk-...';
        playSound('success');
    }
});

// Get custom API key
function getCustomApiKey() {
    const encoded = localStorage.getItem('customApiKey');
    if (!encoded) return null;

    try {
        return atob(encoded);
    } catch (e) {
        // Invalid encoding, remove it
        localStorage.removeItem('customApiKey');
        return null;
    }
}

// Save preferences
document.getElementById('show-line-numbers').addEventListener('change', (e) => {
    playSound('click');
    localStorage.setItem('showLineNumbers', e.target.checked);
});

document.getElementById('auto-save-reviews').addEventListener('change', (e) => {
    playSound('click');
    localStorage.setItem('autoSaveReviews', e.target.checked);
});

// ==================== AI Chat ====================
const chatToggleBtn = document.getElementById('chat-toggle-btn');
const chatModal = document.getElementById('chat-modal');
const closeChatBtn = document.getElementById('close-chat-btn');
const chatMessagesContainer = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const sendChatBtn = document.getElementById('send-chat-btn');

let chatHistory = [];

// Open/close chat modal
chatToggleBtn.addEventListener('click', () => {
    playSound('click');
    chatModal.classList.remove('hidden');
});

closeChatBtn.addEventListener('click', () => {
    playSound('click');
    chatModal.classList.add('hidden');
});

chatModal.addEventListener('click', (e) => {
    if (e.target === chatModal) {
        playSound('click');
        chatModal.classList.add('hidden');
    }
});

// Send message
sendChatBtn.addEventListener('click', sendChatMessage);
chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendChatMessage();
    }
});

async function sendChatMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    // Add user message to chat
    addChatMessage('user', message);
    chatInput.value = '';
    chatInput.style.height = 'auto';

    // Disable input while processing
    sendChatBtn.disabled = true;
    chatInput.disabled = true;
    sendChatBtn.innerHTML = '<span>⏳</span> Thinking...';

    try {
        // Get current code context if available
        const currentCode = codeInput.value.trim();
        const language = languageSelect.value;

        // Build system prompt with code context
        let systemPrompt = 'You are a helpful AI code assistant. You help developers understand code, debug issues, and learn programming concepts.';

        if (currentCode && currentCode.length > 0 && currentCode.length < 10000) {
            systemPrompt += `\n\nThe user has the following ${language} code in their editor:\n\`\`\`${language}\n${currentCode.substring(0, 2000)}\n\`\`\`\n\nUse this as context when answering their questions.`;
        }

        // Prepare messages
        const messages = [
            { role: 'system', content: systemPrompt },
            ...chatHistory,
            { role: 'user', content: message }
        ];

        // Call OpenAI API
        const customApiKey = getCustomApiKey();
        const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getToken()}`
        };
        if (customApiKey) {
            headers['X-OpenAI-Key'] = customApiKey;
        }

        const response = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify({ messages }),
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.error || 'Failed to get response');
        }

        const aiResponse = data.data.message;

        // Add AI response to chat
        addChatMessage('assistant', aiResponse);

        // Update chat history
        chatHistory.push({ role: 'user', content: message });
        chatHistory.push({ role: 'assistant', content: aiResponse });

        // Limit history to last 10 messages
        if (chatHistory.length > 20) {
            chatHistory = chatHistory.slice(-20);
        }

        playSound('success');

    } catch (error) {
        console.error('Chat error:', error);
        addChatMessage('system', `❌ Error: ${error.message}`);
        playSound('error');
    } finally {
        sendChatBtn.disabled = false;
        chatInput.disabled = false;
        sendChatBtn.innerHTML = '<span>📤</span> Send';
        chatInput.focus();
    }
}

function addChatMessage(role, content) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${role}`;

    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';

    // Convert markdown-style code blocks to HTML
    let formattedContent = content
        .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\n/g, '<br>');

    bubble.innerHTML = formattedContent;

    messageDiv.appendChild(bubble);
    chatMessagesContainer.appendChild(messageDiv);

    // Scroll to bottom
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
}

// ==================== Ignore Rules ====================
const enableIgnoreRulesCheckbox = document.getElementById('enable-ignore-rules');
const ignoreStatsDiv = document.getElementById('ignore-stats');

// Load ignore rules setting
function loadIgnoreRulesSetting() {
    const enabled = localStorage.getItem('enableIgnoreRules');
    if (enabled !== null) {
        enableIgnoreRulesCheckbox.checked = enabled === 'true';
    }
}

// Save ignore rules setting
enableIgnoreRulesCheckbox.addEventListener('change', (e) => {
    playSound('click');
    localStorage.setItem('enableIgnoreRules', e.target.checked);

    if (e.target.checked) {
        showNotification('✅ Ignore rules enabled', 'success');
    } else {
        showNotification('🚫 Ignore rules disabled', 'info');
    }
});

// Process code to remove ignored sections
function processIgnoreRules(code) {
    if (!enableIgnoreRulesCheckbox.checked) {
        return { processedCode: code, stats: null };
    }

    const lines = code.split('\n');
    const processedLines = [];
    let ignoring = false;
    let ignoredBlocks = 0;
    let ignoredLines = 0;
    let totalLines = lines.length;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmed = line.trim();

        // Check for block start
        if (trimmed.includes('@ai-ignore-start') || trimmed.includes('AI-IGNORE-START')) {
            ignoring = true;
            ignoredBlocks++;
            processedLines.push(''); // Keep line for formatting
            continue;
        }

        // Check for block end
        if (trimmed.includes('@ai-ignore-end') || trimmed.includes('AI-IGNORE-END')) {
            ignoring = false;
            processedLines.push(''); // Keep line for formatting
            continue;
        }

        // Check for single line ignore
        if (trimmed.includes('@ai-ignore-line') || trimmed.includes('AI-IGNORE-LINE')) {
            ignoredLines++;
            processedLines.push(''); // Keep line for formatting
            continue;
        }

        // If we're in an ignore block, skip the line
        if (ignoring) {
            ignoredLines++;
            processedLines.push(''); // Keep line for formatting
            continue;
        }

        // Keep the line
        processedLines.push(line);
    }

    const processedCode = processedLines.join('\n');
    const stats = {
        totalLines,
        ignoredLines,
        ignoredBlocks,
        processedLines: totalLines - ignoredLines,
        percentage: ((ignoredLines / totalLines) * 100).toFixed(1)
    };

    return { processedCode, stats };
}

// Update ignore stats display
function updateIgnoreStats(stats) {
    if (!stats || stats.ignoredLines === 0) {
        ignoreStatsDiv.classList.remove('visible');
        return;
    }

    ignoreStatsDiv.innerHTML = `
        📊 <strong>${stats.ignoredLines}</strong> lines ignored
        (${stats.ignoredBlocks} blocks, ${stats.percentage}% of code)
    `;
    ignoreStatsDiv.classList.add('visible');
}

loadIgnoreRulesSetting();

// ==================== GitHub Integration ====================
const githubToggleBtn = document.getElementById('github-toggle-btn');
const githubPanel = document.getElementById('github-panel');
const githubUrlInput = document.getElementById('github-url-input');
const loadGithubBtn = document.getElementById('load-github-btn');

// Toggle GitHub panel
githubToggleBtn.addEventListener('click', () => {
    playSound('click');
    githubPanel.classList.toggle('hidden');
    githubToggleBtn.classList.toggle('expanded');
});

// Load code from GitHub
loadGithubBtn.addEventListener('click', async () => {
    playSound('click');
    const url = githubUrlInput.value.trim();

    if (!url) {
        showNotification('⚠️ Please enter a GitHub URL', 'error');
        return;
    }

    // Convert GitHub URL to raw URL
    const rawUrl = convertToRawGithubUrl(url);
    if (!rawUrl) {
        showNotification('⚠️ Invalid GitHub URL. Please use a file URL like: https://github.com/user/repo/blob/main/file.js', 'error');
        return;
    }

    try {
        loadGithubBtn.disabled = true;
        loadGithubBtn.innerHTML = '<span>⏳</span> Loading...';

        const response = await fetch(rawUrl);
        if (!response.ok) {
            throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
        }

        const code = await response.text();

        // Set the code in the textarea
        codeInput.value = code;
        updateCharCount();

        // Auto-detect language from filename
        const filename = extractFilenameFromUrl(url);
        const detectedLang = detectLanguageFromFilename(filename);
        if (detectedLang) {
            languageSelect.value = detectedLang;
        }

        // Hide drop zone, show code
        dropZone.classList.add('hidden');

        showNotification(`✅ Loaded ${filename} from GitHub (${code.length} characters)`, 'success');
        playSound('success');

        // Optionally collapse the GitHub panel
        githubPanel.classList.add('hidden');
        githubToggleBtn.classList.remove('expanded');

    } catch (error) {
        console.error('GitHub fetch error:', error);
        showNotification(`❌ Failed to load from GitHub: ${error.message}`, 'error');
        playSound('error');
    } finally {
        loadGithubBtn.disabled = false;
        loadGithubBtn.innerHTML = '<span>📥</span> Load Code';
    }
});

// Convert GitHub URL to raw content URL
function convertToRawGithubUrl(url) {
    try {
        // Already a raw URL
        if (url.includes('raw.githubusercontent.com')) {
            return url;
        }

        // Convert github.com/user/repo/blob/branch/file to raw.githubusercontent.com/user/repo/branch/file
        const match = url.match(/github\.com\/([^\/]+)\/([^\/]+)\/blob\/(.+)/);
        if (match) {
            const [, user, repo, path] = match;
            return `https://raw.githubusercontent.com/${user}/${repo}/${path}`;
        }

        // Not a valid GitHub file URL
        return null;
    } catch (e) {
        return null;
    }
}

// Extract filename from URL
function extractFilenameFromUrl(url) {
    const parts = url.split('/');
    return parts[parts.length - 1] || 'unknown';
}

// Detect language from filename
function detectLanguageFromFilename(filename) {
    const ext = filename.split('.').pop().toLowerCase();
    const langMap = {
        'js': 'javascript',
        'jsx': 'javascript',
        'ts': 'typescript',
        'tsx': 'typescript',
        'py': 'python',
        'rb': 'ruby',
        'go': 'go',
        'rs': 'rust',
        'java': 'java',
        'cs': 'csharp',
        'php': 'php',
        'sql': 'sql',
        'html': 'html',
        'css': 'css',
        'sh': 'shell',
        'bash': 'shell'
    };
    return langMap[ext] || null;
}

