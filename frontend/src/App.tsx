import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import Gallery from './pages/Gallery';
import Home from './pages/Home';
import { AppMain, AppShell, GlobalStyle } from './App.style';

const App: React.FC = () => (
  <>
    <GlobalStyle />
    <AppShell>
      <Header />
      <AppMain>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </AppMain>
      <Footer />
    </AppShell>
  </>
);

export default App;
