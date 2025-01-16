import _ from "lodash";

export const GameTile = (props) => {
  const { radius, setCamera, gridX, gridY, pointyTop, tileData } = props;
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
