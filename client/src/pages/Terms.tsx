import { motion } from "framer-motion";
import Layout from "@/components/Layout";

export default function Terms() {
    return (
        <Layout>
            <div className="min-h-screen pt-20 pb-12 px-4 md:px-8 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                >
                    <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">服務條款</h1>
                    <p className="text-muted-foreground">生效日期：2026年1月1日</p>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold">1. 接受條款</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            歡迎使用 Soul Trends。透過訪問或使用本網站，您同意受本服務條款（以下簡稱「本條款」）的約束。如果您不同意本條款的任何部分，請勿使用我們的服務。
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold">2. 服務內容</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Soul Trends 提供靈性產業趨勢分析、靈魂原型測驗及相關知識內容。我們保留隨時修改、暫停或終止服務的權利，恕不另行通知。
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold">3. 智慧財產權</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            本網站上的所有內容，包括但不限於文字、圖像、標誌、圖表和軟體，均為 Soul Trends 或其內容提供者的財產，受著作權法和其他智慧財產權法的保護。未經我們明確書面許可，您不得複製、分發或用於商業用途。
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold">4. 使用者行為</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            您同意不將本網站用於任何非法目的或違反本條款的行為。您不得試圖干擾網站的正常運作，或試圖未經授權訪問我們的系統。
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold">5. 贊助與退款政策</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Soul Trends 接受使用者的自願性贊助以支持網站運營。除非法律另有規定，所有的贊助款項在支付後即為最終決定，原則上不予退款。若您在贊助過程中遇到技術問題，請聯繫我們協助處理。
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold">6. 免責聲明</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            本網站提供的分析與建議僅供參考，不構成專業的心理諮商、醫療或財務建議。我們不對因使用本網站內容而產生的任何直接或間接損失負責。
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold">7. 準據法</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            本條款受中華民國法律管轄與解釋。如因本條款引起任何爭議，雙方同意以台灣台北地方法院為第一審管轄法院。
                        </p>
                    </section>
                </motion.div>
            </div>
        </Layout>
    );
}
