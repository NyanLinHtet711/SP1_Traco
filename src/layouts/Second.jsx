import { Header } from "./partials/Header.jsx";
import { Outlet } from "react-router";

const Main = () => {
  return (
    <div className="bg-slate-100">
      {/* will either be home.tsx or settings.tsx */}
      <Outlet />
      <Header />
    </div>
  );
};

export default Main;
