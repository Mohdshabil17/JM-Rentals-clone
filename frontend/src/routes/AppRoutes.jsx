import { Routes, Route } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import AdminLayout from '../layouts/AdminLayout';
import ProtectedRoute from './ProtectedRoute';

import Home from '../pages/Home';
import AboutUs from '../pages/AboutUs';
import Services from '../pages/Services';
import ServiceDetail from '../pages/ServiceDetail';
import CompanyProfile from '../pages/CompanyProfile';
import Clients from '../pages/Clients';
import Projects from '../pages/Projects';
import Contact from '../pages/Contact';
import NotFound from '../pages/NotFound';

import AdminLogin from '../pages/admin/AdminLogin';
import AdminDashboard from '../pages/admin/AdminDashboard';
import ManageServices from '../pages/admin/ManageServices';
import ManageProjects from '../pages/admin/ManageProjects';
import ManagePartners from '../pages/admin/ManagePartners';
import ManageContent from '../pages/admin/ManageContent';
import ContactSubmissions from '../pages/admin/ContactSubmissions';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/company-profile" element={<CompanyProfile />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="services" element={<ManageServices />} />
        <Route path="projects" element={<ManageProjects />} />
        <Route path="partners" element={<ManagePartners />} />
        <Route path="content" element={<ManageContent />} />
        <Route path="messages" element={<ContactSubmissions />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
