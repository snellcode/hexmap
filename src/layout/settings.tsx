export const LayoutSettings = (props) => {
  const { show, className } = props;
  return (
    <div className={`layout-settings ${className || ""} ${show ? "show" : ""}`}>
      Version 1.0.0
    </div>
  );
};
