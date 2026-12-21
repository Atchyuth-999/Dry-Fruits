/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { StoreLayout } from './components/Layout/StoreLayout';

const HomePage = lazy(() => import('./pages/Home/HomePage').then((m) => ({ default: m.HomePage })));
const ShopPage = lazy(() => import('./pages/Shop/ShopPage').then((m) => ({ default: m.ShopPage })));
const CategoryPage = lazy(() =>
  import('./pages/Category/CategoryPage').then((m) => ({ default: m.CategoryPage }))
);
const ProductDetailsPage = lazy(() =>
  import('./pages/ProductDetails/ProductDetailsPage').then((m) => ({
    default: m.ProductDetailsPage,
  }))
);
const GiftHampersPage = lazy(() =>
  import('./pages/GiftHampers/GiftHampersPage').then((m) => ({ default: m.GiftHampersPage }))
);
const BulkOrdersPage = lazy(() =>
  import('./pages/Bulk/BulkOrdersPage').then((m) => ({ default: m.BulkOrdersPage }))
);
const OurSourcingPage = lazy(() =>
  import('./pages/Sourcing/OurSourcingPage').then((m) => ({ default: m.OurSourcingPage }))
);
const AboutPage = lazy(() =>
  import('./pages/About/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const RecipesPage = lazy(() =>
  import('./pages/Recipes/RecipesPage').then((m) => ({ default: m.RecipesPage }))
);
const ReviewsPage = lazy(() =>
  import('./pages/Reviews/ReviewsPage').then((m) => ({ default: m.ReviewsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/Contact/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const WishlistPage = lazy(() =>
  import('./pages/Wishlist/WishlistPage').then((m) => ({ default: m.WishlistPage }))
);
const CartPage = lazy(() => import('./pages/Cart/CartPage').then((m) => ({ default: m.CartPage })));
const CheckoutPage = lazy(() =>
  import('./pages/Checkout/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const TrackOrderPage = lazy(() =>
  import('./pages/TrackOrder/TrackOrderPage').then((m) => ({ default: m.TrackOrderPage }))
);
const AccountPage = lazy(() =>
  import('./pages/Account/AccountPage').then((m) => ({ default: m.AccountPage }))
);
const FaqPage = lazy(() => import('./pages/FAQ/FaqPage').then((m) => ({ default: m.FaqPage })));
const PoliciesPage = lazy(() =>
  import('./pages/Policies/PoliciesPage').then((m) => ({ default: m.PoliciesPage }))
);
const SearchResultsPage = lazy(() =>
  import('./pages/Search/SearchResultsPage').then((m) => ({ default: m.SearchResultsPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFound/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const RouteFallback: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <div className="space-y-4 animate-pulse">
      <div className="h-8 w-64 bg-white rounded" />
      <div className="h-4 w-96 bg-white rounded" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
        <div className="h-64 bg-white rounded" />
        <div className="h-64 bg-white rounded" />
        <div className="h-64 bg-white rounded" />
      </div>
    </div>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <StoreLayout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/category/:slug" element={<CategoryPage />} />
              <Route path="/product/:slug" element={<ProductDetailsPage />} />
              <Route path="/gift-hampers" element={<GiftHampersPage />} />
              <Route path="/bulk-orders" element={<BulkOrdersPage />} />
              <Route path="/our-sourcing" element={<OurSourcingPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/recipes" element={<RecipesPage />} />
              <Route path="/recipes/:slug" element={<RecipesPage />} />
              <Route path="/reviews" element={<ReviewsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/track-order" element={<TrackOrderPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/policies" element={<PoliciesPage />} />
              <Route path="/policies/:type" element={<PoliciesPage />} />
              <Route path="/search" element={<SearchResultsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </StoreLayout>
      </StoreProvider>
    </BrowserRouter>
  );
}
