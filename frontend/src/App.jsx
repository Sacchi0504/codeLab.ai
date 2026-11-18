import React from 'react';
import AppRoutes from './routes/AppRoutes';
import { UserProvider } from './context/user.context';
import { ToastProvider } from './context/toast.context';

export const App = () => {
  return (
    <UserProvider>
      <ToastProvider>
        <AppRoutes />
      </ToastProvider>
    </UserProvider>
  );
};

export default App;
