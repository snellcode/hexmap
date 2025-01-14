export const LoadingDisplay = (props) => {
  const { loading } = props;
  return (
    <div className={`loading-display loading-${loading}`}>
      <div className="dot-flashing-wrapper">
        <div className="dot-flashing" />
      </div>
    </div>
  );
};
