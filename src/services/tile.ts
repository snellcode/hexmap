import _ from "lodash";
import { getHexPoints } from "./points";

export enum Colors {
  DeepWater = "#003eb2",
  Water = "#356dc6",
  Sand = "#c2b280",
  Dirt = "#a49463",
  Grass = "#557a2d",
  Forest = "#3c6114",
  DarkForest = "#284d00",
  Mountain = "#8c8e7b",
  HighMountain = "#a0a28f",
  Snow = "#ffffff",
}

const getMapX = ({ camera, gridX, gridSizeX }) => {
  const center = Math.floor(gridSizeX / 2);
  return gridX + camera.x - center;
};

const getMapY = ({ camera, gridY, gridSizeY }) => {
  const center = Math.floor(gridSizeY / 2);
  return gridY + camera.y - center;
};

export const getTileHeightColor = (height) => {
  if (height < 0.39) {
    return "DeepWater";
  }
  if (height < 0.42) {
    return "Water";
  }
  if (height < 0.46) {
    return "Sand";
  }
  if (height < 0.47) {
    return "Dirt";
  }
  if (height < 0.54) {
    return "Grass";
  }
  if (height < 0.55) {
    return "Forest";
  }
  if (height < 0.68) {
    return "DarkForest";
  }

  // mountains and above
  if (height >= 0.79) {
    return "Snow";
  }
  if (height >= 0.74) {
    return "HighMountain";
  }
  if (height >= 0.68) {
    return "Mountain";
  }
};

// basic alternating colors and center point as a base fill
// const getHexFillBasic = ({
//   gridX,
//   gridY,
//   gridSize,
//   pointyTop = false,
// }) => {
//   const [gridSizeX, gridSizeY] = gridSize;
//   let fill = "lightgrey";
//   // alternating pattern
//   if (pointyTop) {
//     if (
//       (gridY % 2 === 0 && gridX % 2 === 0) ||
//       (gridY % 2 !== 0 && gridX % 2 === 0)
//     ) {
//       fill = "lightblue";
//     }
//     if (
//       (gridY % 2 !== 0 && gridX % 2 !== 0) ||
//       (gridY % 2 === 0 && gridX % 2 !== 0)
//     ) {
//       fill = "pink";
//     }
//   } else {
//     if (gridY % 2 === 0) {
//       fill = "lightblue";
//     } else {
//       fill = "pink";
//     }
//   }

//   // highlight the center element
//   if (
//     gridX === Math.floor(gridSizeX / 2) &&
//     gridY === Math.floor(gridSizeY / 2)
//   ) {
//     fill = "lightgreen";
//   }

//   return fill;
// };

const getMapHeight = ({ camera, map, gridX, gridY, gridSize }) => {
  const [gridSizeX, gridSizeY] = gridSize;
  const view = {
    // x: camera.x,
    // y: camera.y,
    width: gridSizeX,
    height: gridSizeY,
  };
 // console.debug("view", view);
  const mapX = getMapX({ camera, gridX, gridSizeX });
  const mapY = getMapY({ camera, gridY, gridSizeY });
  return _.get(map, `[${mapY}][${mapX}]`);
};

const getHexFillMap = ({ gridSize, gridX, gridY, map, camera }) => {
  const [gridSizeX, gridSizeY] = gridSize;
  const view = {
    // x: camera.x,
    // y: camera.y,
    width: gridSizeX,
    height: gridSizeY,
  };
  //console.debug("view", view);
  // const height = map[]
  // const height = _.get(map, `[${mapY}][${mapX}]`);
  const height = getMapHeight({ camera, map, gridX, gridY, gridSize });
  const color = getTileHeightColor(height);
  let fill;
  if (Colors[color]) {
    fill = Colors[color];
  } else {
    fill = "#333";
  }
  // highlight the center element
  if (
    gridX === Math.floor(gridSizeX / 2) &&
    gridY === Math.floor(gridSizeY / 2)
  ) {
    fill = "lightgreen";
  }
  return fill;
};

export const getTileData = ({
  gridSize,
  map,
  camera,
  radius,
  gridX,
  gridY,
  isEvenStart,
  pointyTop = false,
}) => {
  const [gridSizeX, gridSizeY] = gridSize;
  const view = {
    // x: camera.x,
    // y: camera.y,
    width: gridSizeX,
    height: gridSizeY,
  };
  //console.debug("view", view);
  const mapX = getMapX({ camera, gridX, gridSizeX });
  const mapY = getMapY({ camera, gridY, gridSizeY });
  const points = getHexPoints({
    radius,
    gridX,
    gridY,
    camera,
    isEvenStart,
    pointyTop,
  });

  const fill = getHexFillMap({ gridX, gridY, gridSize, map, camera });
  return { points, mapX, mapY, fill };
};

export const getTileMapCoords = ({ camera, gridSize, gridX, gridY }) => {
  const [gridSizeX, gridSizeY] = gridSize;
  const view = {
    // x: camera.x,
    // y: camera.y,
    width: gridSizeX,
    height: gridSizeY,
  };
  //console.debug("view", view);
  const mapX = getMapX({ camera, gridX, gridSizeX });
  const mapY = getMapY({ camera, gridY, gridSizeY });
  return [mapX, mapY];
};
