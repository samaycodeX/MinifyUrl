import React from "react";
import Home from "./components/pages/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Signup from "./components/auth/Signup";
import Login from "./components/auth/Login";
import useGetMe from "./hooks/getMe";
import ShortUrl from "./components/pages/ShortUrl";
import Profile from "./components/pages/Profile";
import ProtectedRoute from "./components/pages/ProtectedRoute";
import QrPage from "./components/pages/QrPage";

const appRoutes = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/createUrl",
    element: <ShortUrl />,
  },
  {
    path : "/createQR",
    element : <QrPage />
  },
  {
    path: "/profile",
    element: <ProtectedRoute> <Profile /> </ProtectedRoute>,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
]);

const App = () => {
  useGetMe();
  return (
    <section className="relative overflow-hidden bg-[#0f172a] text-white">
      {/* background pattern */}
      
      <div>
        <RouterProvider router={appRoutes} />
      </div>
    </section>

  );
};

export default App;
