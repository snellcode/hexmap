import { useState, useEffect } from "react";
import _ from "lodash";
import { parse as parseCsv } from "papaparse";
import { getTileData, getTileMapCoords } from "src/services/tile";
import { GameGrid } from "./grid";
import { GameControls } from "./controls";

// pointy top:
// normal
// “even-r” horizontal layout
// shoves even rows right
// flipped
// “odd-r” horizontal layout
// shoves odd rows right

// flat top:

// normal
// “even-q” vertical layout
// shoves even columns down

// flipped
// “odd-q” vertical layout
// shoves odd columns down

// we use “even-q” vertical layout for traveller
// shove even rows down

// alt, we use “even-r” horizontal layout for traveller
// shoves even rows right
//
export const Game = () => {
  // isFixed: a fixed 800 x 600 centered grid for testing offsets
  const isFixed = false;
  const mapFile = "/game-test-island.csv";
  const [tileSize, setTileSize] = useState(1);
  const [pointyTop, setPointyTop] = useState(false);
  const [map, setMap] = useState([]);
  const [camera, setCamera] = useState({ x: 0, y: 0 });
  const [viewBoxSize, setViewBoxSize] = useState([0, 0]);
  const [viewBoxOffset, setViewBoxOffset] = useState([0, 0]);
  const [gridSize, setGridSize] = useState([0, 0]);
  const [viewBoxSizeX, viewBoxSizeY] = viewBoxSize;
  const [gridSizeX, gridSizeY] = gridSize;
  const tileSizeFactor = 5 as any;
  const fitFactorWide = 1.9;
  const fitFactorNarrow = 1.7;
  const fitFactorX = pointyTop ? fitFactorWide : fitFactorNarrow;
  const fitFactorY = pointyTop ? fitFactorNarrow : fitFactorWide;
  const [tilesData, setTilesData] = useState({});
  const radius = tileSize * 10;

  const getGridSizeX = () => {
    return Math.ceil(viewBoxSizeX / (tileSize * 10) / fitFactorX);
  };

  const getGridSizeY = () => {
    return Math.ceil(viewBoxSizeY / (tileSize * 10) / fitFactorY);
  };

  const getViewBoxOffsetX = () => {
    return radius * -1;
  };

  const getViewBoxOffsetY = () => {
    return radius * -1;
  };

  const onClickCameraCenter = () => {
    const center = Math.floor(map.length / 2);
    setCamera({ x: center, y: center });
  };

  // init the map data and set camera to center
  useEffect(() => {
    (async () => {
      const rawData = String(await (await fetch(mapFile)).text());
      if (rawData.startsWith("<!doctype")) {
        throw new Error("bad map data");
      }
      let _map = []
        .concat(_.get(parseCsv(rawData), "data", []))
        .flatMap((row) => {
          if (!row.filter(Boolean).length) {
            return [];
          }
          return [row.map(parseFloat)];
        });
      await _.timeout();

      // map must be odd number of rows / cols
      // add null tiles to the edge to pad it
      if (_map.length % 2 === 0) {
        _map.push(Array.from({ length: _map.length }).map(() => 0));
        _map = _map.map((item) => {
          item.push(0);
          return item;
        });
        // _map.push(Array.from({ length: _map.length + 1 }).map(() => 0));
      }
      setMap(_map);
      if (_map.length) {
        const _center = Math.floor(_map.length / 2);
        setCamera({ x: _center, y: _center });
      }
    })();
  }, []);

  // re size the grid if the screen size changes
  useEffect(() => {
    // (async () => {
    // await _.timeout(100);
    if (_.get(map, "length")) {
      const el = document.querySelectorAll(".game-grid")[0];
      setViewBoxSize([el.clientWidth, el.clientHeight]);
      const ro = new ResizeObserver(
        _.debounce((entries) => {
          for (const entry of entries) {
            const cr = entry.contentRect;
            setViewBoxSize([cr.width, cr.height]);
          }
        }, 100)
      );
      ro.observe(el);
      return () => {
        ro.unobserve(el);
      };
    }
  }, [map]);

  // on change tilesize, pointyTop, reset offsets
  useEffect(() => {
    setViewBoxOffset([getViewBoxOffsetX(), getViewBoxOffsetY()]);
  }, [tileSize, pointyTop]);

  // on change screen size, or tilesize, reset grid size
  useEffect(() => {
    setGridSize([getGridSizeX(), getGridSizeY()]);
  }, [viewBoxSize, tileSize, pointyTop]);

  // set all the data for all the visible tiles in the grid
  useEffect(() => {
    if (!map.length) {
      return;
    }

    const _tileData = [];
    let _isEvenStart = null;

    // preview first cell to see if it's even or odd
    // this can change how the map coordinate geometry works
    _.range(1).map((gridY, iY) => {
      _.range(1).map((gridX, iX) => {
        const [checkX] = getTileMapCoords({
          camera,
          map,
          gridSize,
          gridX,
          gridY,
        });
        _isEvenStart = Math.abs(checkX) % 2 === 0;
      });
    });

    console.log("isEvenStart", _isEvenStart);

    _.range(gridSizeY).map((gridY, iY) => {
      _.range(gridSizeX).map((gridX, iX) => {
        _.set(
          _tileData,
          `[${gridY}][${gridX}]`,
          getTileData({
            gridSize,
            map,
            camera,
            radius,
            gridX,
            gridY,
            tileSize,
            isEvenStart: _isEvenStart,
            pointyTop,
          }),
        );
      });
    });
    setTilesData(_tileData);
  }, [map, gridSize, camera]);

  return (
    <div className={`game ${isFixed ? "fixed" : ""}`}>
      <main>
<<<<<<< HEAD
        <div className="svg-grid">
          <svg
            className="svg-root"
            viewBox={`0, 0, ${displaySizeX}, ${displaySizeY}`}
          >
            <g
              style={{
                transform: `translate(${offsetX}px, ${offsetY}px)`,
              }}
              className="svg-frame"
            >
              {_.range(displayRows).map((gridY, iY) =>
                _.range(displayCols).map((gridX, iX) => (
                  <GameTile
                    key={`${iY}:${iX}`}
                    {...{
                      gridX,
                      gridY,
                      gridSize,
                      tileSize,
                      tileSizeFactor,
                      camera,
                      setCamera,
                      map,
                      pointyTop,
                    }}
                  />
                ))
              )}
            </g>
          </svg>
        </div>
=======
        <GameGrid
          {...{
            map,
            setCamera,
            viewBoxSize,
            viewBoxOffset,
            gridSize,
            tileSize,
            pointyTop,
            tilesData,
          }}
        />
>>>>>>> bc9e2b0 (rebuild math wip)
      </main>
      <aside>
<<<<<<< HEAD
        <div className="info">
          <div>Width: {sizeX}px</div>
          <div>Height: {sizeY}px</div>
          <div>Cols: {cols}</div>
          <div>Rows: {rows}</div>
          <div>Map Size: {map.length}</div>
          <div>
            Camera: {JSON.stringify(camera)}{" "}
            <button type="button" onClick={onClickCameraCenter}>
              center
            </button>{" "}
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
=======
        <GameControls
          {...{
            map,
            camera,
            setCamera,
            tileSize,
            setTileSize,
            viewBoxSize,
            pointyTop,
            setPointyTop,
            gridSize,
          }}
        />
>>>>>>> bc9e2b0 (rebuild math wip)
      </aside>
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
//         <div className="svg-grid">
//           <svg
//             className="svg-root"
//             viewBox={`0, 0, ${displaySizeX}, ${displaySizeY}`}
//           >
//             <g
//               style={{
//                 transform: `translate(${offsetX}px, ${offsetY}px)`,
//               }}
//               className="svg-frame"
//             >
//               {_.range(displayRows).map((gridY, iY) =>
//                 _.range(displayCols).map((gridX, iX) => (
//                   <GameTile
//                     key={`${iY}:${iX}`}
//                     {...{
//                       gridX,
//                       gridY,
//                       gridSize,
//                       tileSize,
//                       tileSizeFactor,
//                       camera,
//                       setCamera,
//                       map,
//                       pointyTop,
//                     }}
//                   />
//                 )),
//               )}
//             </g>
//           </svg>
//         </div>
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
