const BLOCK_STATUS = {
  NOT_STARTED: "Not Started",
  IN_PROGRESS: "In Progress",
  DRC: "DRC",
  LVS: "LVS",
  REVIEW: "Review",
  COMPLETED: "Completed",
};

const COMPLEXITY_FACTORS = {
  Simple: 1,
  Medium: 1.5,
  Complex: 2,
  Critical: 3,
};

module.exports = {
  BLOCK_STATUS,
  COMPLEXITY_FACTORS,
};