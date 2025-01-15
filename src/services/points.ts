// hexagon points math source: https://www.redblobgames.com/grids/hexagons/
export const getHexPoints = ({
  radius,
  gridX,
  gridY,
  tileSize,
  isEvenStart,
  pointyTop = false,
}) => {
  const pLong = 1.96;
  const pShort = 1.7;
  const rotation = pointyTop ? 30 : 0;
  return [0, 1, 2, 3, 4, 5, 6].map((n) => {
    const angle = (Math.PI / 180) * (60 * n - rotation);
    // const isEvenTileSize = tileSize % 2 === 0;

    const getPointOffsetFactorX = () => {
      return pointyTop ? pLong : pShort;
    };

    const getPointOffsetFactorY = () => {
      return pointyTop ? pShort : pLong;
    };

    // const getPointOffsetX = () => {
    //   return radius * getPointOffsetFactorX() * gridX;
    // };

    // const getPointOffsetY = () => {
    //   return radius * getPointOffsetFactorY() * gridY;
    // };

    // const getRowOffsetPointX = (rawValue) => {
    //   let value = rawValue;
    //   if (isEvenStart) {
    //     value += radius;
    //   } else {
    //     value -= radius;
    //   }
    //   // if (
    //   //   (isEvenStart && isEvenTileSize) ||
    //   //   (!isEvenStart && !isEvenTileSize)
    //   // ) {
    //   //   value -= radius;
    //   // } else {
    //   //   value += radius;
    //   // }
    //   return value;
    // };

    // const getRowOffsetPointY = (rawValue) => {
    //   let value = rawValue;
    //   if (isEvenStart) {
    //     value -= radius;
    //   } else {
    //     value += radius;
    //   }
    //   // if (
    //   //   (isEvenStart && isEvenTileSize) ||
    //   //   (!isEvenStart && !isEvenTileSize)
    //   // ) {
    //   //   value -= radius;
    //   // } else {
    //   //   value += radius;
    //   // }
    //   return value;
    // };

    // const getRowOffsetPoint_pointy = (rawValue) => {
    //   let value = rawValue;
    //   if (
    //     (isEvenStart && isEvenTileSize) ||
    //     (!isEvenStart && !isEvenTileSize)
    //   ) {
    //     value += radius;
    //   } else {
    //     value -= radius;
    //   }
    //   return value;
    // };

    const getPointX_flatTop = (rawValue) => {
      let value = rawValue;
      value = value + radius * getPointOffsetFactorX() * gridX;
      return value;
    };

    const getPointY_flatTop = (rawValue) => {
      let value = rawValue;
      if (isEvenStart) {
        value = value + radius * getPointOffsetFactorY() * gridY;
        if (gridX % 2 === 0) {
          value += radius;
        }
      } else {
        value = value + radius * getPointOffsetFactorY() * gridY;
        if (gridX % 2 === 0) {
          value -= radius;
        }
      }
      return value;
    };

    const getPointX_pointyTop = (rawValue) => {
      let value = rawValue;

      value = value + radius * getPointOffsetFactorX() * gridX;

      if (gridY % 2 === 0) {
        value += radius;
      } else {
        // value -= radius;
      }

      // if (isEvenStart) {
      //   value = value + radius * getPointOffsetFactorX() * gridX;
      //   if (gridY % 2 === 0) {
      //     value += radius;
      //   }
      // } else {
      //   value = value + radius * getPointOffsetFactorX() * gridX;
      //   if (gridY % 2 === 0) {
      //     value -= radius;
      //   }
      // }

      return value;
    };

    const getPointY_pointyTop = (rawValue) => {
      let value = rawValue;
      value = value + radius * getPointOffsetFactorY() * gridY;
      return value;
    };

    const getPointX = () => {
      const value = radius * Math.cos(angle) + radius;
      // value += getPointOffsetX();
      // if (pointyTop && gridY % 2 === 0) {
      //   value = getRowOffsetPointX(value);
      // }
      if (pointyTop) {
        return getPointX_pointyTop(value);
      } else {
        return getPointX_flatTop(value);
      }
      return value;
    };

    const getPointY = () => {
      const value = radius * Math.sin(angle) + radius;
      if (pointyTop) {
        return getPointY_pointyTop(value);
      } else {
        return getPointY_flatTop(value);
      }
      // const isEvenTileSize = tileSize % 2 === 0;
      // value += getPointOffsetY();
      // if (!pointyTop && gridX % 2 === 0) {
      //   value = getRowOffsetPointY(value);
      // }
      return value;
    };

    const pointX = getPointX();
    const pointY = getPointY();
    return [pointX, pointY];
  });
};
