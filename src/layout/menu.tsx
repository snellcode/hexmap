import { Link } from "react-router-dom";

export const LayoutMenu = (props) => {
  const { show, setShow, className } = props;
  const onClickMenuItem = () => {
    setShow(false);
  };
  return (
    <nav className={`layout-menu ${className || ""} ${show ? "show" : ""}`}>
      <Link to="/" onClick={onClickMenuItem}>
        Home
      </Link>

      <Link to="/about" onClick={onClickMenuItem}>
        About
      </Link>
    </nav>
  );
};
