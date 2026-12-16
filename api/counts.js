/**
 * Views and hearts for the case studies, as a Vercel function.
 *
 *   GET  /api/counts?id=<project>                        reads both counts
 *   POST /api/counts?id=<project>&event=view|like|unlike updates one, then reads
 *
 * Counts live in an Upstash Redis database. Its URL and token come from the
 * environment, so they never reach the browser. No visitor data is stored.
 */
const CHANGES = { view: ["views", 1], like: ["hearts", 1], unlike: ["hearts", -1] };

const createHandler = (store) => async (req, res) => {
  const { id, event } = req.query;
  const change = req.method === "POST" ? CHANGES[event] : undefined;
  const valid = req.method === "GET" || (req.method === "POST" && change);
  if (!valid || !/^[a-z0-9-]{1,60}$/.test(id || "")) {
    return res.status(400).json({ error: "Bad request" });
  }
  try {
    const { views, hearts } = await store(id, change);
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({ views, hearts: Math.max(0, hearts) });
  } catch (error) {
    console.error(error);
    return res.status(503).json({ error: "Counts are unavailable" });
  }
};

async function redisStore(id, change) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error("The Redis URL and token are not set");

  const key = `case:${id}`;
  const commands = [["HMGET", key, "views", "hearts"]];
  if (change) commands.unshift(["HINCRBY", key, ...change]);

  const response = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(commands),
  });
  if (!response.ok) throw new Error(`Redis answered ${response.status}`);
  const results = await response.json();
  const [views, hearts] = results[results.length - 1].result.map(Number);
  return { views, hearts };
}

module.exports = createHandler(redisStore);
module.exports.createHandler = createHandler;
