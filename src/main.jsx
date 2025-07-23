import React from "react";
import ReactDOM from "react-dom/client";

import {
  createBrowserRouter,
  Link,
  Outlet,
  RouterProvider,
  useSearchParams
} from "react-router-dom";

import './main.css'

import Root from './routes/root.jsx'
import ErrorPage from "./routes/error.jsx";
import Info from "./routes/info.jsx";

function App() {
  const [searchParams] = useSearchParams();

  return (
    <>
      <nav>
        <Link to={{pathname: "/", search: searchParams.toString()}}>Home</Link>
        <Link to={{pathname: "/info", search: searchParams.toString()}}>Info</Link>
        <Link to={{pathname: "/miau", search: searchParams.toString()}}>404</Link>
      </nav>
      <Outlet />
      <div className="bottominfo">
        Sample footer
      </div>
    </>
  )
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Root />
      },
      {
        path: "/info",
        element: <Info />
      }
    ]
  }
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)