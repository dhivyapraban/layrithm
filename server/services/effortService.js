const { COMPLEXITY_FACTORS } = require("../utils/constants");

const calculateEffort = (baseHours, complexity) => {
  return baseHours * COMPLEXITY_FACTORS[complexity];
};

module.exports = calculateEffort;