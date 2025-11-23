import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import { Login } from './pages/Login';
import { ItemList } from './pages/ItemList';
import { Toaster } from 'sonner';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useStore();
  if (!user) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route 
        path="/items" 
        element={
          <ProtectedRoute>
            <ItemList />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}

function App() {
  return (
    <StoreProvider>
      <Router>
        <AppRoutes />
        <Toaster position="top-center" richColors />
      </Router>
    </StoreProvider>
  );
}

export default App;
