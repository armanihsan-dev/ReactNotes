import { createBrowserRouter, RouterProvider } from 'react-router';
import App from './App.jsx';
import Error from './../components/Error.jsx';
import { createRoot } from 'react-dom/client';
import { lazy, Suspense } from 'react';
const About = lazy(() => import('./../components/About'));
const Contact = lazy(() => import('./../components/Contact'));
const Home = lazy(() =>
  wait(0).then(() =>
    import('./../components/Home').then((module) => {
      return { default: module.Home };
    })
  )
);

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <Error />,
    children: [
      {
        path: '/',
        element: (
          <Suspense fallback={<h1>Loading plz wait</h1>}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: '/About',
        element: <About />,
      },
      {
        path: '/Contact',
        element: (
          <Suspense fallback={<h1>Loading plz wait</h1>}>
            <Contact />
          </Suspense>
        ),
      },
    ],
  },
]);

const wait = (time) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, time);
  });
};
createRoot(document.getElementById('root')).render(
  <RouterProvider router={router}></RouterProvider>
);
