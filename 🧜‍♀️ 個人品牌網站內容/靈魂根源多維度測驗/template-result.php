<?php
/**
 * Template Name: Soul Roots Result Page
 * Description: Custom result page for Soul Roots Multidimensional Test.
 */

get_header();
?>

<!-- Import Custom CSS -->
<link rel="stylesheet" href="<?php echo get_stylesheet_directory_uri(); ?>/result-page.css?ver=soul_light_v1">
<!-- Chart.js CDN -->
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

<div class="container">
    <header>
        <h1>靈魂根源 · 多維度測驗結果</h1>
        <p class="subtitle">探索你的靈魂藍圖與天賦能量</p>
    </header>

    <!-- Main Result Panel -->
    <div class="result-panel">
        <!-- Visuals (Left) -->
        <div class="visual-section">
            <div class="chart-container">
                <canvas id="soulRadarChart"></canvas>
            </div>
            <!-- Element Image (Dynamic) -->
            <img id="result-element-image" class="element-image" src="" alt="Element" style="display:none;"
                onload="this.style.display='block'">
        </div>

        <!-- Content (Right) -->
        <div class="content-section">
            <span id="role-element-badge" class="role-badge">分析中...</span>
            <h2 id="result-role-name" class="role-name">正在計算...</h2>
            <h3 id="result-role-title" class="role-title"></h3>

            <div class="info-grid">
                <div class="info-card">
                    <span class="info-label">✨ 天賦祝福</span>
                    <p id="result-blessing" class="info-text"></p>
                </div>
                <div class="info-card">
                    <span class="info-label">🚀 職業方向</span>
                    <p id="result-career" class="info-text"></p>
                </div>
                <div class="info-card">
                    <span class="info-label">🌑 陰影挑戰</span>
                    <p id="result-shadow" class="info-text"></p>
                </div>
                <div class="info-card">
                    <span class="info-label">💰 財富密碼</span>
                    <p id="result-wealth" class="info-text"></p>
                </div>
            </div>
        </div>
    </div>

    <!-- Story Narrative Section -->
    <div class="story-section">
        <h3 class="story-title">您的靈魂旅程敘事</h3>
        <div id="soul-story-content" class="story-content">
            <p>正在讀取您的靈魂紀錄...</p>
        </div>
    </div>

    <!-- Call to Action -->
    <div class="cta-section">
        <a href="https://l2-mirror-crown.com/consultation" class="btn-glow">預約深度靈魂解讀</a>
        <br><br>
        <p style="color: var(--text-muted); font-size: 0.9rem;">分享你的測驗結果：#靈魂根源 #L2MirrorCrown</p>
    </div>
</div>

<!-- Import Data & Logic -->
<script src="<?php echo get_stylesheet_directory_uri(); ?>/靈魂資料.js?ver=soul_light_v1" type="module"></script>
<script src="<?php echo get_stylesheet_directory_uri(); ?>/result-page.js?ver=soul_light_v1" defer></script>

<!-- Mock Data Injection for Testing (Remove in Production if Forminator passes query params) -->
<script>
    // Example: If URL doesn't have params, we can inject logic here or handle in result-page.js
</script>

<?php get_footer(); ?>