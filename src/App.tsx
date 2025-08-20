import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AppwriteProvider } from './appwrite/AppwriteContext';
import { Router } from './routes/Router'; // named export from Router.tsx

export default function App() {
  return (
    <AppwriteProvider>
      <NavigationContainer>
        <Router />
      </NavigationContainer>
    </AppwriteProvider>
  );
}
