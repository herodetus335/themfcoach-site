import React from 'react';
import type { RouteRecord } from 'vite-react-ssg';
// Public paths: keep in sync with seo/sitemapRoutes.ts (/, /form, /pricing, /calculator, /privacy)
// /holiday is campaign-only and noindex — intentionally omitted from the sitemap.
import Layout from './Layout';
import Home from './pages/Home';
import FormPage from './components/FormPage';
import PricingPage from './pages/PricingPage';
import CalculatorPage from './pages/CalculatorPage';
import PrivacyPage from './pages/PrivacyPage';
import HolidayPage from './pages/HolidayPage';
import HolidayBookingPage from './pages/HolidayBookingPage';

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'form', element: <FormPage /> },
      { path: 'pricing', element: <PricingPage /> },
      { path: 'calculator', element: <CalculatorPage /> },
      { path: 'privacy', element: <PrivacyPage /> },
      { path: 'holiday', element: <HolidayPage /> },
      { path: 'holiday/book', element: <HolidayBookingPage /> },
    ],
  },
];

export default routes;
