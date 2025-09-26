import _ from "lodash";
import { GameTile } from "./tile";

export const GameGrid = ({
  setCamera,
  viewBoxSize,
  viewBoxOffset,
  gridSize,
  tilesData,
}) => {
  const [viewBoxSizeX, viewBoxSizeY] = viewBoxSize;
  const [viewBoxOffsetX, viewBoxOffsetY] = viewBoxOffset;
  const [gridSizeX, gridSizeY] = gridSize;
  const view = {
    // x: camera.x,
    // y: camera.y,
    width: gridSizeX,
    height: gridSizeY,
  };

  return (
    <div className="game-grid">
      <svg
        className="svg-root"
        viewBox={`0, 0, ${viewBoxSizeX}, ${viewBoxSizeY}`}
      >
        <g
          style={{
            transform: `translate(${viewBoxOffsetX}px, ${viewBoxOffsetY}px)`,
          }}
          className="svg-frame"
        >
          {_.range(view.height).map((gridY, iY) =>
            _.range(view.width).map((gridX, iX) => (
              <GameTile
                key={`${iY}:${iX}`}
                {...{
                  setCamera,
                  tileData: _.get(tilesData, `[${gridY}][${gridX}]`),
                }}
              />
            ))
          )}
        </g>
      </svg>
    </div>
  );
};
