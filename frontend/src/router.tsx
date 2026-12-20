import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import ApplicationLayout from './ApplicationLayout';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: <ApplicationLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'gallery', element: <GalleryPage /> },
      { path: 'services', element: <ServicesPage /> },
    ],
  },
];

const router = createBrowserRouter(appRoutes);

export default router;
