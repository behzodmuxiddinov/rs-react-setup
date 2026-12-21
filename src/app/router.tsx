import { createBrowserRouter, redirect, type RouteObject } from 'react-router';
import { RootLayout } from '../layouts/rootLayout';
import { CatalogPage } from '../pages/catalogPage/catalogPage';
import { DetailsPanel } from '../pages/detailsPanel/detailsPanel';
import { AboutPage } from '../pages/aboutPage/aboutPage';
import { NotFoundPage } from '../pages/notFoundPage/notFoundPage';
import { ROUTES } from './path';
import { catalogLoader } from '../pages/catalogPage/catalogLoader';
import { detailsLoader } from '../pages/detailsPanel/detailsLoader';
import { ErrorMessage } from '../components/error/errorMessage';
import { Loader } from '../components/loader';

export const routes: RouteObject[] = [
  {
    path: ROUTES.root,
    element: <RootLayout />,
    hydrateFallbackElement: <Loader />,
    children: [
      { index: true, loader: () => redirect(`${ROUTES.characters}?page=1`) },
      {
        path: ROUTES.characters,
        element: <CatalogPage />,
        loader: catalogLoader,
        errorElement: <ErrorMessage />,
        children: [
          {
            path: ROUTES.characterDetails,
            element: <DetailsPanel />,
            loader: detailsLoader,
            errorElement: <ErrorMessage />,
            shouldRevalidate: ({ currentParams, nextParams }) => currentParams.id !== nextParams.id,
          },
        ],
      },
      { path: ROUTES.about, element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
