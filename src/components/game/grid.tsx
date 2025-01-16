import { useEffect } from "react";
import _ from "lodash";
import { GameTile } from "./tile";

export const GameGrid = (props) => {
  const {
    map,
    setCamera,
    viewBoxSize,
    viewBoxOffset,
    gridSize,
    tileSize,
    radius,
    tilesData,
    pointyTop = false,
  } = props;
  const [viewBoxSizeX, viewBoxSizeY] = viewBoxSize;
  const [viewBoxOffsetX, viewBoxOffsetY] = viewBoxOffset;
  const [gridSizeX, gridSizeY] = gridSize;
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
          {_.range(gridSizeY).map((gridY, iY) =>
            _.range(gridSizeX).map((gridX, iX) => (
              <GameTile
                key={`${iY}:${iX}`}
                {...{
                  radius,
                  gridX,
                  gridY,
                  setCamera,
                  pointyTop,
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
