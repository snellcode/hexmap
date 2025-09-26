import { Minimap } from "./minimap";

export const GameControls = (props) => {
  const {
    map,
    camera,
    setCamera,
    tileSize,
    setTileSize,
    viewBoxSize,
    pointyTop,
    setPointyTop,
    gridSize,
  } = props;
  const [viewBoxSizeX, viewBoxSizeY] = viewBoxSize;
  const [gridSizeX, gridSizeY] = gridSize;
  const minTileSize = 1;
  const maxTileSize = 10;
  const view = {
    // x: camera.x,
    // y: camera.y,
    width: gridSizeX,
    height: gridSizeY,
  };

  const onClickZoomIn = () => {
    setTileSize(Math.min(maxTileSize, tileSize + 1));
  };

  const onClickZoomOut = () => {
    setTileSize(Math.max(minTileSize, tileSize - 1));
  };

  const onClickToggleRotation = () => {
    setPointyTop(!pointyTop);
  };

  const onClickCenter = () => {
    const center = Math.floor(map.length / 2);
    setCamera({ x: center, y: center });
  };

  if (!map.length) {
    return <></>;
  }

  return (
    <div>
      <div className="info">
        <Minimap {...{ map, camera, setCamera, gridSize }} />
        <div>Width: {viewBoxSizeX}px</div>
        <div>Height: {viewBoxSizeY}px</div>
        <div>Cols: {view.width}</div>
        <div>Rows: {view.height}</div>
        <div>Map Size: {map.length}</div>
        <div>
          Camera: {JSON.stringify(camera)}{" "}
          <button type="button" onClick={onClickCenter}>
            center
          </button>
        </div>
        <div>Tile Size: {tileSize}</div>
      </div>
      <div className="zoom">
        <span>Zoom:</span>
        <button type="button" onClick={onClickZoomOut}>
          -
        </button>
        <button type="button" onClick={onClickZoomIn}>
          +
        </button>
      </div>
      <div className="rotation">
        <span>Rotation:</span>
        <button type="button" onClick={onClickToggleRotation}>
          toggle
        </button>
      </div>
    </div>
  );
};
