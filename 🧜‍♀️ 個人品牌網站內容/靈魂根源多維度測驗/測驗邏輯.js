// Updated script.js to use extended question set and compute sub‑metrics
// Global State
let currentQuestionIndex = 0;
let userScores = {
    fire: 0,
    water: 0,
    wood: 0,
    earth: 0,
    metal: 0
};
let userSubMetrics = {
    selfAwakening: 0,
    socialImpact: 0,
    innovation: 0
};
// Store individual role scores to find the primary archetype
let roleScores = {};

// Data source (extendedSoulData is loaded via <script src="soul_data_extended.js"></script>)
const data = extendedSoulData;

// DOM Elements
const screens = {
    welcome: document.getElementById('welcome-screen'),
    quiz: document.getElementById('quiz-screen'),
    loading: document.getElementById('loading-screen'),
    result: document.getElementById('result-screen')
};

const ui = {
    progressBar: document.getElementById('progress-bar'),
    currentQ: document.getElementById('current-q'),
    totalQ: document.getElementById('total-q'),
    questionText: document.getElementById('question-text'),
    startBtn: document.getElementById('start-btn'),
    scaleBtns: document.querySelectorAll('.scale-btn')
};

// Initialize
function init() {
    ui.startBtn.addEventListener('click', startQuiz);
    ui.scaleBtns.forEach(btn => {
        btn.addEventListener('click', e => {
            const score = parseInt(e.target.dataset.score);
            handleAnswer(score);
        });
    });
    // Show total number of questions
    ui.totalQ.textContent = data.questions.length;
}

function startQuiz() {
    switchScreen('quiz');
    loadQuestion(0);
}

function switchScreen(screenName) {
    Object.values(screens).forEach(el => {
        el.classList.remove('active');
        el.classList.add('hidden');
    });
    const target = screens[screenName];
    target.classList.remove('hidden');
    setTimeout(() => target.classList.add('active'), 50);
}

function loadQuestion(index) {
    const q = data.questions[index];
    ui.questionText.textContent = q.text;
    ui.currentQ.textContent = index + 1;
    const progress = (index / data.questions.length) * 100;
    ui.progressBar.style.width = `${progress}%`;
}

function handleAnswer(score) {
    const q = data.questions[currentQuestionIndex];
    // Element score
    userScores[q.element] += score;
    // Sub‑metrics score (only add when flag = 1)
    if (q.subMetrics) {
        if (q.subMetrics.selfAwakening) userSubMetrics.selfAwakening += score;
        if (q.subMetrics.socialImpact) userSubMetrics.socialImpact += score;
        if (q.subMetrics.innovation) userSubMetrics.innovation += score;
    }
    // Role score
    if (!roleScores[q.roleId]) roleScores[q.roleId] = 0;
    roleScores[q.roleId] += score;
    // Next Question
    currentQuestionIndex++;
    if (currentQuestionIndex < data.questions.length) {
        loadQuestion(currentQuestionIndex);
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    switchScreen('loading');
    setTimeout(() => {
        calculateResults();
        switchScreen('result');
    }, 1500);
}

function calculateResults() {
    // Primary Role (same logic as before)
    const sortedRoles = Object.keys(roleScores).sort((a, b) => {
        const diff = roleScores[b] - roleScores[a];
        if (diff !== 0) return diff;
        const elemA = getElementByRole(a);
        const elemB = getElementByRole(b);
        return userScores[elemB] - userScores[elemA];
    });
    const primaryRoleId = sortedRoles[0];
    renderRoleResult(primaryRoleId);
    renderChart();
    // For now, we simply log sub‑metrics – can be displayed later.
    console.log('Sub‑metrics:', userSubMetrics);
}

function getElementByRole(roleId) {
    const q = data.questions.find(q => q.roleId === roleId);
    return q ? q.element : 'fire';
}

function renderRoleResult(roleId) {
    const role = data.roles[roleId];
    if (!role) return;
    const elementKey = getElementByRole(roleId);
    const elementInfo = data.elements[elementKey];
    document.getElementById('role-element-badge').textContent = elementInfo.label;
    document.getElementById('role-element-badge').style.backgroundColor = elementInfo.borderColor;
    document.getElementById('role-name').textContent = role.name;
    document.getElementById('role-title').textContent = role.title;
    document.getElementById('role-blessing').textContent = role.blessing;
    document.getElementById('role-career').textContent = role.career;
    document.getElementById('role-shadow').textContent = role.shadow;
    document.getElementById('role-wealth').textContent = role.wealth;
}

function renderChart() {
    const ctx = document.getElementById('soulRadarChart').getContext('2d');
    const dataValues = [
        userScores.fire,
        userScores.water,
        userScores.wood,
        userScores.earth,
        userScores.metal
    ];
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: [
                data.elements.fire.name,
                data.elements.water.name,
                data.elements.wood.name,
                data.elements.earth.name,
                data.elements.metal.name
            ],
            datasets: [{
                label: '靈魂能量分佈',
                data: dataValues,
                fill: true,
                backgroundColor: 'rgba(126, 87, 194, 0.2)',
                borderColor: '#7e57c2',
                pointBackgroundColor: '#26c6da',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#26c6da'
            }]
        },
        options: {
            scales: {
                r: {
                    angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    pointLabels: { color: '#fff', font: { size: 12, family: "'Outfit', sans-serif" } },
                    ticks: { display: false, backdropColor: 'transparent' },
                    suggestedMin: 0,
                    suggestedMax: 20
                }
            },
            plugins: { legend: { display: false } }
        }
    });
}

// Start the app
init();
