import { getTileData } from "src/services/tile";

export const GameTile = (props) => {
  const { gridX, gridY, setCamera } = props;
  const { mapX, mapY, points, color, fill } = getTileData(props);

  const onClick = () => {
    console.log("onClick");
    setCamera({
      x: mapX,
      y: mapY,
    });
  };

  return (
    <polygon
      fill={fill}
      points={points.map((p) => p.join(" ")).join(", ")}
      data-grid={`${gridX},${gridY}`}
      data-map={`${mapX},${mapY}`}
      onClick={onClick}
    />
  );
};
