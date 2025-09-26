import _ from "lodash";
import { useEffect, useRef } from "react";
import { getTileHeightColor, Colors } from "src/services/tile";

const minimapEffect = ({
  map,
  camera,
  gridSize,
  canvas,
  canvasSize,
  step,
}) => () => {
  if (!canvas.current) {
    return;
  }
  const [gridSizeX, gridSizeY] = gridSize;
  const ctx = canvas.current.getContext("2d");
  const downsampled = _.downsample(map, step);
  const cropped = _.extractCenter(downsampled, canvasSize);
  const width = cropped[0].length - 1;
  const height = cropped.length;
  canvas.current.width = width;
  canvas.current.height = height;
  const imageData = ctx.createImageData(width, height);

  // draw the minimap
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4;
      const value = _.get(cropped, `[${y}][${x}]`);
      const hex = Colors[getTileHeightColor(value)];
      const [r, g, b] = _.hexToRgb(hex);
      imageData.data.set([r, g, b, 255], index);
    }
  }

  const view = {
    x: camera.x,
    y: camera.y,
    width: gridSizeX,
    height: gridSizeY,
  };

  ctx.putImageData(imageData, 0, 0);

  // draw the viewport box

  // draw viewport box
  const scaleX = width / map[0].length;
  const scaleY = height / map.length;
  ctx.strokeStyle = "red";
  ctx.lineWidth = 2;
  ctx.strokeRect(
    view.x * scaleX,
    view.y * scaleY,
    view.width * scaleX,
    view.height * scaleY
  );
};

export const Minimap = ({ map, camera, setCamera, gridSize }) => {
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const canvasSize = 280;
  const step = 2;
  const [gridSizeX, gridSizeY] = gridSize;
  const view = {
    // x: camera.x,
    // y: camera.y,
    width: gridSizeX,
    height: gridSizeY,
  };

  useEffect(
    minimapEffect({ map, camera, gridSize, canvas, canvasSize, step }),
    [canvas, camera, gridSize]
  );

  const onClickCanvas = (event) => {
    if (!canvas.current) return;

    const rect = canvas.current.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;

    // Convert to map coordinates
    const scaleX = map[0].length / canvas.current.width;
    const scaleY = map.length / canvas.current.height;
    const mapX = Math.floor(clickX * scaleX);
    const mapY = Math.floor(clickY * scaleY);

    // Update the camera/viewport center
    setCamera({
      x: mapX - Math.floor(view.width / 2),
      y: mapY - Math.floor(view.height / 2),
    });
  };

  return (
    <canvas
      onClick={onClickCanvas}
      width={canvasSize}
      height={canvasSize}
      ref={canvas}
    ></canvas>
  );
};
