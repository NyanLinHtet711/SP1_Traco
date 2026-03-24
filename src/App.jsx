import { createBrowserRouter, RouterProvider } from "react-router";
import routes from "./routes.jsx"; // Import the route configuration
import { setGlobalAxiosConfig } from "./hooks/useFetch.tsx";

const App = () => {
  setGlobalAxiosConfig({
    baseUrl: "https://real-time-amazon-data.p.rapidapi.com",
    defaultOptions: {
      headers: {
        "x-rapidapi-key": "e9b1df6bb6msh9b2eedb8ea2617ap17a262jsn62b5ffdec8cd", // changes
        "x-rapidapi-host": "real-time-amazon-data.p.rapidapi.com",
      },
    },
  });

  const router = createBrowserRouter(routes);
  return <RouterProvider router={router} />;
};

export default App;
