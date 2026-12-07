import React from 'react';
import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import theme from './theme';
import { JerseyProvider, useJersey } from './context/JerseyContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import OrderPage from './pages/OrderPage';
import LoginPage from './pages/LoginPage';
import CardsPage from './pages/CardsPage';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useJersey();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <JerseyProvider>
        <BrowserRouter>
          <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            <Box component="main" sx={{ flexGrow: 1 }}>
              <Routes>
                <Route path="/" element={<OrderPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route
                  path="/orders"
                  element={
                    <ProtectedRoute>
                      <CardsPage />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Box>
            <Footer />
          </Box>
        </BrowserRouter>
      </JerseyProvider>
    </ThemeProvider>
  );
}
