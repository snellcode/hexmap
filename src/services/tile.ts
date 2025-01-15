import _ from "lodash";
import { getHexPoints } from "./points";

enum Colors {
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

const getMapX = ({ camera, map, gridX, gridSizeX }) => {
  const center = Math.floor(gridSizeX / 2);
  return gridX + camera.x - center;
};

const getMapY = ({ camera, map, gridY, gridSizeY }) => {
  const center = Math.floor(gridSizeY / 2);
  return gridY + camera.y - center;
};

const getTileHeightColor = ({ height }) => {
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
const getHexFillBasic = ({
  gridX,
  gridY,
  gridSize,
  map,
  pointyTop = false,
}) => {
  const [gridSizeX, gridSizeY] = gridSize;
  let fill = "lightgrey";
  // alternating pattern
  if (pointyTop) {
    if (
      (gridY % 2 === 0 && gridX % 2 === 0) ||
      (gridY % 2 !== 0 && gridX % 2 === 0)
    ) {
      fill = "lightblue";
    }
    if (
      (gridY % 2 !== 0 && gridX % 2 !== 0) ||
      (gridY % 2 === 0 && gridX % 2 !== 0)
    ) {
      fill = "pink";
    }
  } else {
    if (gridY % 2 === 0) {
      fill = "lightblue";
    } else {
      fill = "pink";
    }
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

const getMapHeight = ({ camera, map, gridX, gridY, gridSize }) => {
  const [gridSizeX, gridSizeY] = gridSize;
  const mapX = getMapX({ camera, map, gridX, gridSizeX });
  const mapY = getMapY({ camera, map, gridY, gridSizeY });
  return _.get(map, `[${mapY}][${mapX}]`);
};

const getHexFillMap = ({ gridSize, gridX, gridY, map, camera }) => {
  const [gridSizeX, gridSizeY] = gridSize;
  // const height = map[]
  // const height = _.get(map, `[${mapY}][${mapX}]`);
  const height = getMapHeight({ camera, map, gridX, gridY, gridSize });
  const color = getTileHeightColor({ height });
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
  tileSize,
  isEvenStart,
  pointyTop = false,
}) => {
  const [gridSizeX, gridSizeY] = gridSize;
  const mapX = getMapX({ camera, map, gridX, gridSizeX });
  const mapY = getMapY({ camera, map, gridY, gridSizeY });
  const points = getHexPoints({
    radius,
    gridX,
    gridY,
    tileSize,
    isEvenStart,
    pointyTop,
  });
  const fill = getHexFillMap({ gridX, gridY, gridSize, map, camera });
  //console.log("points", points);
  return { points, mapX, mapY, fill };
};

export const getTileMapCoords = ({ camera, map, gridSize, gridX, gridY }) => {
  const [gridSizeX, gridSizeY] = gridSize;
  const mapX = getMapX({ camera, map, gridX, gridSizeX });
  const mapY = getMapY({ camera, map, gridY, gridSizeY });
  return [mapX, mapY];
};

// import _ from "lodash";
// import { getHexPoints } from "./points";

// enum Colors {
//   DeepWater = "#003eb2",
//   Water = "#356dc6",
//   Sand = "#c2b280",
//   Dirt = "#a49463",
//   Grass = "#557a2d",
//   Forest = "#3c6114",
//   DarkForest = "#284d00",
//   Mountain = "#8c8e7b",
//   HighMountain = "#a0a28f",
//   Snow = "#ffffff",
// }

// const getMapX = ({ camera, map, x, cols }) => {
//   // console.log("camera", { camera, map, x })
//   // let value = x;
//   const center = Math.floor(cols / 2);
//   //     value =  center - x;
//   // // value = value + 500;
//   // return value;
//   return x + camera.x - center;
// };

// const getMapY = ({ camera, map, y, rows }) => {
//   const value = y;
//   const center = Math.floor(rows / 2);
//   return y + camera.y - center;
//   //center - y;
//   // value = value + camera.y - center;
//   // return value;
// };

// const getTileHeightColor = ({ height }) => {
//   if (height < 0.39) {
//     return "DeepWater";
//   }
//   if (height < 0.42) {
//     return "Water";
//   }
//   if (height < 0.46) {
//     return "Sand";
//   }
//   if (height < 0.47) {
//     return "Dirt";
//   }
//   if (height < 0.54) {
//     return "Grass";
//   }
//   if (height < 0.55) {
//     return "Forest";
//   }
//   if (height < 0.68) {
//     return "DarkForest";
//   }

//   // mountains and above
//   if (height >= 0.79) {
//     return "Snow";
//   }
//   if (height >= 0.74) {
//     return "HighMountain";
//   }
//   if (height >= 0.68) {
//     return "Mountain";
//   }
// };

// // basic alternating colors and center point as a base fill
// const getHexFillBasic = ({ x, y, gridSize, map, pointyTop = false }) => {
//   const [cols, rows] = gridSize;
//   let fill = "lightgrey";
//   // alternating pattern
//   if (pointyTop) {
//     if ((y % 2 === 0 && x % 2 === 0) || (y % 2 !== 0 && x % 2 === 0)) {
//       fill = "lightblue";
//     }
//     if ((y % 2 !== 0 && x % 2 !== 0) || (y % 2 === 0 && x % 2 !== 0)) {
//       fill = "pink";
//     }
//   } else {
//     if (y % 2 === 0) {
//       fill = "lightblue";
//     } else {
//       fill = "pink";
//     }
//   }

//   // highlight the center element
//   if (x === Math.floor(cols / 2) && y === Math.floor(rows / 2)) {
//     fill = "lightgreen";
//   }

//   return fill;
// };

// const getHexFillMap = ({ color, x, y, gridSize, map, pointyTop = false }) => {
//   const [cols, rows] = gridSize;
//   let fill;
//   if (Colors[color]) {
//     fill = Colors[color];
//   } else {
//     fill = "#333";
//   }
//   // highlight the center element
//   if (x === Math.floor(cols / 2) && y === Math.floor(rows / 2)) {
//     fill = "lightgreen";
//   }
//   return fill;
// };

// const getHexFill = ({ color, x, y, gridSize, map, pointyTop = false }) => {
//   const [cols, rows] = gridSize;
//   let fill = getHexFillBasic({ x, y, gridSize, map, pointyTop });
//   fill = getHexFillMap({ color, x, y, gridSize, map, pointyTop });
//   return fill;
// };

// export const getTileData = ({ radius, gridX, gridY, pointyTop = false }) => {
//   const points = getHexPoints({ radius, gridX, gridY, pointyTop });
//   console.log("points", points);
//   return { points };
// };

// // export const getTileData = ({
// //   gridX: x,
// //   gridY: y,
// //   gridSize,
// //   tileSize,
// //   tileSizeFactor,
// //   camera,
// //   map,
// //   pointyTop = false,
// // }) => {
// //   const radius = tileSize * tileSizeFactor;
// //   const [cols, rows] = gridSize;
// //   const mapX = getMapX({ camera, map, x, cols });
// //   const mapY = getMapY({ camera, map, y, rows });
// //   const height = _.get(map, `[${mapY}][${mapX}]`);
// //   const color = getTileHeightColor({ height });
// //   const points = getHexPoints({ radius, x, y, pointyTop });
// //   const fill = getHexFill({ color, x, y, gridSize, map, pointyTop });
// //   return { mapX, mapY, points, color, fill };
// // };
