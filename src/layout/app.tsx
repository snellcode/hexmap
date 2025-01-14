import { LayoutHeader } from "./header";
import { LayoutMain } from "./main";
import { LayoutFooter } from "./footer";

export const LayoutApp = () => {
  return (
    <div className="layout">
      <LayoutHeader />
      <LayoutMain />
      <LayoutFooter />
    </div>
  );
};
