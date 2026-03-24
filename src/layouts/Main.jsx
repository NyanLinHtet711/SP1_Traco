import { Header } from "./partials/Header.jsx";
import { Outlet } from "react-router";

const Main = () => {
  return (
    <>
      <Header />
      {/* will either be home.tsx or settings.tsx */}
      <Outlet />
    </>
  );
};

export default Main;
