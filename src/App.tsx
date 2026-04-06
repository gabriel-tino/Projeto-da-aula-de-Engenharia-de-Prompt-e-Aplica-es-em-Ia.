import React, { useEffect } from 'react';
import { NeumorphismProvider, useNeumorphism } from './context/NeumorphismContext';
import { MainLayout } from './components/Layout/MainLayout';
import { NeumorphicCard } from './components/Preview/NeumorphicCard';
import { Sidebar } from './components/Controls/Sidebar';
import { ErrorBoundary } from './components/ErrorBoundary';
import { fetchConfig } from './lib/firebase';
import { LandingPage } from './components/LandingPage';

function AppContent() {
  const { state } = useNeumorphism();

  if (!state.hasEntered) {
    return <LandingPage />;
  }

  return (
    <MainLayout sidebar={<Sidebar />}>
      <div className="flex flex-col items-center justify-center w-full h-full">
         <NeumorphicCard />
      </div>
    </MainLayout>
  );
}

export default function App() {
  useEffect(() => {
    fetchConfig();
  }, []);

  return (
    <ErrorBoundary>
      <NeumorphismProvider>
        <AppContent />
      </NeumorphismProvider>
    </ErrorBoundary>
  );
}
