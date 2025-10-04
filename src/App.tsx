import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Workflow from './components/Workflow';
import OCRHighlight from './components/OCRHighlight';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import EmployeeDashboard from './dashboard/EmployeeDashboard';
import ManagerDashboard from './dashboard/ManagerDashboard';
import AdminDashboard from './dashboard/AdminDashboard';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string; role: 'employee' | 'manager' | 'admin' } | null>(null);

  const handleLoginSuccess = (u: { name: string; email: string; role: 'employee' | 'manager' | 'admin' }) => {
    setUser(u);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (user) {
    if (user.role === 'manager') {
      return <ManagerDashboard user={{ name: user.name, email: user.email, role: 'manager' }} onLogout={handleLogout} />;
    }
    if (user.role === 'admin') {
      return <AdminDashboard user={{ name: user.name, email: user.email, role: 'admin' }} onLogout={handleLogout} />;
    }
    return <EmployeeDashboard user={user} onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar onLoginClick={() => setShowLogin(true)} />
      <Hero />
      <Features />
      <Workflow />
      <OCRHighlight />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />

      <LoginModal
        open={showLogin}
        onClose={() => setShowLogin(false)}
        onSuccess={handleLoginSuccess}
      />
    </div>
  );
}

export default App;
