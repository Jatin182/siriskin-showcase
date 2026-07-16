import { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import PageWrapper from './components/layout/PageWrapper';
import CustomCursor from './components/ui/CustomCursor';
import ScrollToTop from './components/ui/ScrollToTop';
import ChatWidget from './components/ui/ChatWidget';
import SearchOverlay from './components/ui/SearchOverlay';
import CartDrawer from './components/cart/CartDrawer';
import LoginModal from './components/auth/LoginModal';
import RegisterModal from './components/auth/RegisterModal';
import ErrorBoundary from './components/ui/ErrorBoundary';

// Lazy-load all pages
const HomePage = lazy(() => import('./pages/HomePage'));
const ShopPage = lazy(() => import('./pages/ShopPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const OrderConfirmationPage = lazy(() => import('./pages/OrderConfirmationPage'));
const AccountPage = lazy(() => import('./pages/account/AccountPage'));
const ProfilePage = lazy(() => import('./pages/account/ProfilePage'));
const OrdersPage = lazy(() => import('./pages/account/OrdersPage'));
const WishlistPage = lazy(() => import('./pages/account/WishlistPage'));
const SkinQuizPage = lazy(() => import('./pages/SkinQuizPage'));
const RewardsPage = lazy(() => import('./pages/RewardsPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const IngredientPhilosophyPage = lazy(() => import('./pages/IngredientPhilosophyPage'));
const GiftGuidePage = lazy(() => import('./pages/GiftGuidePage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));
const ShippingReturnsPage = lazy(() => import('./pages/ShippingReturnsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const PageLoader = () => (
  <div className="min-h-screen bg-obsidian flex items-center justify-center">
    <div className="w-10 h-10 border border-champagne/30 border-t-champagne rounded-full animate-spin" />
  </div>
);

// Pages that should NOT show navbar/footer
const FULL_SCREEN_ROUTES = ['/checkout'];

const App = () => {
  const location = useLocation();
  const isFullScreen = FULL_SCREEN_ROUTES.some(r => location.pathname.startsWith(r));

  return (
    <>
      <CustomCursor />
      <ScrollToTop />
      <SearchOverlay />
      <CartDrawer />

      {!isFullScreen && <Navbar />}

      <Suspense fallback={<PageLoader />}>
        <ErrorBoundary locationKey={location.pathname}>
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />

            {/* Shop */}
            <Route path="/shop" element={<PageWrapper><ShopPage /></PageWrapper>} />
            <Route path="/shop/:category" element={<PageWrapper><ShopPage /></PageWrapper>} />
            <Route path="/product/:slug" element={<PageWrapper><ProductDetailPage /></PageWrapper>} />

            {/* Cart & Checkout */}
            <Route path="/cart" element={<PageWrapper><CartPage /></PageWrapper>} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-confirmation/:orderId" element={<PageWrapper><OrderConfirmationPage /></PageWrapper>} />

            {/* Account */}
            <Route path="/account" element={<AccountPage />}>
              <Route index element={<ProfilePage />} />
              <Route path="orders" element={<OrdersPage />} />
              <Route path="wishlist" element={<WishlistPage />} />
            </Route>

            {/* Content pages */}
            <Route path="/quiz" element={<PageWrapper><SkinQuizPage /></PageWrapper>} />
            <Route path="/rewards" element={<PageWrapper><RewardsPage /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><AboutPage /></PageWrapper>} />
            <Route path="/ingredients" element={<PageWrapper><IngredientPhilosophyPage /></PageWrapper>} />
            <Route path="/gifts" element={<PageWrapper><GiftGuidePage /></PageWrapper>} />
            <Route path="/faq" element={<PageWrapper><FAQPage /></PageWrapper>} />
            <Route path="/shipping" element={<PageWrapper><ShippingReturnsPage /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
            <Route path="/privacy" element={<PageWrapper><PrivacyPolicyPage /></PageWrapper>} />
            <Route path="/terms" element={<PageWrapper><TermsPage /></PageWrapper>} />

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AnimatePresence>
        </ErrorBoundary>
      </Suspense>

      {!isFullScreen && <Footer />}
      <ChatWidget />
      <LoginModal />
      <RegisterModal />
    </>
  );
};

export default App;
