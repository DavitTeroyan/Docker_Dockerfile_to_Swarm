const http = require("http");
const os = require("os");
const { createClient } = require("redis");

const color = process.env.COLOR || "blue";
const version = process.env.APP_VERSION || "1.0";
const redis = createClient({ url: process.env.REDIS_URL });
redis.on("error", (e) => console.error("Redis error:", e.message));

(async () => {
  await redis.connect();
  console.log("Connected to Redis");

  http.createServer(async (req, res) => {
    if (req.url === "/health") return res.end("ok");
    if (req.url !== "/") { res.statusCode = 404; return res.end(); }
    const visits = await redis.incr("visits");
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<body style="background:${color};color:white;font-family:sans-serif;padding:40px">
      <h1>Visits: ${visits}</h1>
      <h2>Version: ${version} | Color: ${color}</h2>
      <p>Container: ${os.hostname()}</p>
    </body>`);
  }).listen(3000, () => console.log("Listening on 3000"));
})();
