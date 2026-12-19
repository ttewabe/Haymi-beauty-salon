import React from 'react';
import { Outlet } from 'react-router-dom';
import SalonFooter from './components/SalonFooter';
import SalonHeader from './components/SalonHeader';
import {
  ApplicationGlobalStyle,
  ApplicationLayoutMain,
  ApplicationLayoutShell,
} from './ApplicationLayout.style';

const ApplicationLayout: React.FC = () => (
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

export default ApplicationLayout;
