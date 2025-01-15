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
            )),
          )}
        </g>
      </svg>
    </div>
  );
};

// import { useState, useEffect } from "react";
// import { useDebounce } from "@uidotdev/usehooks";
// import _ from "lodash";
// import { parse as parseCsv } from "papaparse";
// import { LoadingDisplay } from "src/components/display/loading";
// import { getTileData } from "src/services/tile";
// import { GameTile } from "./tile";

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

// export const Game = () => {
//   const [pointyTop, setPointyTop] = useState(false);
//   const [map, setMap] = useState([[]]);
//   const [camera, setCamera] = useState({ x: 0, y: 0 });
//   const [size, setSize] = useState([0, 0]);
//   const [tileSize, setTileSize] = useState(10);
//   const [gridSize, setGridSize] = useState([0, 0]);
//   const [offset, setOffset] = useState([0, 0]);
//   const [cols, rows] = gridSize;
//   const [offsetX, offsetY] = offset;
//   const [sizeX, sizeY] = size;
//   const minTileSize = 1;
//   const maxTileSize = 10;
//   const debouncedGridSize = useDebounce(gridSize, 300);
//   const debouncedSize = useDebounce(size, 200);
//   const [displayCols, displayRows] = debouncedGridSize;
//   const [displaySizeX, displaySizeY] = debouncedSize;

//   // a fixed 800 x 600 centered grid for testing offsets
//   const isFixed = false;

//   // todo: need to determine the math that makes these
//   // ratios and factors work dynamically for any given tileSizeFactor

//   const tileSizeFactor = 5 as any;
//   let fitFactorWide = 1.8;
//   let fitFactorNarrow = 1.5;

//   if (tileSizeFactor === 2) {
//     fitFactorWide = 0.35;
//     fitFactorNarrow = 0.3;
//   }

//   if (tileSizeFactor === 3) {
//     fitFactorWide = 0.54;
//     fitFactorNarrow = 0.46;
//   }

//   if (tileSizeFactor === 5) {
//     fitFactorWide = 0.9;
//     fitFactorNarrow = 0.78;
//   }

//   const fitFactorX = pointyTop ? fitFactorWide : fitFactorNarrow;
//   const fitFactorY = pointyTop ? fitFactorNarrow : fitFactorWide;

//   const hasMap = () => {
//     return _.get(map, "length");
//   };

//   const isLoading = () => {
//     return !hasMap();
//   };

//   const getGridSizeX = () => {
//     let value = sizeX / (tileSize * 10);
//     value = value / fitFactorX;
//     return Math.ceil(value);
//   };

//   const getGridSizeY = () => {
//     let value = sizeY / (tileSize * 10);
//     value = value / fitFactorY;
//     return Math.ceil(value);
//   };

//   const getOffsetX = () => {
//     const value = tileSize * 10;
//     return value * -1;
//   };

//   const getOffsetY = () => {
//     const value = tileSize * 10;
//     return value * -1;
//   };

//   const onClickZoomIn = () => {
//     setTileSize(Math.min(maxTileSize, tileSize + 1));
//   };

//   const onClickZoomOut = () => {
//     setTileSize(Math.max(minTileSize, tileSize - 1));
//   };

//   const onClickToggleRotation = () => {
//     setPointyTop(!pointyTop);
//   };

//   // init the map data and set camera to center
//   useEffect(() => {
//     (async () => {
//       const rawData = await (await fetch("/game.csv")).text();
//       const _map = []
//         .concat(_.get(parseCsv(rawData), "data", []))
//         .map((row) => row.map(parseFloat));
//       await _.timeout();
//       setMap(_map);
//       if (_map.length) {
//         const _center = Math.floor(_map.length / 2);
//         setCamera({ x: _center, y: _center });
//       }
//     })();
//   }, []);

//   // re size the grid if the screen size changes
//   useEffect(() => {
//     // (async () => {
//     // await _.timeout(100);
//     if (hasMap()) {
//       const el = document.querySelectorAll(".svg-grid")[0];
//       setSize([el.clientWidth, el.clientHeight]);
//       const ro = new ResizeObserver(
//         _.debounce((entries) => {
//           for (const entry of entries) {
//             const cr = entry.contentRect;
//             setSize([cr.width, cr.height]);
//           }
//         }, 100),
//       );
//       ro.observe(el);
//       return () => {
//         ro.unobserve(el);
//       };
//     }
//   }, [map]);

//   // on change screen size, or tilesize, reset grid size
//   useEffect(() => {
//     setGridSize([getGridSizeX(), getGridSizeY()]);
//   }, [size, tileSize, pointyTop]);

//   // on change tilesize, pointyTop, reset offsets
//   useEffect(() => {
//     setOffset([getOffsetX(), getOffsetY()]);
//   }, [tileSize, pointyTop]);

//   // minimap
//   useEffect(() => {
//     if (!hasMap()) {
//       return;
//     }
//     const step = 5;
//     const rows = [];
//     const canvas = document.getElementById("minimap");
//     const ctx = canvas.getContext("2d");
//     console.log("canvas", canvas);
//     // const tileColors = getTileColors();

//     // create a smaller map by stepping over tiles
//     for (let y = 0; y < map.length; y = y + step) {
//       let row = [];
//       for (let x = 0; x < map[y].length; x = x + step) {
//         const height = map[y][x];
//         row.push(height);
//       }
//       rows.push(row);
//     }

//     // render the smaller map for each pixel
//     for (let y = 0; y < rows.length; y = y + 1) {
//       for (let x = 0; x < rows[y].length; x = x + 1) {
//         const height = rows[x][y];
//         // console.log("hhh", height);
//         const colorName = getTileHeightColor({ height });
//         const hexColor = Colors[colorName];
//         ctx.fillStyle = hexColor;
//         ctx.fillRect(y, x, 1, 1);
//       }
//     }
//   }, [map]);

//   if (isLoading()) {
//     return (
//       <div className="game">
//         <LoadingDisplay loading={true} />
//       </div>
//     );
//   }

//   return (
//     <div className={`game ${isFixed ? "fixed" : ""}`}>
//       <main>

//       </main>

//       <aside>
//         <div className="info">
//           <div>Width: {sizeX}px</div>
//           <div>Height: {sizeY}px</div>
//           <div>Cols: {cols}</div>
//           <div>Rows: {rows}</div>
//           <div>Map Size: {map.length}</div>
//           <div>Camera: {JSON.stringify(camera)}</div>
//           <div>Tile Size: {tileSize}</div>
//         </div>
//         <div className="zoom">
//           <span>Zoom:</span>
//           <button type="button" onClick={onClickZoomOut}>
//             -
//           </button>
//           <button type="button" onClick={onClickZoomIn}>
//             +
//           </button>
//         </div>
//         <div className="rotation">
//           <span>Rotation:</span>
//           <button type="button" onClick={onClickToggleRotation}>
//             toggle
//           </button>
//         </div>

//         <canvas id="minimap" width="280" height="280"></canvas>
//       </aside>
//     </div>
//   );
// };
