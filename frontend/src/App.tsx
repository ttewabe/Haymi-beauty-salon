import React from 'react';
import { Outlet } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import { AppMain, AppShell, GlobalStyle } from './App.style';

const App: React.FC = () => (
  <>
    <GlobalStyle />
    <AppShell>
      <Header />
      <AppMain>
        <Outlet />
      </AppMain>
      <Footer />
    </AppShell>
  </>
);

export default App;
