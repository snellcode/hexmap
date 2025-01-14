import { useLocation } from "react-router-dom";
import { ErrorBoundary } from "react-error-boundary";
import _ from "lodash";
import { LayoutError } from "./error";
import { LayoutRoutes } from "./routes";

export const LayoutMain = () => {
  const { pathname } = useLocation();
  const pathClass = _.trimStart(pathname, "/").replaceAll("/", "-") || "home";
  return (
    <main className={`layout-main ${pathClass}`}>
      <div className="layout-main-content">
        <ErrorBoundary FallbackComponent={LayoutError}>
          <LayoutRoutes />
        </ErrorBoundary>
      </div>
    </main>
  );
};
