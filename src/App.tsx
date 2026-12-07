import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { speechService } from './services/speechService';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { GameSettingsPage } from './pages/GameSettingsPage';
import { GamePlayPage } from './pages/GamePlayPage';
import { CatalogPage } from './pages/CatalogPage';
import { AboutPage } from './pages/AboutPage';

const RouteSpeechCleanup: React.FC = () => {
  const location = useLocation();
  useEffect(() => {
    speechService.cancel();
  }, [location.pathname]);
  return null;
};

export const AppRoutes: React.FC = () => (
  <>
    <RouteSpeechCleanup />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/kategori/:categoryId" element={<CategoryPage />} />
      <Route path="/oyun/:gameId/ayarlar" element={<GameSettingsPage />} />
      <Route path="/oyun/:gameId/oyna" element={<GamePlayPage />} />
      <Route path="/katalog" element={<CatalogPage />} />
      <Route path="/hakkinda" element={<AboutPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </>
);

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
