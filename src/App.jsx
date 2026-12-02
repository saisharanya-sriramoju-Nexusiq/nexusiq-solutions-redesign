import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
import SiteLayout from '@/components/layout/SiteLayout';
import Home from '@/pages/Home';
import ContentRoutePage from '@/pages/ContentRoutePage';
import ProductsPage from '@/pages/ProductsPage';
import ProductPage from '@/pages/ProductPage';
import CaseStudiesPage from '@/pages/CaseStudiesPage';
import InsightsPage from '@/pages/InsightsPage';
import CompanyPage from '@/pages/CompanyPage';
import ServicesPage from '@/pages/ServicesPage';
import SolutionsPage from '@/pages/SolutionsPage';
import MascotAnimations from '@/pages/MascotAnimations';
import MenuConcepts from '@/pages/MenuConcepts';
import StallConcepts from '@/pages/StallConcepts';
import SolutionsConcepts from '@/pages/SolutionsConcepts';
import IndustriesPage from '@/pages/IndustriesPage';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
import ProtectedRoute from '@/components/ProtectedRoute';
import AdminGuard from '@/components/admin/AdminGuard';
import AdminContent from '@/pages/AdminContent';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-nexus-tint border-t-nexus-navy rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      {/* Add your page Route elements here */}
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/why-nexusiq/*" element={<ContentRoutePage basePath="/why-nexusiq" />} />
        <Route path="/mascot-animations" element={<MascotAnimations />} />
        <Route path="/menu-concepts" element={<MenuConcepts />} />
        <Route path="/stall-concepts" element={<StallConcepts />} />
        <Route path="/solutions-concepts" element={<SolutionsConcepts />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/solutions/*" element={<ContentRoutePage basePath="/solutions" />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/*" element={<ContentRoutePage basePath="/services" />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/industries/*" element={<ContentRoutePage basePath="/industries" />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:slug" element={<ProductPage />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
        <Route path="/case-studies/*" element={<CaseStudiesPage />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/insights/:category" element={<InsightsPage />} />
        <Route path="/insights/:category/:slug" element={<InsightsPage />} />
        <Route path="/company" element={<Navigate to="/company/about" replace />} />
        <Route path="/company/:page" element={<CompanyPage />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login?returnTo=%2Fadmin%2Fcontent" replace />} />}>
        <Route element={<AdminGuard />}>
          <Route path="/admin/content" element={<AdminContent />} />
        </Route>
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App