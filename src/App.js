import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './component/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Home from './routes/Home';
import NotFound from './routes/NotFound';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/work/:slug" element={<Home />} />
              <Route path="/home" element={<Navigate to="/" replace />} />
              <Route path="/about" element={<Home scrollTarget="process" />} />
              <Route path="/project" element={<Home scrollTarget="work" />} />
              <Route path="/contact" element={<Home scrollTarget="contact" />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
