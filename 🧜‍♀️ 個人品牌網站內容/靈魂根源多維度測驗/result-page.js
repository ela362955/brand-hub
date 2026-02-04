/**
 * Result Page Logic for Forminator Quiz
 * 
 * This script handles:
 * 1. Fetching answers from URL parameters or global object (Forminator integration).
 * 2. Calculating scores based on 45 Likert questions.
 * 3. Determining the dominant element/role.
 * 4. Rendering the Radar Chart.
 * 5. Displaying the narrative story based on answers.
 * 
 * Dependency: extendedSoulData (from 靈魂資料.js), Chart.js
 */

document.addEventListener('DOMContentLoaded', () => {
    // Determine source of answers
    const answers = getAnswersFromSource();

    if (answers && answers.length === 45) {
        processResults(answers);
    } else {
        // 4. 嘗試從 localStorage 讀取 (Forminator 跨頁傳遞用)
        const localAnswers = localStorage.getItem('soul_quiz_answers');
        if (localAnswers) {
            try {
                const parsed = JSON.parse(localAnswers);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    console.log('Found answers in localStorage:', parsed);
                    // 找到了！直接使用這些答案
                    processResults(parsed);
                    return;
                }
            } catch (e) { console.error('Error parsing local answers', e); }
        }

        console.warn('No valid answers found. Triggering DEMO MODE for user preview.');
        // 自動啟動預覽模式，讓使用者至少能看到畫面效果 (解決空白恐慌)
        // 隨機生成 3-5 分的答案，確保有明顯結果
        const mockAnswers = Array(45).fill(0).map(() => Math.floor(Math.random() * 3) + 3);

        // 顯示預覽提示條
        const container = document.querySelector('.soul-result-container');
        if (container) {
            const banner = document.createElement('div');
            banner.innerHTML = "👀 預覽模式 (Demo Mode) - 目前無測驗資料，僅顯示範例結果";
            banner.style.cssText = "background:var(--rose-gold); color:var(--deep-warm-gray); padding:10px; text-align:center; margin-bottom:20px; border-radius:10px; font-weight:bold; box-shadow: 0 5px 15px rgba(0,0,0,0.1);";
            container.insertBefore(banner, container.firstChild);
        }

        processResults(mockAnswers);
    }
});

function getAnswersFromSource() {
    // 1. Try URL Parameters (e.g. ?q1=5&q2=3...)
    const urlParams = new URLSearchParams(window.location.search);
    const answers = [];
    let hasParams = false;

    // Forminator might use name attributes like question-1, answer-1, etc.
    // Assuming we configure redirect with query string like: ?answers={submission_value} or individual fields
    // Let's assume a simplified passed format or parsing specific keys
    for (let i = 1; i <= 45; i++) {
        // Check for 'q1', 'question-1', 'answer-1' variations
        const val = urlParams.get(`q${i}`) || urlParams.get(`question-${i}`) || urlParams.get(`answer-${i}`);
        if (val) {
            hasParams = true;
            // Ensure value is 1-5 (Forminator might return text options, need mapping if not numeric)
            // Our CSV set values to 1,2,3,4,5 so likely we get the number.
            answers.push(parseInt(val, 10));
        }
    }

    if (hasParams && answers.length === 45) return answers;

    // 2. Try Global Object (if injected by PHP)
    if (window.userQuizAnswers && Array.isArray(window.userQuizAnswers)) {
        return window.userQuizAnswers;
    }

    return null;
}

function processResults(answers) {
    if (!window.extendedSoulData) {
        console.error('extendedSoulData not loaded.');
        return;
    }

    const data = window.extendedSoulData;
    const scores = { fire: 0, water: 0, wood: 0, earth: 0, metal: 0 };
    const subMetrics = { selfAwakening: 0, socialImpact: 0, innovation: 0 };
    const roleScores = {};

    // Calculate Scores
    answers.forEach((score, index) => {
        const question = data.questions[index]; // Index 0 matches Question 1
        if (!question) return;

        // Element Score
        if (scores.hasOwnProperty(question.element)) {
            scores[question.element] += score;
        }

        // Sub-metrics
        if (question.subMetrics) {
            if (question.subMetrics.selfAwakening) subMetrics.selfAwakening += score;
            if (question.subMetrics.socialImpact) subMetrics.socialImpact += score;
            if (question.subMetrics.innovation) subMetrics.innovation += score;
        }

        // Role Score logic (assuming simple accumulation for now, or based on specific request)
        // If question has roleId
        if (question.roleId) {
            roleScores[question.roleId] = (roleScores[question.roleId] || 0) + score;
        }
    });

    // Find Dominant Element
    let maxScore = -1;
    let dominantElement = 'fire'; // Default

    Object.entries(scores).forEach(([element, score]) => {
        if (score > maxScore) {
            maxScore = score;
            dominantElement = element;
        }
    });

    // Find Primary Role (highest score)
    let maxRoleScore = -1;
    let primaryRole = 'soul_navigator'; // Default
    Object.entries(roleScores).forEach(([roleId, score]) => {
        if (score > maxRoleScore) {
            maxRoleScore = score;
            primaryRole = roleId;
        }
    });

    // Render UI
    renderRadarChart(scores);
    renderResultContent(dominantElement, primaryRole, scores, subMetrics);
    renderStory(answers); // Narrative function
}

