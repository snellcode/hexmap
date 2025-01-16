import _ from "lodash";

// hexagon points math source: https://www.redblobgames.com/grids/hexagons/
export const getHexPoints = ({
  radius,
  gridX,
  gridY,
  tileSize,
  camera,
  isEvenStart,
  pointyTop = false,
}) => {
  const pLong = 1.96;
  const pShort = 1.7;
  const rotation = pointyTop ? 30 : 0;
  return [0, 1, 2, 3, 4, 5, 6].map((n) => {
    const angle = (Math.PI / 180) * (60 * n - rotation);

    const getPointOffsetFactorX = () => {
      return pointyTop ? pLong : pShort;
    };

    const getPointOffsetFactorY = () => {
      return pointyTop ? pShort : pLong;
    };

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
        if (_.isOdd(camera.y)) {
          value += radius;
        } else {
          value -= radius;
        }
      }
      return value;
    };

    const getPointY_pointyTop = (rawValue) => {
      let value = rawValue;
      value = value + radius * getPointOffsetFactorY() * gridY;
      return value;
    };

    const getPointX = () => {
      const value = radius * Math.cos(angle) + radius;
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
      return value;
    };

    const pointX = getPointX();
    const pointY = getPointY();
    return [pointX, pointY];
  });
};
