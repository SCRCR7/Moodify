import { createBrowserRouter, Navigate } from "react-router";
import Home from "../pages/Home";
import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";
import ProtectedRoute from "../features/auth/component/ProtectedRoute";
import CreateSong from "../features/song/pages/CreateSong";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/home" replace />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/home",
    element: (
      <ProtectedRoute>
        <Home />
      </ProtectedRoute>
    ),
  },
  {
    path: "/create-song",
    element: (
      <ProtectedRoute>
        <CreateSong />
      </ProtectedRoute>
    ),
  },
]);
