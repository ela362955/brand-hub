import { motion } from "framer-motion";
import Layout from "@/components/Layout";

export default function Privacy() {
    return (
        <Layout>
            <div className="min-h-screen pt-20 pb-12 px-4 md:px-8 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                >
                    <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">隱私權政策</h1>
                    <p className="text-muted-foreground">生效日期：2026年1月1日</p>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold">1. 簡介</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            歡迎使用 Soul Trends（以下簡稱「我們」）。我們非常重視您的隱私權，本隱私權政策旨在說明我們如何收集、使用、披露和保護您的個人資訊。當您使用我們的服務時，即表示您同意本政策所述的資訊處理方式。
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold">2. 我們收集的資訊</h2>
                        <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                            <li><strong>個人識別資訊：</strong>例如您的姓名、電子郵件地址、Soul ID 等（僅在您主動提供時收集）。</li>
                            <li><strong>使用數據：</strong>例如您的 IP 地址、瀏覽器類型、訪問時間以及您在我們網站上的瀏覽行為。</li>
                            <li><strong>測驗數據：：</strong>您在靈魂測驗中提供的回答，這些數據用於生成您的分析報告。</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold">3. 資訊的使用</h2>
                        <p className="text-muted-foreground leading-relaxed">我們將收集的資訊用於以下目的：</p>
                        <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                            <li>提供、運營和維護我們的服務。</li>
                            <li>改進、個性化和擴展我們的服務內容。</li>
                            <li>分析您使用我們網站的方式，以優化使用者體驗。</li>
                            <li>處理您的贊助交易並發送相關確認（如適用）。</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold">4. 資訊分享與披露</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            除法律要求或為了保護我們的權利外，我們不會將您的個人資訊出售、出租或分享給第三方。對於金流交易，您的付款資訊將直接由第三方支付處理商（如藍新金流/綠界科技）處理，我們不會儲存您的完整信用卡資訊。
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold">5. 數據安全</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            我們採取合理的安全措施來保護您的個人資訊免受未經授權的訪問、使用或披露。然而，請注意，網際網路上的數據傳輸無法保證 100% 安全。
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold">6. 聯絡我們</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            如果您對本隱私權政策有任何疑問，請透過以下方式聯繫我們：<br />
                            Email: contact@soultrends.com
                        </p>
                    </section>
                </motion.div>
            </div>
        </Layout>
    );
}
