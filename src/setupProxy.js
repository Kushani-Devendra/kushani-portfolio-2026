// Runs the counts API inside `npm start`. Counts are kept in memory, so they
// reset when the dev server restarts and never touch the live numbers.
const { createHandler } = require("../api/counts");

const counts = {};

const memoryStore = async (id, change) => {
  const entry = (counts[id] = counts[id] || { views: 0, hearts: 0 });
  if (change) entry[change[0]] += change[1];
  return entry;
};

module.exports = (app) => app.use("/api/counts", createHandler(memoryStore));
