import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Suspense, useEffect, useState } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { Spinner } from '@/components/ui/Feedback';
import { ThemeProvider } from '@/context/ThemeContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

/**
 * Keeps the route element a page was mounted with. Without this, the page that is fading out
 * would re-render with the next route, and the incoming page would mount twice.
 */
function FrozenOutlet() {
  const outlet = useOutlet();
  const [frozen] = useState(outlet);
  return frozen;
}

export function PageFallback() {
  return <Spinner className="min-h-[70vh]" />;
}

/** Thin brand-coloured bar along the top edge showing how far the page has been read. */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-primary via-electric to-mint"
    />
  );
}

export function MainLayout() {
  const location = useLocation();
  return (
    <ThemeProvider>
      {(theme) => (
        <div data-theme={theme} className="min-h-screen bg-white text-ink">
          <ScrollToTop />
          <ScrollProgress />
          <Navbar />
          <AnimatePresence mode="wait" initial={false}>
            <motion.main
              id="main"
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="min-h-screen"
            >
              <Suspense fallback={<PageFallback />}>
                <FrozenOutlet />
              </Suspense>
            </motion.main>
          </AnimatePresence>
          <Footer />
        </div>
      )}
    </ThemeProvider>
  );
}
