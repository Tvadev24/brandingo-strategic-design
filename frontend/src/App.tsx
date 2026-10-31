import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { SiteProvider } from '@/context/SiteContext';
import { MainLayout, PageFallback } from '@/layouts/MainLayout';

// Route-level code splitting: each page is its own chunk
const Home = lazy(() => import('@/pages/Home'));
const About = lazy(() => import('@/pages/About'));
const Services = lazy(() => import('@/pages/Services'));
const ServiceDetail = lazy(() => import('@/pages/ServiceDetail'));
const Industries = lazy(() => import('@/pages/Industries'));
const IndustryDetail = lazy(() => import('@/pages/IndustryDetail'));
const Portfolio = lazy(() => import('@/pages/Portfolio'));
const ProjectDetail = lazy(() => import('@/pages/ProjectDetail'));
const Careers = lazy(() => import('@/pages/Careers'));
const JobDetail = lazy(() => import('@/pages/JobDetail'));
const Apply = lazy(() => import('@/pages/Apply'));
const Contact = lazy(() => import('@/pages/Contact'));
const Blog = lazy(() => import('@/pages/Blog'));
const BlogPost = lazy(() => import('@/pages/BlogPost'));
const Legal = lazy(() => import('@/pages/Legal'));
const NotFound = lazy(() => import('@/pages/NotFound'));
const AdminApp = lazy(() => import('@/pages/admin/AdminApp'));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="services/:slug" element={<ServiceDetail />} />
            <Route path="industries" element={<Industries />} />
            <Route path="industries/:slug" element={<IndustryDetail />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="portfolio/:slug" element={<ProjectDetail />} />
            <Route path="careers" element={<Careers />} />
            <Route path="careers/jobs/:slug" element={<JobDetail />} />
            <Route path="careers/apply" element={<Apply />} />
            <Route path="contact" element={<Contact />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<BlogPost />} />
            <Route path="privacy-policy" element={<Legal kind="privacy" />} />
            <Route path="terms" element={<Legal kind="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route
            path="admin/*"
            element={
              <AuthProvider>
                <Suspense fallback={<PageFallback />}>
                  <AdminApp />
                </Suspense>
              </AuthProvider>
            }
          />
        </Routes>
      </SiteProvider>
    </MotionConfig>
  );
}
