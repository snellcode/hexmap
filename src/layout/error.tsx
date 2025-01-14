export const LayoutError = (props) => {
  const {
    error: { message, stack },
  } = props;
  return <>{stack || message}</>;
};
