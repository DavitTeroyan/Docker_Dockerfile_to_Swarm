const http = require("http");
const os = require("os");

const version = process.env.APP_VERSION || "unknown";
const color = process.env.COLOR || "blue";

http.createServer((req, res) => {
  if (req.url === "/health") return res.end("ok");
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`<body style="background:${color};color:white;font-family:sans-serif;padding:40px">
    <h1>Version: ${version}</h1>
    <h2>Color: ${color}</h2>
    <p>Container: ${os.hostname()}</p>
  </body>`);
}).listen(3000, () => console.log(`v${version} (${color}) listening on 3000`));
