import { createBrowserRouter, redirect, type RouteObject } from 'react-router';
import { RootLayout } from '../layouts/rootLayout';
import { CatalogPage } from '../pages/catalogPage/catalogPage';
import { AboutPage } from '../pages/aboutPage/aboutPage';
import { NotFoundPage } from '../pages/notFoundPage/notFoundPage';
import { ROUTES } from './path';
// import { catalogLoader } from '../pages/catalogPage/catalogLoader';
import { ErrorMessage } from '../components/error/errorMessage';
import { Loader } from '../components/loader';

export const routes: RouteObject[] = [
  {
    path: ROUTES.root,
    element: <RootLayout />,
    hydrateFallbackElement: <Loader />,
    children: [
      { index: true, loader: () => redirect(`${ROUTES.catalog}?page=1`) },
      {
        path: ROUTES.catalog,
        element: <CatalogPage />,
        // loader: catalogLoader,
        errorElement: <ErrorMessage />,
      },
      { path: ROUTES.about, element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
