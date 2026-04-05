import MainLayout from "../../Layout/MainLayout";
import HomePages from "../../Pages/HomePages/HomePages";
import Book from "../../Pages/Book/Book";
import { createBrowserRouter } from "react-router";
import ErrorPage from "../ErrorPage/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePages />,
      },
      {
        path: "book",
        element: <Book />,
      },
    ],
    errorElement: <ErrorPage/>
  },
]);
