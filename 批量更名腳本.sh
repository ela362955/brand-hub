#!/bin/bash

# Define a function to safely move files
safe_mv() {
    if [ -e "$1" ]; then
        git mv "$1" "$2"
        echo "Renamed: $1 -> $2"
    else
        echo "Skipping (not found): $1"
    fi
}

# Social Media Content
safe_mv "📱 社群貼文內容/第1週_起步/post2_soul_test.md" "📱 社群貼文內容/第1週_起步/貼文2_靈魂測驗.md"
safe_mv "📱 社群貼文內容/第1週_起步/post3_rock_bottom_decision.md" "📱 社群貼文內容/第1週_起步/貼文3_谷底決策.md"
safe_mv "📱 社群貼文內容/第2週_建立/post1_child_question.md" "📱 社群貼文內容/第2週_建立/貼文1_孩子提問.md"
safe_mv "📱 社群貼文內容/第2週_建立/post2_abundance_belief.md" "📱 社群貼文內容/第2週_建立/貼文2_豐盛信念.md"
safe_mv "📱 社群貼文內容/第2週_建立/post3_postpartum_depression.md" "📱 社群貼文內容/第2週_建立/貼文3_產後憂鬱.md"
safe_mv "📱 社群貼文內容/第3週_深化/post1_relationship_repair.md" "📱 社群貼文內容/第3週_深化/貼文1_關係修復.md"
safe_mv "📱 社群貼文內容/社群平台/2026_line_greeting.md" "📱 社群貼文內容/社群平台/2026_Line問候.md"

# Knowledge Supply
safe_mv "知識補給站/2026_01_06_Daily_Feed_ExpertSecrets.md" "知識補給站/2026_01_06_每日知識_專家機密.md"
safe_mv "知識補給站/2026_01_07_Daily_Feed_ExpertSecrets_Part2.md" "知識補給站/2026_01_07_每日知識_專家機密_第二部.md"
safe_mv "知識補給站/2026_Knowledge_Input_Plan.md" "知識補給站/2026_知識輸入計畫.md"

# Spirit Realm
safe_mv "🔮 靈域共創局/service_cards.html" "🔮 靈域共創局/服務卡片.html"

# HowTeach and JiaXing
safe_mv "🚀 佳興成長營/好教/Sora2_Landing_Page" "🚀 佳興成長營/好教/Sora2_銷售頁"
safe_mv "🚀 佳興成長營/remove_logo_merge.py" "🚀 佳興成長營/移除Logo合併.py"
safe_mv "🚀 佳興成長營/fix_resizing.py" "🚀 佳興成長營/修復調整大小.py"

# Personal Brand
safe_mv "🧜‍♀️ 個人品牌網站內容/WooCommerce_Import_Products_13_17.csv" "🧜‍♀️ 個人品牌網站內容/WooCommerce_商品匯入_13_17.csv"
safe_mv "🧜‍♀️ 個人品牌網站內容/WP_Page_2_Quiz_Matrix_en.md" "🧜‍♀️ 個人品牌網站內容/WP_頁面_2_測驗矩陣_英.md"
safe_mv "🧜‍♀️ 個人品牌網站內容/WP_Page_4_Growth_Advice_en.md" "🧜‍♀️ 個人品牌網站內容/WP_頁面_4_成長建議_英.md"
safe_mv "🧜‍♀️ 個人品牌網站內容/WP_Page_6_Appendix_Resources_en.md" "🧜‍♀️ 個人品牌網站內容/WP_頁面_6_附錄資源_英.md"
