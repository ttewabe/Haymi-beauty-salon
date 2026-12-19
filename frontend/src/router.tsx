import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import App from './App';
import Gallery from './pages/Gallery';
import Home from './pages/Home';

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'gallery', element: <Gallery /> },
    ],
  },
];

const router = createBrowserRouter(appRoutes);

export default router;
