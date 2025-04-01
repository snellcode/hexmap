import _ from "lodash";
import { useEffect, useRef } from "react";
import { getTileHeightColor, Colors } from "src/services/tile";

export const Minimap = ({ map }) => {
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const canvasSize = 280;
  const step = 2;

  useEffect(() => {
    if (!canvas.current) {
      return;
    }
    const ctx = canvas.current.getContext("2d");
    const downsampled = _.downsample(map, step);
    const cropped = _.extractCenter(downsampled, canvasSize);
    const width = cropped[0].length - 1;
    const height = cropped.length;
    canvas.current.width = width;
    canvas.current.height = height;
    const imageData = ctx.createImageData(width, height);
    const data = imageData.data;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const index = (y * width + x) * 4;
        const value = _.get(cropped, `[${y}][${x}]`);
        const hex = Colors[getTileHeightColor(value)];
        const color = _.hexToRgb(hex);
        data[index] = _.get(color, 0); // R
        data[index + 1] = _.get(color, 1); // G
        data[index + 2] = _.get(color, 2); // B
        data[index + 3] = 255; // A (opaque)
      }
    }
    ctx.putImageData(imageData, 0, 0);
  }, [canvas]);

  return <canvas width={canvasSize} height={canvasSize} ref={canvas}></canvas>;
};
