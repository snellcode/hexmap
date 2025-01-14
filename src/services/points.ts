const pLong = 1.96;
const pShort = 1.7;

const getPointOffsetFactorX = ({ pointyTop = false }) => {
  return pointyTop ? pLong : pShort;
};

const getPointOffsetFactorY = ({ pointyTop = false }) => {
  return pointyTop ? pShort : pLong;
};

const getPointOffsetX = ({ radius, x, pointyTop = false }) => {
  return radius * getPointOffsetFactorX({ pointyTop }) * x;
};

const getPointOffsetY = ({ radius, y, pointyTop = false }) => {
  return radius * getPointOffsetFactorY({ pointyTop }) * y;
};

const getPointX = ({ radius, angle, x, y, pointyTop = false }) => {
  let value = radius * Math.cos(angle) + radius;
  value += getPointOffsetX({ radius, x, pointyTop });
  if (pointyTop && y % 2 === 0) {
    value += radius;
  }
  return value;
};

const getPointY = ({ radius, angle, x, y, pointyTop = false }) => {
  let value = radius * Math.sin(angle) + radius;
  value += getPointOffsetY({ radius, y, pointyTop });
  if (!pointyTop && x % 2 === 0) {
    value += radius;
  }
  return value;
};

// hexagon points math source: https://www.redblobgames.com/grids/hexagons/
export const getHexPoints = ({ radius, x, y, pointyTop = false }) => {
  const rotation = pointyTop ? 30 : 0;
  return [0, 1, 2, 3, 4, 5, 6].map((n) => {
    const angle = (Math.PI / 180) * (60 * n - rotation);
    const pointX = getPointX({ radius, angle, x, y, pointyTop });
    const pointY = getPointY({ radius, angle, x, y, pointyTop });
    return [pointX, pointY];
  });
};