function renderRadarChart(scores) {
    const ctx = document.getElementById('soulRadarChart');
    if (!ctx) return;

    // 品牌色定義 (Soul Light Theme)
    const brandColors = {
        roseGold: '#F8C1BF',     // 主色 (Spiritual Rose Gold)
        soulLavender: '#CBD9FC', // 靈性層 (Soul Lavender)
        calmStone: '#8E8E8E',    // 內文 (Calm Stone)
        soulCream: '#F6F4EF',    // 背景 (Soul Cream)
        deepGray: '#5A4A4A',     // 標題 (Deep Warm Gray)
        softGold: '#E6D3A3'      // 細節 (Soft Gold)
    };

    // Translation for labels
    const labels = {
        fire: '火 (創造)',
        water: '水 (情感)',
        wood: '木 (成長)',
        earth: '土 (穩定)',
        metal: '金 (變革)'
    };

    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: [labels.fire, labels.water, labels.wood, labels.earth, labels.metal],
            datasets: [{
                label: '靈魂元素能量',
                data: [scores.fire, scores.water, scores.wood, scores.earth, scores.metal],
                backgroundColor: 'rgba(248, 193, 191, 0.5)', // Rose Gold 半透明
                borderColor: brandColors.roseGold,
                pointBackgroundColor: brandColors.roseGold,
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: brandColors.roseGold,
                borderWidth: 2
            }, {
                label: '平均能量場', // 參照組
                data: [35, 35, 35, 35, 35], // 降低平均線，突顯個人特質
                backgroundColor: 'rgba(203, 217, 252, 0.2)', // Soul Lavender 極淡
                borderColor: brandColors.soulLavender,
                pointBackgroundColor: brandColors.soulLavender,
                pointBorderColor: '#fff',
                borderWidth: 1,
                borderDash: [5, 5]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: {
                        color: 'rgba(142, 142, 142, 0.15)' // Calm Stone 淡化
                    },
                    grid: {
                        color: 'rgba(230, 211, 163, 0.3)' // Soft Gold 淡化
                    },
                    pointLabels: {
                        color: brandColors.deepGray,
                        font: {
                            size: 14,
                            family: "'Outfit', sans-serif",
                            weight: '600'
                        }
                    },
                    ticks: {
                        display: false,
                        backdropColor: 'transparent'
                    },
                    suggestedMin: 0,
                    suggestedMax: 45
                }
            },
            plugins: {
                legend: {
                    labels: {
                        color: brandColors.deepGray,
                        font: {
                            family: "'Outfit', sans-serif"
                        }
                    }
                }
            }
        }
    });
}

function renderResultContent(element, roleId, scores, subMetrics) {
    // Map data to UI
    // Assuming UI has elements with IDs: result-title, result-description, etc.
    // Also using data from extendedSoulData

    // Use extendedSoulData if available, otherwise fallback
    const roleData = window.extendedSoulData.roles[roleId];
    if (roleData) {
        setText('result-role-name', roleData.name);
        setText('result-role-title', roleData.title);
        setText('result-blessing', roleData.blessing);
        setText('result-career', roleData.career);
        setText('result-shadow', roleData.shadow);
        setText('result-wealth', roleData.wealth);
    }

    // Set Element Image if uploaded (Mapping element to image file name)
    // Note: User uploaded images are handled via WordPress Media Library usually.
    // We can set src by ID 'element-image'

    const elementImageMap = {
        fire: 'element_fire_phoenix_variant',
        water: 'element_water_flow_variant',
        wood: 'element_wood_deer_variant',
        earth: 'element_earth_fox_variant',
        metal: 'element_metal_lightning_variant'
    };

    const imgName = elementImageMap[element];
    const imgEl = document.getElementById('result-element-image');
    if (imgEl && imgName) {
        // Assuming images are in an 'assets' folder or similar, hardcoding placeholder for now or dynamic path
        // imgEl.src = `/wp-content/uploads/custom/${imgName}.png`; 
        imgEl.alt = element;
    }
}

function renderStory(answers) {
    const storyContainer = document.getElementById('soul-story-content');
    if (!storyContainer || !window.extendedSoulData.story) return;

    let storyHTML = '';
    // Construct story based on high scores? 
    // Or just display the full linear story enriched?
    // Current requirement: "Narrative based on answers".
    // Simple logic: If answer is 4 or 5 (Agree/Strongly Agree), show that sentence highlighted or appended.

    const questions = window.extendedSoulData.questions;
    const storySegments = window.extendedSoulData.story; // Array of {id, segment}

    // Concept: The user's story is built from the segments they resonated with (Score >= 4)
    // If Score < 3, maybe omit or show a different variation?
    // For now, let's list the segments that resonated most as "Your Soul Journey".

    let resonatingSegments = [];
    answers.forEach((score, index) => {
        if (score >= 4) {
            // Find corresponding story segment. Assuming 1-to-1 mapping by ID or index.
            // Questions ID 1..45, Story Segments ID 1..45
            const segmentObj = storySegments.find(s => s.id === (index + 1));
            if (segmentObj) {
                resonatingSegments.push(segmentObj.segment);
            }
        }
    });

    if (resonatingSegments.length > 0) {
        storyHTML = `<p>${resonatingSegments.join('</p><p>')}</p>`;
    } else {
        storyHTML = "<p>您的靈魂之旅尚在潛伏期，等待覺醒的時刻。</p>";
    }

    storyContainer.innerHTML = storyHTML;
}

function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}
