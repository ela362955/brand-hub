import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { CartProvider } from "@/contexts/CartContext";
import { OrderProvider } from "@/contexts/OrderContext";
import { BookingProvider } from "@/contexts/BookingContext";
import Result from "@/pages/Result";
import Quiz from "@/pages/Quiz";
import { DynamicConcentricRadar } from "@/components/DynamicConcentricRadar";
import { ROLES } from "@/lib/soulData";

// Helper to find and mount components
const mountComponent = (id: string, Component: React.ReactNode) => {
  const element = document.getElementById(id);
  if (element) {
    createRoot(element).render(
      <LanguageProvider>
        <CartProvider>
          <OrderProvider>
            <BookingProvider>
              {Component}
            </BookingProvider>
          </OrderProvider>
        </CartProvider>
      </LanguageProvider>
    );
  }
};

// Main App (Full SPA mode)
mountComponent("root", <App />);

// Individual Widgets for Elementor/WordPress
// 1. Quiz Widget
mountComponent("soul-quiz-widget", <Quiz />);

// 2. Result Widget (Full Result Page)
mountComponent("soul-result-widget", <Result />);

// 3. Radar Chart Widget (Standalone)
const radarElement = document.getElementById("soul-radar-widget");
if (radarElement) {
  // Try to get data from data attributes or default to example
  const dataAttr = radarElement.getAttribute("data-values");
  const roleId = radarElement.getAttribute("data-role") || "king_of_action";

  let elementsData = { red_eagle: 20, wind_voice: 20, mystic_deer: 20, thunder_horn: 20, star_fox: 20 };

  if (dataAttr) {
    try {
      const parsed = JSON.parse(dataAttr);
      elementsData = { ...elementsData, ...parsed };
    } catch (e) {
      console.error("Failed to parse radar data", e);
    }
  }

  const elementRadarData = [
    { name: '赤鷹 (Red Eagle)', value: elementsData.red_eagle, fullMark: 45 },
    { name: '風語 (Wind Voice)', value: elementsData.wind_voice, fullMark: 45 },
    { name: '玄鹿 (Mystic Deer)', value: elementsData.mystic_deer, fullMark: 45 },
    { name: '雷角 (Thunder Horn)', value: elementsData.thunder_horn, fullMark: 45 },
    { name: '星狐 (Star Fox)', value: elementsData.star_fox, fullMark: 45 },
  ];

  createRoot(radarElement).render(
    <LanguageProvider>
      <div className="w-full h-full min-h-[300px]">
        <DynamicConcentricRadar
          data={elementRadarData}
          subMetrics={{ self_awakening: 20, social_impact: 20, innovation: 20 }}
          roleId={roleId}
        />
      </div>
    </LanguageProvider>
  );
}
