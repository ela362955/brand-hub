import { Switch, Route } from "wouter";
import Home from "@/pages/Home";
import Trends from "@/pages/Trends";
import Totems from "@/pages/Totems";
import About from "@/pages/About";
import Result from "@/pages/Result";
import Compatibility from "@/pages/Compatibility";
import Products from "@/pages/Products";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Lecturers from "@/pages/Lecturers";
import Dashboard from "@/pages/Dashboard";
import QuizCheckout from "@/pages/QuizCheckout";
import Quiz from "@/pages/Quiz";
import CourseDetail from "@/pages/CourseDetail";
import Cart from "@/pages/Cart";
import Consultation from "@/pages/Consultation";
import OrderSuccess from "@/pages/OrderSuccess";
import NotFound from "@/pages/NotFound";
import { OrderDetail, CoursePlayer, QuestionnaireDetail } from "@/pages/MockPages";
import QuestPlayer from "@/pages/QuestPlayer";
import LecturerDetail from "@/pages/LecturerDetail";
import YingtongPage from "@/pages/Lecturer/YingtongPage";
import YingtongAbout from "@/pages/Lecturer/YingtongAbout";
import YingtongOrigins from "@/pages/Lecturer/YingtongOrigins";
import YingtongStories from "@/pages/Lecturer/YingtongStories";
import LecturerDashboard from "@/pages/LecturerDashboard";

import ScrollToTop from "@/components/ScrollToTop";

function App() {
  return (
    <>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/student/:page" component={Dashboard} />
        <Route path="/trends" component={Trends} />
        <Route path="/totems" component={Totems} />
        <Route path="/about" component={About} />
        <Route path="/result" component={Result} />
        <Route path="/compatibility" component={Compatibility} />
        <Route path="/products" component={Products} />
        <Route path="/business" component={Products} /> {/* Redirect/Alias for legacy */}

        {/* Functional Mock Routes */}
        <Route path="/orders/:id" component={OrderDetail} />
        <Route path="/course/:id" component={CoursePlayer} />
        <Route path="/questions/:id" component={QuestionnaireDetail} />

        {/* Real Dynamic Routes */}
        <Route path="/events/:id" component={CourseDetail} />
        <Route path="/courses/:id/learn" component={QuestPlayer} />
        <Route path="/courses/:id" component={CourseDetail} />
        <Route path="/workshops/:id" component={CourseDetail} />
        <Route path="/packages/:id" component={CourseDetail} />
        <Route path="/membership/:id" component={CourseDetail} />
        <Route path="/recurring/:id" component={CourseDetail} />
        <Route path="/vouchers/:id" component={CourseDetail} />

        <Route path="/login" component={Login} />
        <Route path="/lecturers" component={Lecturers} />
        <Route path="/lecturers/yingtong" component={YingtongPage} />
        <Route path="/lecturers/yingtong/about" component={YingtongAbout} />
        <Route path="/lecturers/yingtong/origins" component={YingtongOrigins} />
        <Route path="/lecturers/yingtong/stories" component={YingtongStories} />
        {/* Redirect generic ID used in list to new route if needed, or just let list link directly */}
        <Route path="/lecturers/L001" component={YingtongPage} />
        <Route path="/lecturers/:id" component={LecturerDetail} />
        <Route path="/lecturer/:page" component={Dashboard} />
        <Route path="/quiz" component={QuizCheckout} />
        <Route path="/quiz-start" component={Quiz} />
        <Route path="/quiz-free" component={Quiz} /> {/* This will be handled by Layout external link, but keep as fallback */}
        <Route path="/cart" component={Cart} />
        <Route path="/consultation" component={Consultation} />
        <Route path="/order-success/:id" component={OrderSuccess} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

export default App;
