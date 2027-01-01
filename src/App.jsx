import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Toaster } from 'sonner';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MapBackgroundLayer from './components/MapBackgroundLayer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';
import {
  PageTransition,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import Home from './pages/Home';
import { initSmoothMomentumScroll } from './utils/smoothScroll';

const About = lazy(() => import('./pages/About'));
const Vehicles = lazy(() => import('./pages/Vehicles'));
const VehicleDetails = lazy(() => import('./pages/VehicleDetails'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Booking = lazy(() => import('./pages/Booking'));
const Contact = lazy(() => import('./pages/Contact'));

function PageFallback() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center">
      <div className="glass-panel flex flex-col items-center gap-3 rounded-2xl px-8 py-6">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-charcoal-200 border-t-brand-red" />
        <p className="text-xs font-medium text-charcoal-600">Loading page...</p>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-28 text-center">
      <div className="glass-card-strong rounded-3xl p-8 sm:p-12">
        <span className="rounded-full bg-brand-red-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-red">
          404
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-charcoal-900 sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm text-charcoal-600 sm:text-base">
          The page you are looking for might have been moved or does not exist.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center justify-center rounded-xl bg-brand-red px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-red-dark"
        >
          Return to Home
        </Link>
      </div>
    </section>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Home />
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition>
              <About />
            </PageTransition>
          }
        />
        <Route
          path="/vehicles"
          element={
            <PageTransition>
              <Vehicles />
            </PageTransition>
          }
        />
        <Route
          path="/vehicles/:slug"
          element={
            <PageTransition>
              <VehicleDetails />
            </PageTransition>
          }
        />
        <Route
          path="/gallery"
          element={
            <PageTransition>
              <Gallery />
            </PageTransition>
          }
        />
        <Route
          path="/booking"
          element={
            <PageTransition>
              <Booking />
            </PageTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <PageTransition>
              <Contact />
            </PageTransition>
          }
        />
        <Route
          path="*"
          element={
            <PageTransition>
              <NotFound />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

function AmbientParallaxGlows() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const orbOneY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const orbTwoY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const orbThreeY = useTransform(scrollYProgress, [0, 1], [0, -90]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <MapBackgroundLayer />
      <motion.div
        style={prefersReduced ? undefined : { y: orbOneY }}
        className="absolute -left-24 -top-20 h-[520px] w-[520px] rounded-full bg-amber-500/[0.07] blur-[150px] will-change-transform"
      />
      <motion.div
        style={prefersReduced ? undefined : { y: orbTwoY }}
        className="absolute right-[-6%] top-[12%] h-[480px] w-[480px] rounded-full bg-sky-500/[0.07] blur-[150px] will-change-transform"
      />
      <motion.div
        style={prefersReduced ? undefined : { y: orbThreeY }}
        className="absolute left-[10%] top-[44%] h-[540px] w-[540px] rounded-full bg-rose-500/[0.055] blur-[150px] will-change-transform"
      />
      <motion.div
        style={prefersReduced ? undefined : { y: orbOneY }}
        className="absolute -bottom-24 right-[8%] h-[500px] w-[500px] rounded-full bg-emerald-500/[0.055] blur-[150px] will-change-transform"
      />
    </div>
  );
}

export default function App() {
  useEffect(() => {
    return initSmoothMomentumScroll();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollProgressBar />
        <ScrollToTop />
        <Toaster theme="dark" position="top-right" richColors closeButton />

        <div className="relative flex min-h-screen flex-col bg-[#07090F] text-slate-100">
          {/* Scrolling Midnight Architectural Cartographic Map Canvas & Parallax Orbs */}
          <AmbientParallaxGlows />

          <Navbar />

          <main className="relative z-10 flex-1">
            <Suspense fallback={<PageFallback />}>
              <AnimatedRoutes />
            </Suspense>
          </main>

          <Footer />
          <WhatsAppButton />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
