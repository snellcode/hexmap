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
});
