import React, { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import SalonFooter from './components/SalonFooter';
import SalonHeader from './components/SalonHeader';
import {
  ApplicationGlobalStyle,
  ApplicationLayoutMain,
  ApplicationLayoutShell,
} from './ApplicationLayout.style';

const ApplicationLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [resetInitialPage, setResetInitialPage] = useState(() => {
    const isReload = performance.getEntriesByType('navigation').some(
      (entry) => 'type' in entry && entry.type === 'reload',
    );
    return location.pathname === '/about'
      || (isReload && (location.pathname === '/services' || location.pathname === '/gallery'));
  });

  useEffect(() => {
    if (resetInitialPage) {
      if (location.pathname !== '/') {
        navigate('/', { replace: true });
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setResetInitialPage(false);
      }
    }
  }, [location.pathname, navigate, resetInitialPage]);

  if (resetInitialPage) return null;

  return (
    <>
      <ApplicationGlobalStyle />
      <ApplicationLayoutShell>
        <SalonHeader />
        <ApplicationLayoutMain>
          <Outlet />
        </ApplicationLayoutMain>
        <SalonFooter />
      </ApplicationLayoutShell>
    </>
  );
};

export default ApplicationLayout;
