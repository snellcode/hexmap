import _ from "lodash";

export const GameTile = ({ setCamera, tileData }) => {
  const { points, fill, mapX, mapY } = Object.assign({}, tileData);
  if (!_.hasValue(tileData)) {
    return <></>;
  }
  const onClick = () => {
    setCamera({
      x: mapX,
      y: mapY,
    });
  };
  return (
    <polygon
      fill={fill}
      points={points.map((p) => p.join(" ")).join(", ")}
      data-map={`${mapX},${mapY}`}
      onClick={onClick}
    />
  );
};
