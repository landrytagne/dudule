import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Card from "./components/Card";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import Layout from "./components/Layout";
import ErrorPage from "./pages/ErrorPage";
import CreateCharacter from "./pages/CreateCharacter";
import LocalCharactersPage from "./pages/LocalCharactersPage";
import SpreadOp from "./pages/SpreadOp";
import ApiCharactersPage from "./pages/ApiCharactersPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,

    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/ApiCombattants",
        element: <ApiCharactersPage />,
      },
      {
        path: "/creer-un-personnage",
        element: <CreateCharacter />,
      },
      {
        path: "/combattants.locaux",
        element: <LocalCharactersPage />,
      },
      {
        path: "/spread",
        element: <SpreadOp />,
      },
      {
        path: "/*",
        element: <ErrorPage />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
