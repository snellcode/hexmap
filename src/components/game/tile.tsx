import _ from "lodash";

export const GameTile = (props) => {
  const { radius, setCamera, gridX, gridY, pointyTop, tileData } = props;
  const { points, fill, mapX, mapY } = Object.assign({}, tileData);
  if (!_.hasValue(tileData)) {
    return <></>;
  }
  const onClick = () => {
    setCamera({
      x: mapX,
      y: mapY,
    });
  };
  return (
    <polygon
      fill={fill}
      points={points.map((p) => p.join(" ")).join(", ")}
      data-map={`${mapX},${mapY}`}
      onClick={onClick}
    />
  );
};

// const pLong = 1.96;
// const pShort = 1.7;

// const getPointOffsetFactorX = ({ pointyTop = false }) => {
//   return pointyTop ? pLong : pShort;
// };

// const getPointOffsetFactorY = ({ pointyTop = false }) => {
//   return pointyTop ? pShort : pLong;
// };

// const getPointOffsetX = ({ radius, gridX, gridY, pointyTop = false }) => {
//   return radius * getPointOffsetFactorX({ pointyTop }) * gridX;
// };

// const getPointOffsetY = ({ radius, gridX, gridY, pointyTop = false }) => {
//   return radius * getPointOffsetFactorY({ pointyTop }) * gridY;
// };

// const getPointX = ({ radius, angle, gridX, gridY, pointyTop = false }) => {
//   let value = radius * Math.cos(angle);
//   value += getPointOffsetX({ radius, gridX, pointyTop });
//   if (pointyTop && gridY % 2 === 0) {
//     value += radius;
//   }
//   return value;
// };

// const getPointY = ({ radius, angle, gridX, gridY, pointyTop = false }) => {
//   let value = radius * Math.sin(angle);
//   value += getPointOffsetY({ radius, gridY, pointyTop });
//   if (!pointyTop && gridX % 2 === 0) {
//     value += radius;
//   }
//   return value;
// };

// const getHexPoints = ({ radius, gridX, gridY, pointyTop = false }) => {
//   const rotation = pointyTop ? 30 : 0;
//   return [0, 1, 2, 3, 4, 5, 6].map((n) => {
//     const angle = (Math.PI / 180) * (60 * n - rotation);
//     const pointX = getPointX({ radius, angle, gridX, gridY, pointyTop });
//     const pointY = getPointY({ radius, angle, gridX, gridY, pointyTop });
//     return [pointX, pointY];
//   });
// };

// const getTileData = ({ radius, gridX, gridY, pointyTop = false }) => {
//   const points = getHexPoints({ radius, gridX, gridY, pointyTop });
//   return { points };
// };

// import { getTileData } from "src/services/tile";

// export const GameTile = (props) => {
//   const { gridX, gridY, setCamera } = props;
//   const { mapX, mapY, points, color, fill } = getTileData(props);

//   const onClick = () => {
//     console.log("onClick");
//     setCamera({
//       x: mapX,
//       y: mapY,
//     });
//   };

//   return (
//     <polygon
//       fill={fill}
//       points={points.map((p) => p.join(" ")).join(", ")}
//       data-grid={`${gridX},${gridY}`}
//       data-map={`${mapX},${mapY}`}
//       onClick={onClick}
//     />
//   );
// };
