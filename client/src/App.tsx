import { Switch, Route } from "wouter";
import { AuthProvider } from "@/context/AuthContext";
import StudentLayout from "@/components/StudentLayout";
import Home from "@/pages/Home";
import Trends from "@/pages/Trends";
import Totems from "@/pages/Totems";
import About from "@/pages/About";
import Result from "@/pages/Result";
import Compatibility from "@/pages/Compatibility";
import Business from "@/pages/Business";
import Support from "@/pages/Support";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import Sora2Landing from "@/pages/Sora2Landing";
import SuperSalesLanding from "@/pages/SuperSalesLanding";
import AdminLogin from "@/pages/Admin/Login";
import AdminDashboard from "@/pages/Admin/Dashboard";
import AdminFeatures from "@/pages/Admin/Features";
import LecturerPerformance from "@/pages/Admin/Performance";
import LecturerOrganization from "@/pages/Admin/Organization";
import FeaturePlaceholder from "@/pages/Admin/FeaturePlaceholder";
import UserManagement from "@/pages/Admin/UserManagement";
import SharedCalendar from "@/pages/Admin/Calendar";
import PersonalPageBuilder from "@/pages/Admin/PersonalPageBuilder";
import EventDetail from "@/pages/Admin/EventDetail";
import AvailabilityManager from "@/pages/Admin/AvailabilityManager";
import BookingPage from "@/pages/Public/BookingPage";
import AdminLayout from "@/pages/Admin/AdminLayout";
import SoulTestLanding from "@/pages/Public/SoulTestLanding";
import CardGameLanding from "@/pages/Public/CardGameLanding";
import CreatorEla from "@/pages/Creators/Ela";
import StoriesPage from "@/pages/Public/StoriesPage";
import LecturerDirectory from "@/pages/Public/LecturerDirectory";

// Student Pages
import OrdersPage from "@/pages/Student/OrdersPage";
import CoursesPage from "@/pages/Student/CoursesPage";
import UnusedItemsPage from "@/pages/Student/UnusedItemsPage";
import ConsultationsPage from "@/pages/Student/ConsultationsPage";
import QuestionnairesPage from "@/pages/Student/QuestionnairesPage";
import AchievementsPage from "@/pages/Student/AchievementsPage";

import ProfileSettings from "@/pages/Student/ProfileSettings";
import Quiz from "@/pages/Quiz";

function App() {
  return (
    <AuthProvider>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/trends" component={Trends} />
        <Route path="/totems" component={Totems} />
        <Route path="/about" component={About} />
        <Route path="/quiz" component={Quiz} />
        <Route path="/result" component={Result} />
        <Route path="/compatibility" component={Compatibility} />
        <Route path="/business" component={Business} />
        <Route path="/support" component={Support} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/terms" component={Terms} />
        <Route path="/sora2" component={Sora2Landing} />
        <Route path="/super-sales" component={SuperSalesLanding} />

        {/* Admin Routes */}
        <Route path="/admin/login" component={AdminLogin} />

        <Route path="/admin/features">
          <AdminLayout>
            <AdminFeatures />
          </AdminLayout>
        </Route>

        <Route path="/admin/performance">
          <AdminLayout>
            <LecturerPerformance />
          </AdminLayout>
        </Route>

        <Route path="/admin/users">
          <AdminLayout>
            <UserManagement />
          </AdminLayout>
        </Route>

        <Route path="/admin/personal-page">
          <AdminLayout>
            <PersonalPageBuilder />
          </AdminLayout>
        </Route>

        <Route path="/admin/booking">
          <AdminLayout>
            <FeaturePlaceholder title="活動預約系統 (Booking)" />
          </AdminLayout>
        </Route>

        <Route path="/admin/calendar">
          <AdminLayout>
            <SharedCalendar />
          </AdminLayout>
        </Route>

        <Route path="/admin/events/:id">
          <AdminLayout>
            <EventDetail />
          </AdminLayout>
        </Route>

        <Route path="/admin/forms">
          <AdminLayout>
            <FeaturePlaceholder title="報名表單 (Forms)" />
          </AdminLayout>
        </Route>

        <Route path="/admin/payments">
          <AdminLayout>
            <FeaturePlaceholder title="線上金流 (Payments)" />
          </AdminLayout>
        </Route>

        <Route path="/admin/organization">
          <AdminLayout>
            <LecturerOrganization />
          </AdminLayout>
        </Route>

        <Route path="/admin/availability">
          <AdminLayout>
            <AvailabilityManager />
          </AdminLayout>
        </Route>

        <Route path="/admin" component={AdminDashboard} />

        {/* Product Landing Pages */}
        <Route path="/products/soul-test">
          <SoulTestLanding />
        </Route>
        <Route path="/products/card-game">
          <CardGameLanding />
        </Route>

        {/* Creator Pages */}
        <Route path="/creators/ela">
          <CreatorEla />
        </Route>

        {/* Directories */}
        <Route path="/lecturers">
          <LecturerDirectory />
        </Route>
        <Route path="/stories">
          <StoriesPage />
        </Route>

        {/* Public Booking Page */}
        <Route path="/events/:id/book">
          <BookingPage />
        </Route>

        {/* Student Pages - Independent Routes */}
        <Route path="/student/orders">
          <StudentLayout currentPage="orders">
            <OrdersPage />
          </StudentLayout>
        </Route>
        <Route path="/student/courses">
          <StudentLayout currentPage="courses">
            <CoursesPage />
          </StudentLayout>
        </Route>
        <Route path="/student/unused">
          <StudentLayout currentPage="unused">
            <UnusedItemsPage />
          </StudentLayout>
        </Route>
        <Route path="/student/consultations">
          <StudentLayout currentPage="consultations">
            <ConsultationsPage />
          </StudentLayout>
        </Route>
        <Route path="/student/questionnaires">
          <StudentLayout currentPage="questionnaires">
            <QuestionnairesPage />
          </StudentLayout>
        </Route>
        <Route path="/student/achievements">
          <StudentLayout currentPage="achievements">
            <AchievementsPage />
          </StudentLayout>
        </Route>
        <Route path="/student/profile">
          <StudentLayout currentPage="profile">
            <ProfileSettings />
          </StudentLayout>
        </Route>

        <Route>404: Page Not Found</Route>
      </Switch>
    </AuthProvider>
  );
}

export default App;
