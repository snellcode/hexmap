import { useState, useEffect } from "react";
import _ from "lodash";
import { parse as parseCsv } from "papaparse";
import { getTileData, getTileMapCoords } from "src/services/tile";
import { GameGrid } from "./grid";
import { GameControls } from "./controls";

export const Game = () => {
  // isFixed: a fixed 800 x 600 centered grid for testing offsets
  const isFixed = false;
  const mapFile = "/game-test-500.csv";
  const [tileSize, setTileSize] = useState(1);
  const [pointyTop, setPointyTop] = useState(false);
  const [map, setMap] = useState([]);
  const [camera, setCamera] = useState({ x: 0, y: 0 });
  const [viewBoxSize, setViewBoxSize] = useState([0, 0]);
  const [viewBoxOffset, setViewBoxOffset] = useState([0, 0]);
  const [gridSize, setGridSize] = useState([0, 0]);
  const [viewBoxSizeX, viewBoxSizeY] = viewBoxSize;
  const [gridSizeX, gridSizeY] = gridSize;
  const view = {
    // x: camera.x,
    // y: camera.y,
    width: gridSizeX,
    height: gridSizeY,
  };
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
    if (!_.get(map, "length")) {
      return;
    }
    const el = document.querySelectorAll(".game-grid")[0];
    if (!el) {
      return;
    }
    setViewBoxSize([el.clientWidth, el.clientHeight]);
    const ro = new ResizeObserver(
      _.debounce((entries) => {
        for (const entry of entries) {
          const cr = entry.contentRect;
          console.log("resized", cr.width, cr.height);
          setViewBoxSize([cr.width, cr.height]);
        }
      }, 100)
    );
    ro.observe(el);
    return () => {
      ro.unobserve(el);
    };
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
    _.range(1).map((gridY) => {
      _.range(1).map((gridX) => {
        const [checkX] = getTileMapCoords({
          camera,
          gridSize,
          gridX,
          gridY,
        });
        _isEvenStart = Math.abs(checkX) % 2 === 0;
      });
    });

    _.range(view.height).map((gridY) => {
      _.range(view.width).map((gridX) => {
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
            isEvenStart: _isEvenStart,
            pointyTop,
          })
        );
      });
    });
    setTilesData(_tileData);
  }, [map, gridSize, camera]);

  return (
    <div className={`game hide-menu ${isFixed ? "fixed" : ""}`}>
      <main>
        <GameGrid
          {...{
            setCamera,
            viewBoxSize,
            viewBoxOffset,
            gridSize,
            tilesData,
          }}
        />
      </main>
      <aside>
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
      </aside>
    </div>
  );
};
