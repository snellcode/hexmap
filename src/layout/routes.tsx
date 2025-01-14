import { Route, Routes } from "react-router-dom";
import loadable from "@loadable/component";

const RouteError = loadable(() => import("src/routes/error"));
const RouteHome = loadable(() => import("src/routes/home"));
const RouteAbout = loadable(() => import("src/routes/about"));

export const LayoutRoutes = () => {
  return (
    <Routes>
      <Route path="*" element={<RouteError />} />
      <Route path="/" element={<RouteHome />} />
      <Route path="/about" element={<RouteAbout />} />
    </Routes>
  );
};
