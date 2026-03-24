import Main from "./layouts/Main.jsx";
import Second from "./layouts/Second.jsx";
import Index from "./pages/Index.jsx";
import Detail from "./pages/products/Detail.jsx";
import Trending from "./pages/Trending.jsx";
import Similler from "./pages/products/Similler.jsx";

const routes = [
  {
    path: "/",
    element: <Main />, // MainLayout is the root layout
    children: [
      {
        index: true, // This indicates that this route is the default ("/")
        element: <Index />, // This is the component that should render for "/"
      },
      {
        path: "/trending",
        element: <Trending />,
      },
      {
        path: "/products/:id",
        element: <Detail />,
      },
      {
        path: "/search",
        element: <Similler />,
      },
    ],
  },
];

export default routes;
