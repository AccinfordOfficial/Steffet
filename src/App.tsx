
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Jobs from "./pages/Jobs";
import Employers from "./pages/Employers";
import Contact from "./pages/Contact";
import EmployeeLogin from "./pages/EmployeeLogin";
import EmployerLogin from "./pages/EmployerLogin";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";
import Privacypolicy from "./pages/Privacypolicy";
import Termsofservice from "./pages/Termsofservice";
import ScrollToTop from "./components/ScrollToTop";
import JobListings from "./pages/JobListings";
import UsersManagement from "./pages/UsersManagement";
import Companies from "./pages/Companies";
import Reports from "./pages/Reports";
import Payments from "./pages/Payments";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";



const queryClient = new QueryClient();

const App = () => (
  
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
      <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/employers" element={<Employers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/employee-login" element={<EmployeeLogin />} />
          <Route path="/employer-login" element={<EmployerLogin />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/Privacypolicy" element={<Privacypolicy />} />
          <Route path="/Termsofservice" element={<Termsofservice />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/jobs" element={<JobListings />} />
          <Route path="/admin/users" element={<UsersManagement />} />
          <Route path="/admin/companies" element={<Companies />} />
          <Route path="/admin/reports" element={<Reports />} />
          <Route path="/admin/payments" element={<Payments />} />
          <Route path="/admin/notifications" element={<Notifications />} />
          <Route path="/admin/settings" element={<Settings />} />
                  <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
