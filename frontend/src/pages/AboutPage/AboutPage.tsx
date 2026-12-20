import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HomePage from '../HomePage';

const AboutPage: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    document.getElementById('about')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, [location.key]);

  return <HomePage />;
};

export default AboutPage;
