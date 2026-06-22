import { createBrowserRouter } from "react-router";
import Home from "./container/Homepage";
import CVPage from "./container/CV";
import Todo from "./container/Todo";
import Movies from "./container/Movies";
import Login from "./container/Login";
import MovieDetail from "./container/MovieDetail"; // 1. Import halaman detail film

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/cv-page",
    element: <CVPage />,
  },
  {
    path: "/todo",
    element: <Todo />,
  },
  {
    path: "/movie-page",
    element: <Movies />,
  },
  // 2. Tambahkan rute dinamis ini untuk menangkap ID film
  {
    path: "/movies-page/:id",
    element: <MovieDetail />,
  },
  {
    path: "/login",
    element: <Login />,
  },
]);