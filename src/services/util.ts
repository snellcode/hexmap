// util functions are provided as lodash mixins
import _ from "lodash";

_.mixin({
  hasValue(value) {
    return !_.isUndefined(value) && !_.isNull(value) && value !== "";
  },
  timeout(ms = 0) {
    return new Promise((resolve) => {
      setTimeout(() => requestAnimationFrame(resolve), ms);
    });
  },
  isEven(num) {
    return Number(num) % 2 === 0;
  },
  isOdd(num) {
    return !_.isEven(num);
  },
  hexToRgb(hex) {
    if (!hex) {
      return;
    }
    const _hex = hex.replace("#", "");
    const bigint = parseInt(_hex, 16);
    return [
      (bigint >> 16) & 255, // R
      (bigint >> 8) & 255, // G
      bigint & 255, // B
    ];
  },
  downsample(input, step) {
    const output = [];
    for (let y = 0; y < input.length; y += step) {
      const row = [];
      for (let x = 0; x < input[y].length; x += step) {
        row.push(input[y][x]);
      }
      output.push(row);
    }
    return output;
  },
  extractCenter(input, size) {
    const height = input.length;
    const width = input[0].length;
    // cannot center a smaller image than size
    if (width < size) {
      return input;
    }
    const startY = Math.floor((height - size) / 2);
    const startX = Math.floor((width - size) / 2);
    const center = [];
    for (let y = 0; y < size; y++) {
      const row = _.get(input, `[${startY + y}]`, []).slice(
        startX,
        startX + size
      );
      center.push(row);
    }
    return center;
  },
});
