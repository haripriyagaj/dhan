// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import "./index.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Register from "./pages/Register";
import FundraiserForm from "./pages/FundraiserForm";
import FundraiserDetails from "./pages/FundraiserDetails";
import HowItWorks from "./pages/HowItWorks";
import BrowseFundraiser from "./pages/BrowseFundraiser";
import ContributionPage from "./pages/ContributionPage";
import PaymentPage from "./pages/PaymentPage";

// Volunteer Pages
import VolunteerLogin from "./pages/VolunteerLogin";
import VolunteerDashboard from "./pages/VolunteerDashboard";
import CreateCompaign from "./pages/CreateCompaign";

// Extra Pages
import OurStory from "./pages/OurStory";
import SocialImpactPlan from "./pages/SocialImpactPlan";

// Admin Pages
import AdminDashboard from "./pages/Admindashboard";
import Adminlogin from "./pages/Adminlogin";

const AppContent = () => {
  const location = useLocation();

  // Routes where we hide header/footer
  const hiddenLayoutRoutes = [
    "/login",
    "/register",
    "/volunteer-login",
    "/volunteer-dashboard", // ✅ Hide header/footer here
    "/admin-dashboard",     // ✅ Hide header/footer here
    "/admin-login"
  ];

  const isHiddenLayout = hiddenLayoutRoutes.includes(location.pathname);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex flex-col">
      {/* Render header only if NOT hidden page */}
      {!isHiddenLayout && <Header />}

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/fundraiser" element={<FundraiserForm />} />
          <Route path="/fundraiserdetails" element={<FundraiserDetails />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/browse" element={<BrowseFundraiser />} />
          <Route path="/contribute" element={<ContributionPage />} />
          <Route path="/payment" element={<PaymentPage />} />

          {/* Volunteer Routes */}
          <Route path="/volunteer-login" element={<VolunteerLogin />} />
          <Route path="/volunteer-dashboard" element={<VolunteerDashboard />} />
          <Route path="/create-compaign" element={<CreateCompaign />} />
          <Route path="/social-impact-plan" element={<SocialImpactPlan />} />

          {/* Other Pages */}
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/admin-login" element={<Adminlogin />} />
        </Routes>
      </main>

      {/* Render footer only if NOT hidden page */}
      {!isHiddenLayout && <Footer />}
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
