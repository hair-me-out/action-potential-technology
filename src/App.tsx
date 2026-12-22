import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { useRouter } from './hooks/useRouter';
import { useScrollMotion } from './hooks/useScrollMotion';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { SupportPage } from './pages/SupportPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { ContactPage } from './pages/ContactPage';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Action Potential Technologies Ltd',
  '/products': 'Products - Action Potential Technologies Ltd',
  '/support': 'Support - Action Potential Technologies Ltd',
  '/privacy': 'Privacy Policy - Action Potential Technologies Ltd',
  '/terms': 'Terms of Service - Action Potential Technologies Ltd',
  '/contact': 'Contact - Action Potential Technologies Ltd',
};

export function App() {
  const { path, navigate } = useRouter();
  useScrollMotion(path);

  useEffect(() => {
    document.title = PAGE_TITLES[path] ?? 'Action Potential Technologies Ltd';
  }, [path]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="scroll-progress-bar" aria-hidden="true" />
      <Navbar currentPath={path} onNavigate={navigate} />
      <main id="main-content">
        {path === '/' && <HomePage onNavigate={navigate} />}
        {path === '/products' && <ProductsPage onNavigate={navigate} />}
        {path === '/support' && <SupportPage onNavigate={navigate} />}
        {path === '/privacy' && <PrivacyPage />}
        {path === '/terms' && <TermsPage />}
        {path === '/contact' && <ContactPage />}
      </main>
      <Footer onNavigate={navigate} />
    </>
  );
}
