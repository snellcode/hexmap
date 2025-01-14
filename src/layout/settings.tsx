import { Link } from "react-router-dom";

export const LayoutSettings = (props) => {
  const { show, setShow, className } = props;
  const onClickMenuItem = () => {
    setShow(false);
  };
  return (
    <div className={`layout-settings ${className || ""} ${show ? "show" : ""}`}>
      Version 1.0.0
    </div>
  );
};
