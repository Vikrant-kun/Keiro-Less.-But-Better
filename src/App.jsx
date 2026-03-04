import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';

/* Shared */
import CustomCursor from './components/CustomCursor';
import Layout from './layouts/Layout';

/* Pages */
import HomePage from './pages/HomePage';
import CollectionsPage from './pages/CollectionsPage';
import PhilosophyPage from './pages/PhilosophyPage';
import JournalPage from './pages/JournalPage';
import AboutPage from './pages/AboutPage';

/**
 * App
 * Root component with React Router configuration.
 *
 * Route tree:
 *   /              → HomePage   (Hero + ProductScroll + Parallax + Collections)
 *   /collections   → CollectionsPage
 *   /philosophy    → PhilosophyPage
 *   /journal       → JournalPage
 *   /about         → AboutPage
 *
 * All routes share <Layout> which provides the Navbar and Footer,
 * plus a smooth AnimatePresence page-transition fade.
 *
 * <CustomCursor> lives outside the router so it never remounts on navigation.
 */
function App() {
  return (
    <BrowserRouter>
      {/* Custom cursor — portal-level, never remounts */}
      <CustomCursor />

      <Routes>
        <Route element={<Layout />}>
          <Route index path="/" element={<HomePage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/philosophy" element={<PhilosophyPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
